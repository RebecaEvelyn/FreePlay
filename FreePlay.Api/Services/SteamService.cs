using System.Text.Json;
using FreePlay.Api.Data;
using FreePlay.Api.Models;

namespace FreePlay.Api.Services;

public class SteamService
{
    private readonly HttpClient _http;
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly ILogger<SteamService> _logger;

    public SteamService(HttpClient http, IServiceScopeFactory scopeFactory, ILogger<SteamService> logger)
    {
        _http = http;
        _scopeFactory = scopeFactory;
        _logger = logger;
    }

    public async Task FetchFreeGamesAsync()
    {
        try
        {
            var url = "https://store.steampowered.com/api/featuredcategories?cc=pt&l=portuguese";
            var response = await _http.GetStringAsync(url);
            var json = JsonDocument.Parse(response);

            using var scope = _scopeFactory.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

            // busca jogos em destaque (inclui promoções de qualquer %)
            if (json.RootElement.TryGetProperty("specials", out var specials) &&
                specials.TryGetProperty("items", out var items))
            {
                foreach (var item in items.EnumerateArray())
                {
                    var discountPct = item.GetProperty("discount_percent").GetInt32();
                    if (discountPct <= 0) continue; // ignora sem desconto

                    var title = item.GetProperty("name").GetString() ?? "";
                    var appId = item.GetProperty("id").GetInt32();
                    var imageUrl = item.GetProperty("header_image").GetString() ?? "";
                    var storeUrl = $"https://store.steampowered.com/app/{appId}";

                    var originalPriceRaw = item.GetProperty("original_price").GetInt32();
                    var finalPriceRaw = item.GetProperty("final_price").GetInt32();
                    var originalPrice = originalPriceRaw / 100m;
                    var finalPrice = finalPriceRaw / 100m;

                    var existing = db.Games.FirstOrDefault(g => g.Title == title && g.Platform == "steam");
                    if (existing != null)
                    {
                        existing.DiscountPercent = discountPct;
                        existing.CurrentPrice = finalPrice;
                        existing.FetchedAt = DateTime.UtcNow;
                        continue;
                    }

                    db.Games.Add(new Game
                    {
                        Title = title,
                        Platform = "steam",
                        ImageUrl = imageUrl,
                        StoreUrl = storeUrl,
                        OriginalPrice = originalPrice,
                        CurrentPrice = finalPrice,
                        DiscountPercent = discountPct,
                        FetchedAt = DateTime.UtcNow
                    });
                }
            }

            await db.SaveChangesAsync();
            _logger.LogInformation("Steam: jogos actualizados.");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Erro ao buscar jogos da Steam.");
        }
    }
}