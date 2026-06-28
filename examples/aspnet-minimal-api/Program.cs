using System.Net.Http.Headers;
using Microsoft.AspNetCore.WebUtilities;

const string DefaultAutocompleteUrl = "https://api.placefield.dev/v1/locations/autocomplete";

var forwardedQueryParameters = new[]
{
    "q",
    "country",
    "countries",
    "countryMode",
    "typePreset",
    "types",
    "lang",
    "geoBias",
    "limit"
};

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient("PlaceField", client =>
{
    client.Timeout = TimeSpan.FromSeconds(5);
});

var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();

app.MapGet("/api/locations/autocomplete", async (
    HttpContext context,
    IHttpClientFactory httpClientFactory,
    IConfiguration configuration,
    CancellationToken cancellationToken) =>
{
    var secretKey = configuration["PlaceField:SecretKey"];
    if (string.IsNullOrWhiteSpace(secretKey) || secretKey == "pf_live_xxx")
    {
        return Results.Json(
            new
            {
                error = "placefield_key_not_configured",
                message = "Replace PlaceField:SecretKey in appsettings.json with a PlaceField secret server key."
            },
            statusCode: StatusCodes.Status500InternalServerError);
    }

    var query = GetSingleQueryValue(context.Request.Query, "q");
    if (query.Length is < 1 or > 120)
    {
        return Results.BadRequest(new
        {
            error = "invalid_query",
            message = "Query must be between 1 and 120 characters."
        });
    }

    var autocompleteUrl = Environment.GetEnvironmentVariable("PLACEFIELD_AUTOCOMPLETE_URL")
        ?? configuration["PlaceField:AutocompleteUrl"]
        ?? DefaultAutocompleteUrl;
    var upstreamUrl = BuildAutocompleteUrl(autocompleteUrl, context.Request.Query);
    var httpClient = httpClientFactory.CreateClient("PlaceField");

    using var upstreamRequest = new HttpRequestMessage(HttpMethod.Get, upstreamUrl);
    upstreamRequest.Headers.Authorization = new AuthenticationHeaderValue("Bearer", secretKey);
    upstreamRequest.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

    try
    {
        using var upstreamResponse = await httpClient.SendAsync(
            upstreamRequest,
            HttpCompletionOption.ResponseHeadersRead,
            cancellationToken);

        CopyHeader(upstreamResponse, context, "Retry-After");
        CopyHeader(upstreamResponse, context, "X-PlaceField-Api-Version");

        var body = await upstreamResponse.Content.ReadAsStringAsync(cancellationToken);
        var contentType = upstreamResponse.Content.Headers.ContentType?.ToString() ?? "application/json";

        return Results.Content(
            body,
            contentType,
            statusCode: (int)upstreamResponse.StatusCode);
    }
    catch (TaskCanceledException) when (!cancellationToken.IsCancellationRequested)
    {
        return Results.Json(
            new
            {
                error = "placefield_timeout",
                message = "The PlaceField request timed out."
            },
            statusCode: StatusCodes.Status504GatewayTimeout);
    }
    catch (HttpRequestException)
    {
        return Results.Json(
            new
            {
                error = "placefield_upstream_error",
                message = "The PlaceField request could not be completed."
            },
            statusCode: StatusCodes.Status502BadGateway);
    }
});

app.Run();

string BuildAutocompleteUrl(string autocompleteUrl, IQueryCollection query)
{
    var values = new Dictionary<string, string?>();

    foreach (var parameter in forwardedQueryParameters)
    {
        var value = GetSingleQueryValue(query, parameter);
        if (!string.IsNullOrWhiteSpace(value))
        {
            values[parameter] = value;
        }
    }

    return QueryHelpers.AddQueryString(autocompleteUrl, values);
}

static string GetSingleQueryValue(IQueryCollection query, string parameter)
{
    return query.TryGetValue(parameter, out var value)
        ? value.FirstOrDefault()?.Trim() ?? string.Empty
        : string.Empty;
}

static void CopyHeader(HttpResponseMessage upstreamResponse, HttpContext context, string headerName)
{
    if (upstreamResponse.Headers.TryGetValues(headerName, out var values))
    {
        context.Response.Headers[headerName] = values.FirstOrDefault();
    }
}
