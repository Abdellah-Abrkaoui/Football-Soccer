const LEAGUES = [
    { id: 2, name: 'Champions League' },
    { id: 8, name: 'Premier League' },
    { id: 564, name: 'La Liga' },
    { id: 82, name: 'Bundesliga' },
    { id: 384, name: 'Serie A' },
    { id: 301, name: 'Ligue 1' },
    { id: 860, name: 'Botola Pro' },
]

const LeagueFilter = ({ selectedLeagueId, onSelect }) => {
    return (
        <div className="filter-scroll">
            <button
                onClick={() => onSelect(null)}
                className={`btn ${selectedLeagueId === null ? 'btn-primary' : 'btn-ghost'}`}
            >
                All Leagues
            </button>
            {LEAGUES.map((league) => (
                <button
                    key={league.id}
                    onClick={() => onSelect(league.id)}
                    className={`btn ${selectedLeagueId === league.id ? 'btn-primary' : 'btn-ghost'}`}
                >
                    {league.name}
                </button>
            ))}
        </div>
    )
}

export default LeagueFilter
