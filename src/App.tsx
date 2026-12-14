import './App.css';

type Game = {
  appId: number;
  name: string;
  playtimeMinutes: number;
};

function App() {
  const games: Game[] = [
    { appId: 1, name: 'Game 1', playtimeMinutes: 120 },
    { appId: 2, name: 'Game 2', playtimeMinutes: 90 },
    { appId: 3, name: 'Game 3', playtimeMinutes: 60 },
  ];
  return (
    <>
      <h1>Hobby Sync</h1>
      <ul>
        {games.map(game => (
          <li key={game.appId}>
            {game.name} - {game.playtimeMinutes} minutes
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
