import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getMatch } from '../api/client'
import { Loader2, Zap, Clock, Shield } from 'lucide-react'
import { format } from 'date-fns'

const MatchDetails = () => {
    const { id } = useParams()
    const { data, isLoading, error } = useQuery({
        queryKey: ['match', id],
        queryFn: () => getMatch(id),
    })

    if (isLoading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin" /></div>
    if (error) return <div className="text-center py-20 text-red-500">Failed to load match details.</div>

    const match = data?.data
    const homeTeam = match?.participants.find(p => p.meta.location === 'home')
    const awayTeam = match?.participants.find(p => p.meta.location === 'away')

    return (
        <div className="space-y-6" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* Score Header */}
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                    {match?.league?.name}
                </div>
                <div className="match-grid" style={{ gap: '2rem' }}>
                    <div className="team-info">
                        <img src={homeTeam?.image_path} alt="" style={{ width: '5rem', height: '5rem', objectFit: 'contain' }} />
                        <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{homeTeam?.name}</span>
                    </div>
                    <div className="score-digits" style={{ fontSize: '3.5rem' }}>
                        {match?.scores.find(s => s.description === 'CURRENT' && s.participant_id === homeTeam?.id)?.score?.goals ?? 0
                        }
                        <span style={{ padding: '0 1rem', color: 'var(--border)' }}>-</span>
                        {match?.scores.find(s => s.description === 'CURRENT' && s.participant_id === awayTeam?.id)?.score?.goals ?? 0}
                    </div>
                    <div className="team-info">
                        <img src={awayTeam?.image_path} alt="" style={{ width: '5rem', height: '5rem', objectFit: 'contain' }} />
                        <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{awayTeam?.name}</span>
                    </div>
                </div>
                <div style={{ marginTop: '2rem' }}>
                    <span className="badge badge-upcoming" style={{ padding: '0.4rem 1rem' }}>
                        {match?.state?.name}
                    </span>
                </div>
            </div>

            {/* Tabs / Content Sections */}
            <div className="grid-1" style={{ gap: '1.5rem' }}>
                {/* Events Timeline */}
                <div className="card">
                    <h3 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap size={18} color="#eab308" />
                        Timeline
                    </h3>
                    <div className="space-y-4">
                        {match.events
                            .filter(e => e.type_id === 14 || e.type_id === 15 || e.type_id === 16) // goal type_ids
                            .sort((a, b) => a.minute - b.minute)
                            .map((event) => {
                                const isHome = event.participant_id === homeTeam?.id
                                return (
                                    <div key={event.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.875rem' }}>
                                        {isHome ? (
                                            <>
                                                <span style={{ flex: 1, textAlign: 'right', fontWeight: '600' }}>
                                                    ⚽ {event.player?.name || event.player_name}
                                                </span>
                                                <span style={{ width: '2.5rem', textAlign: 'center', fontWeight: '700', color: 'var(--text-muted)' }}>{event.minute}'</span>
                                                <span style={{ flex: 1 }}></span>
                                            </>
                                        ) : (
                                            <>
                                                <span style={{ flex: 1 }}></span>
                                                <span style={{ width: '2.5rem', textAlign: 'center', fontWeight: '700', color: 'var(--text-muted)' }}>{event.minute}'</span>
                                                <span style={{ flex: 1, fontWeight: '600' }}>
                                                    ⚽ {event.player?.name || event.player_name}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MatchDetails
