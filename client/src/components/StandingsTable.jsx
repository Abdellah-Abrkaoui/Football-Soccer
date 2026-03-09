const StandingsTable = ({ standings }) => {
    if (!standings || standings.length === 0) return <div>No standings available.</div>

    // SportMonks standings can be nested
    const tableData = standings[0]?.standings || []

    return (
        <div className="table-wrapper">
            <table className="standings-table">
                <thead>
                    <tr>
                        <th style={{ width: '3rem' }}>Pos</th>
                        <th>Team</th>
                        <th style={{ textAlign: 'center' }}>P</th>
                        <th style={{ textAlign: 'center', color: 'var(--primary)' }}>W</th>
                        <th style={{ textAlign: 'center' }}>D</th>
                        <th style={{ textAlign: 'center', color: 'var(--live)' }}>L</th>
                        <th style={{ textAlign: 'center', fontWeight: '800' }}>PTS</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row) => (
                        <tr key={row.participant_id}>
                            <td style={{ fontWeight: '600' }}>{row.position}</td>
                            <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <img src={row.participant?.image_path} alt="" width="24" height="24" style={{ objectFit: 'contain' }} />
                                    <span style={{ fontWeight: '700' }}>{row.participant?.name}</span>
                                </div>
                            </td>
                            <td style={{ textAlign: 'center' }}>{row.details.find(d => d.type_id === 129)?.value || 0}</td>
                            <td style={{ textAlign: 'center' }}>{row.details.find(d => d.type_id === 130)?.value || 0}</td>
                            <td style={{ textAlign: 'center' }}>{row.details.find(d => d.type_id === 131)?.value || 0}</td>
                            <td style={{ textAlign: 'center' }}>{row.details.find(d => d.type_id === 132)?.value || 0}</td>
                            <td style={{ textAlign: 'center', fontWeight: '800' }}>{row.points}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default StandingsTable
