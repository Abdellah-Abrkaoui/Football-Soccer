import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getStandingsLive } from '../api/client'

const Standings = () => {
    const { leagueId } = useParams()
    const { data, isLoading } = useQuery({
        queryKey: ['standings', leagueId],
        queryFn: () => getStandingsLive(leagueId),
    })

    const rows = data?.data || []



    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
            <Link to="/" className="btn btn-ghost" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
                ← Back
            </Link>
            {isLoading ? (
                <div className="loader-container"><div className="loader" /></div>
            ) : rows.length === 0 ? (
                <div className="loader-container">No standings available.</div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                            <th style={{ padding: '0.5rem' }}>#</th>
                            <th style={{ padding: '0.5rem' }}>Team</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>P</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>W</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>D</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>L</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>GD</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>Pts</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.participant_id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '0.5rem', color: 'var(--text-muted)' }}>{row.position}</td>
                                <td style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <img src={row.participant?.image_path} alt="" width="20" height="20" />
                                    {row.participant?.name}
                                </td>
                                <td style={{ padding: '0.5rem', textAlign: 'center' }}>{row.details?.find(d => d.type_id === 129)?.value ?? '-'}</td>
                                <td style={{ padding: '0.5rem', textAlign: 'center' }}>{row.details?.find(d => d.type_id === 130)?.value ?? '-'}</td>
                                <td style={{ padding: '0.5rem', textAlign: 'center' }}>{row.details?.find(d => d.type_id === 131)?.value ?? '-'}</td>
                                <td style={{ padding: '0.5rem', textAlign: 'center' }}>{row.details?.find(d => d.type_id === 132)?.value ?? '-'}</td>
                                <td style={{ padding: '0.5rem', textAlign: 'center' }}>{row.details?.find(d => d.type_id === 179)?.value ?? '-'}</td>
                                <td style={{ padding: '0.5rem', textAlign: 'center', fontWeight: '700' }}>{row.points}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default Standings