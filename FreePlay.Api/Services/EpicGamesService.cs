using System.Text.Json;
using FreePlay.Api.Data;
using FreePlay.Api.Models;

namespace FreePlay.Api.Services;

public class EpicGamesService
{
    private readonly HttpClient _http;
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly ILogger<EpicGamesService> _logger;

    public EpicGamesService(HttpClient http, IServiceScopeFactory scopeFactory, ILogger<EpicGamesService> logger)
    {
        _http = http;
        _scopeFactory = scopeFactory;
        _logger = logger;
    }

    public async Task FetchFreeGamesAsync()
    {
        try
        {
            var url = "https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=pt&country=PT&allowCountries=PT";
            var response = await _http.GetStringAsync(url);
            var json = JsonDocument.Parse(response);

            var elements = json.RootElement
                .GetProperty("data")
                .GetProperty("Catalog")
                .GetProperty("searchStore")
                .GetProperty("elements");

            using var scope = _scopeFactory.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

            foreach (var element in elements.EnumerateArray())
            {
                var title = element.GetProperty("title").GetString() ?? "";
                if (string.IsNullOrWhiteSpace(title)) continue;

                // preço original
                var originalPrice = 0m;
                var currentPrice = 0m;
                var discountPct = 0;

                if (element.TryGetProperty("price", out var priceEl) &&
                    priceEl.TryGetProperty("totalPrice", out var totalPrice))
                {
                    var original = totalPrice.GetProperty("originalPrice").GetInt32();
                    var current = totalPrice.GetProperty("discountPrice").GetInt32();
                    originalPrice = original / 100m;
                    currentPrice = current / 100m;

                    if (original > 0)
                        discountPct = (int)Math.Round((1 - (double)current / original) * 100);
                }

                // só mostra se tiver algum desconto
                if (discountPct <= 0) continue;

                // imagem
                var imageUrl = "";
                if (element.TryGetProperty("keyImages", out var keyImages))
                {
                    foreach (var img in keyImages.EnumerateArray())
                    {
                        var type = img.GetProperty("type").GetString();
                        if (type == "Thumbnail" || type == "DieselStoreFrontWide" || type == "OfferImageWide")
                        {
                            imageUrl = img.GetProperty("url").GetString() ?? "";
                            break;
                        }
                    }
                }

                // url da loja
                var storeUrl = "https://store.epicgames.com/pt/free-games";
                if (element.TryGetProperty("catalogNs", out var ns) &&
                    ns.TryGetProperty("mappings", out var mappings))
                {
                    foreach (var mapping in mappings.EnumerateArray())
                    {
                        var slug = mapping.GetProperty("pageSlug").GetString();
                        if (!string.IsNullOrEmpty(slug))
                        {
                            storeUrl = $"https://store.epicgames.com/pt/p/{slug}";
                            break;
                        }
                    }
                }

                var existing = db.Games.FirstOrDefault(g => g.Title == title && g.Platform == "epic");
                if (existing != null)
                {
                    existing.CurrentPrice = currentPrice;
                    existing.DiscountPercent = discountPct;
                    existing.FetchedAt = DateTime.UtcNow;
                    continue;
                }

                db.Games.Add(new Game
                {
                    Title = title,
                    Platform = "epic",
                    ImageUrl = imageUrl,
                    StoreUrl = storeUrl,
                    OriginalPrice = originalPrice,
                    CurrentPrice = currentPrice,
                    DiscountPercent = discountPct,
                    FetchedAt = DateTime.UtcNow
                });
            }

            await db.SaveChangesAsync();
            _logger.LogInformation("Epic Games: jogos actualizados.");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao buscar jogos da Epic Games.");
        }
    }
}