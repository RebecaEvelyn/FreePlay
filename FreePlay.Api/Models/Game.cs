namespace FreePlay.Api.Models;

public class Game
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Platform { get; set; } = ""; // "steam" ou "epic"
    public string ImageUrl { get; set; } = "";
    public string StoreUrl { get; set; } = "";
    public decimal OriginalPrice { get; set; }
    public decimal CurrentPrice { get; set; }
    public int DiscountPercent { get; set; }
    public bool IsFree => CurrentPrice == 0;
    public string? ExpiresAt { get; set; }
    public DateTime FetchedAt { get; set; } = DateTime.UtcNow;
}