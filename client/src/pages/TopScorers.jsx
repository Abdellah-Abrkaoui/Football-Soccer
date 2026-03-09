import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getTopScorers } from '../api/client'

const TopScorers = () => {
    const { leagueId } = useParams()
    const { data, isLoading } = useQuery({
        queryKey: ['topscorers', leagueId],
        queryFn: () => getTopScorers(leagueId),
    })

    const allRows = data?.data || []
    // filter only goals (type name = 'Goals')
    const rows = allRows
        ?.filter(r => r.type?.name?.toLowerCase().includes('goal'))
        ?.sort((a, b) => b.total - a.total)
        ?.slice(0, 15) || []


    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
            <Link to="/" className="btn btn-ghost" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
                ← Back
            </Link>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1.5rem' }}>
                Top Scorers
            </h1>
            {isLoading ? (
                <div className="loader-container"><div className="loader" /></div>
            ) : rows.length === 0 ? (
                <div className="loader-container">No data available.</div>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                            <th style={{ padding: '0.5rem' }}>#</th>
                            <th style={{ padding: '0.5rem' }}>Player</th>
                            <th style={{ padding: '0.5rem' }}>Team</th>
                            <th style={{ padding: '0.5rem', textAlign: 'center' }}>Goals</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => (
                            <tr key={`${row.player_id}-${row.type_id}`} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '0.5rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                    {index + 1}
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <img src={row.player?.image_path} alt="" width="28" height="28"
                                            style={{ borderRadius: '50%', objectFit: 'cover' }} />
                                        <span style={{ fontWeight: '600' }}>{row.player?.name}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <img
                                            src={row.participant?.image_path}
                                            alt=""
                                            width="20"
                                            height="20"
                                            style={{ objectFit: 'contain' }}
                                        />

                                        <span style={{ color: 'var(--text-muted)' }}>
                                            {row.participant?.name}
                                        </span>
                                    </div>
                                </td>
                                <td style={{ padding: '0.5rem', textAlign: 'center', fontWeight: '800', fontSize: '1rem' }}>
                                    {row.total}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default TopScorers