using FreePlay.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace FreePlay.Api.Endpoints;

public static class GamesEndpoints
{
    public static void MapGamesEndpoints(this WebApplication app)
    {
        app.MapGet("/api/games", async (AppDbContext db) =>
            await db.Games.OrderByDescending(g => g.FetchedAt).ToListAsync());

        app.MapGet("/api/games/free", async (AppDbContext db) =>
            await db.Games.Where(g => g.CurrentPrice == 0)
                          .OrderByDescending(g => g.FetchedAt)
                          .ToListAsync());

        app.MapGet("/api/games/{platform}", async (string platform, AppDbContext db) =>
            await db.Games.Where(g => g.Platform == platform)
                          .OrderByDescending(g => g.FetchedAt)
                          .ToListAsync());
    }
}