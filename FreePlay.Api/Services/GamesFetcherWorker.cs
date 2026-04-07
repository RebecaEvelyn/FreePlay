using FreePlay.Api.Services;

namespace FreePlay.Api.Services;

public class GamesFetcherWorker : BackgroundService
{
    private readonly ILogger<GamesFetcherWorker> _logger;
    private readonly EpicGamesService _epic;
    private readonly SteamService _steam;

    public GamesFetcherWorker(ILogger<GamesFetcherWorker> logger, EpicGamesService epic, SteamService steam)
    {
        _logger = logger;
        _epic = epic;
        _steam = steam;
    }

    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            _logger.LogInformation("A buscar jogos gratuitos...");
            await _epic.FetchFreeGamesAsync();
            await _steam.FetchFreeGamesAsync();
            _logger.LogInformation("Actualização concluída. Próxima em 6 horas.");
            await Task.Delay(TimeSpan.FromHours(6), ct);
        }
    }
}