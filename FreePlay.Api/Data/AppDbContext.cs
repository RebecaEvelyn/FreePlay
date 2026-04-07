using FreePlay.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace FreePlay.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Game> Games => Set<Game>();
}