import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getLeague, getStandings } from '../api/client'
import StandingsTable from '../components/StandingsTable'
import { Loader2 } from 'lucide-react'

const League = () => {
    const { id } = useParams()

    const { data: leagueData, isLoading: leagueLoading } = useQuery({
        queryKey: ['league', id],
        queryFn: () => getLeague(id),
    })

    const seasonId = leagueData?.data?.current_season_id

    const { data: standingsData, isLoading: standingsLoading } = useQuery({
        queryKey: ['standings', seasonId],
        queryFn: () => getStandings(seasonId),
        enabled: !!seasonId,
    })

    if (leagueLoading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin" /></div>

    return (
        <div className="space-y-8">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <img src={leagueData?.data?.image_path} alt="" width="64" height="64" style={{ objectFit: 'contain' }} />
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>{leagueData?.data?.name}</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Season {leagueData?.data?.currentSeason?.name}</p>
                </div>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg-app)' }}>
                    <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Standings</h2>
                </div>
                {standingsLoading ? (
                    <div className="loader-container">
                        <div className="loader"></div>
                    </div>
                ) : (
                    <StandingsTable standings={standingsData?.data} />
                )}
            </div>
        </div>
    )
}

export default League
