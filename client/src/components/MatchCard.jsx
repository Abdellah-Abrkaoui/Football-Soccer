import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { twMerge } from 'tailwind-merge'
import { getMatch } from '../api/client'

const LIVE_STATES = ['INPLAY_1ST_HALF', 'INPLAY_2ND_HALF', 'HT', 'ET', 'PEN_LIVE']



const RELEVANT_EVENTS = [14, 15, 16, 17, 19, 20, 1697]
const MatchCard = ({ match }) => {
    const [expanded, setExpanded] = useState(false)

    const { participants, scores, state, starting_at, league } = match
    const homeTeam = participants.find(p => p.meta.location === 'home')
    const awayTeam = participants.find(p => p.meta.location === 'away')

    const homeScore = scores.find(s => s.description === 'CURRENT' && s.participant_id === homeTeam?.id)?.score?.goals ?? 0
    const awayScore = scores.find(s => s.description === 'CURRENT' && s.participant_id === awayTeam?.id)?.score?.goals ?? 0

    const isLive = LIVE_STATES.includes(state?.state)
    const isFinished = ['FT', 'AET', 'FT_PENS'].includes(state?.state)
    const status = state?.name || 'Upcoming'
    const currentPeriod = match.periods?.find(p => p.ticking === true)
    const minute = currentPeriod?.minutes ?? null

    const { data: matchDetails, isLoading } = useQuery({
        queryKey: ['match', match.id],
        queryFn: () => getMatch(match.id),
        enabled: expanded, // only fetch when expanded
    })

    const details = matchDetails?.data
    const events = details?.events
        ?.filter(e => RELEVANT_EVENTS.includes(e.type_id))
        .sort((a, b) => a.minute - b.minute) || [].sort((a, b) => a.minute - b.minute) || []




    return (
        <div className="card" style={{ cursor: 'pointer' }}>
            {/* Clickable Header */}
            <div onClick={() => setExpanded(!expanded)}>
                <div className="match-card-header">
                    <div className="league-info">
                        <img src={league?.image_path} alt="" width="16" height="16" />
                        <span>{league?.name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span className={twMerge(
                            "badge",
                            isLive ? "badge-live" :
                                isFinished ? "badge-finished" :
                                    "badge-upcoming"
                        )}>
                            {isLive && minute ? `${minute}'` : status}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                            {expanded ? '▲' : '▼'}
                        </span>
                    </div>
                </div>

                <div className="match-grid">
                    <div className="team-info">
                        <img src={homeTeam?.image_path} alt="" className="team-logo" />
                        <span className="team-name">{homeTeam?.name}</span>
                    </div>
                    <div className="score-area">
                        <div className="score-digits">
                            {isFinished || isLive ? `${homeScore} - ${awayScore}` : 'vs'}
                        </div>
                        <div className="match-time">
                            {format(new Date(starting_at), 'HH:mm')}
                        </div>
                    </div>
                    <div className="team-info">
                        <img src={awayTeam?.image_path} alt="" className="team-logo" />
                        <span className="team-name">{awayTeam?.name}</span>
                    </div>
                </div>
            </div>

            {/* Expandable Details */}
            {expanded && (
                <div style={{ borderTop: '1px solid var(--border)', marginTop: '1rem', paddingTop: '1rem' }}>
                    {isLoading ? (
                        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>
                            Loading...
                        </div>
                    ) : events.length === 0 ? (
                        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', padding: '0.5rem' }}>
                            No events yet
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            {events.map(event => {
                                const isHome = event.participant_id === homeTeam?.id
                                const icon = event.type_id === 14 ? '⚽'
                                    : event.type_id === 15 ? '⚽ pen'
                                        : event.type_id === 16 ? '⚽ pen'
                                            : event.type_id === 17 ? '⚽ MP'
                                                : event.type_id === 19 ? '🟨'
                                                    : [20, 1697].includes(event.type_id) ? '🟥'
                                                        : null
                                const playerName = event.player?.name || '—'

                                return (
                                    <div key={event.id} style={{ display: 'flex', alignItems: 'center', fontSize: '0.78rem' }}>
                                        {isHome ? (
                                            <>
                                                <span style={{ flex: 1, textAlign: 'right', fontWeight: event.type_id === 14 ? '700' : '400' }}>
                                                    {playerName} {icon}
                                                </span>
                                                <span style={{ width: '3.5rem', textAlign: 'center', color: 'var(--text-muted)', flexShrink: 0 }}>
                                                    {event.minute}'
                                                </span>
                                                <span style={{ flex: 1 }} />
                                            </>
                                        ) : (
                                            <>
                                                <span style={{ flex: 1 }} />
                                                <span style={{ width: '3.5rem', textAlign: 'center', color: 'var(--text-muted)', flexShrink: 0 }}>
                                                    {event.minute}'
                                                </span>
                                                <span style={{ flex: 1, fontWeight: event.type_id === 14 ? '700' : '400' }}>
                                                    {icon} {playerName}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default MatchCard