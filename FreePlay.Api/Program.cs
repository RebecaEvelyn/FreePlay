using FreePlay.Api.Data;
using FreePlay.Api.Endpoints;
using FreePlay.Api.Services;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite("Data Source=freeplay.db"));

builder.Services.AddHttpClient<EpicGamesService>();
builder.Services.AddHttpClient<SteamService>();
builder.Services.AddSingleton<EpicGamesService>();
builder.Services.AddSingleton<SteamService>();
builder.Services.AddHostedService<GamesFetcherWorker>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyMethod()
              .AllowAnyHeader());
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

app.UseCors();

app.MapGet("/", () => "FreePlay API running!");
app.MapGamesEndpoints();

app.Run();