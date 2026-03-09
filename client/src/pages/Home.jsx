import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { format, addDays, subDays } from 'date-fns'
import { getFixtures, getLivescores } from '../api/client'  // 👈 add getLivescores
import MatchCard from '../components/MatchCard'
import LeagueFilter from '../components/LeagueFilter'
import { Link } from 'react-router-dom'

const LIVE_STATES = ['INPLAY_1ST_HALF', 'INPLAY_2ND_HALF', 'HT', 'ET', 'PEN_LIVE']  // 👈 correct states


const Home = () => {
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [selectedLeagueId, setSelectedLeagueId] = useState(null)
    const [showLiveOnly, setShowLiveOnly] = useState(false)


    const dateStr = format(selectedDate, 'yyyy-MM-dd')
    const { data, isLoading, error } = useQuery({
        queryKey: ['fixtures', dateStr],
        queryFn: () => getFixtures(dateStr),
    })

    const { data: liveData } = useQuery({
        queryKey: ['livescores'],
        queryFn: () => getLivescores(),
        refetchInterval: 30000,
        enabled: format(new Date(), 'yyyy-MM-dd') === dateStr,
    })

    const mergedFixtures = data?.data?.map(match => {
        const liveMatch = liveData?.data?.find(l => l.id === match.id)
        return liveMatch ? { ...match, ...liveMatch } : match
    }) || []

    const dates = [
        { label: 'Yesterday', date: subDays(new Date(), 1) },
        { label: 'Today', date: new Date() },
        { label: 'Tomorrow', date: addDays(new Date(), 1) },
    ]

    const TOP_LEAGUES = [
        8,    // Premier League (England)
        564,  // La Liga
        82,   // Bundesliga
        384,  // Serie A
        301,  // Ligue 1
        2,    // Champions League
        570,  // Europa League
        9,    // Championship
        860, // Botola Pro
        24, // FA Cup

    ]

    const sortedFixtures = mergedFixtures.length ? [...mergedFixtures].sort((a, b) => {
        const aLive = LIVE_STATES.includes(a.state?.state)
        const bLive = LIVE_STATES.includes(b.state?.state)
        const aTop = TOP_LEAGUES.indexOf(a.league_id)
        const bTop = TOP_LEAGUES.indexOf(b.league_id)
        const aIsTop = aTop !== -1
        const bIsTop = bTop !== -1

        // 1. Top leagues always first (by priority order)
        if (aIsTop && bIsTop) return aTop - bTop
        if (aIsTop && !bIsTop) return -1
        if (!aIsTop && bIsTop) return 1

        // 2. Among non-top leagues: live before non-live
        if (aLive && !bLive) return -1
        if (!aLive && bLive) return 1

        // 3. Same tier: sort by kick-off time
        return new Date(a.starting_at) - new Date(b.starting_at)
    }) : []

    const filteredFixtures = sortedFixtures.filter(match => {
        if (showLiveOnly && !LIVE_STATES.includes(match.state?.state)) return false
        if (selectedLeagueId && match.league_id !== selectedLeagueId) return false
        return true
    })
    const liveCount = mergedFixtures.filter(m => LIVE_STATES.includes(m.state?.state)).length

    return (
        <div className="space-y-8">
            <div className="filter-scroll" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {dates.map((d) => {
                    const isSelected = format(d.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
                    return (
                        <button
                            key={d.label}
                            onClick={() => setSelectedDate(d.date)}
                            className={`btn ${isSelected ? 'btn-primary' : 'btn-ghost'}`}
                        >
                            {d.label}
                        </button>
                    )
                })}
                <input
                    type="date"
                    className="btn btn-ghost"
                    style={{ border: '1px solid var(--border)', padding: '0.4rem 0.8rem', flexShrink: 0 }}
                    value={dateStr}
                    onChange={(e) => setSelectedDate(new Date(e.target.value))}
                />

                <div style={{ flex: 1 }} />

                <button
                    onClick={() => setShowLiveOnly(!showLiveOnly)}
                    className={`btn ${showLiveOnly ? 'btn-primary' : 'btn-ghost'}`}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        flexShrink: 0,
                        minWidth: '110px',
                        opacity: liveCount > 0 ? 1 : 0,
                        pointerEvents: liveCount > 0 ? 'auto' : 'none',
                        transition: 'opacity 0.2s',
                    }}
                >
                    <span style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#22c55e',
                        display: 'inline-block',
                        boxShadow: '0 0 6px #22c55e',
                    }} />
                    Live ({liveCount})
                </button>
            </div>


            <LeagueFilter selectedLeagueId={selectedLeagueId} onSelect={setSelectedLeagueId} />

            <div className="fixtures-container">
                {isLoading ? (
                    <div className="loader-container">
                        <div className="loader"></div>
                        <span>Fetching live updates...</span>
                    </div>
                ) : error ? (
                    <div className="loader-container" style={{ color: 'var(--live)' }}>
                        Failed to load matches. Please try again later.
                    </div>
                ) : filteredFixtures?.length === 0 ? (
                    <div className="loader-container">
                        No matches scheduled for this date.
                    </div>
                ) : (
                    <div className="space-y-8">
                        {Array.from(
                            filteredFixtures.reduce((acc, match) => {
                                const leagueId = match.league?.id || 'other'
                                if (!acc.has(leagueId)) acc.set(leagueId, { league: match.league, matches: [] })
                                acc.get(leagueId).matches.push(match)
                                return acc
                            }, new Map()).values()
                        ).map(({ league, matches }) => (
                            <div key={league?.id || 'other'} className="league-group">
                                <div className="league-header" style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '1rem 0.5rem',
                                    borderBottom: '2px solid var(--border)',
                                    marginBottom: '1rem',
                                    cursor: 'pointer',
                                }}>
                                    <img src={league?.image_path} alt="" width="24" height="24" style={{ objectFit: 'contain' }} />
                                    <h2 style={{ fontSize: '1rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', flex: 1 }}>
                                        {league?.name || 'Other Competitions'}
                                    </h2>
                                    <Link
                                        to={`/standings/${league?.id}`}
                                        style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'none' }}
                                        onClick={e => e.stopPropagation()}
                                    >
                                        Standings →
                                    </Link>
                                    <Link
                                        to={`/topscorers/${league?.id}`}
                                        style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'none' }}
                                        onClick={e => e.stopPropagation()}
                                    >
                                        Top Scorers →
                                    </Link>
                                </div>
                                <div className="grid-2">
                                    {matches.map((match) => (
                                        <MatchCard key={match.id} match={match} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home