import React from 'react';

const About = () => {
    return (
        <div className="container">
            <div className="card">
                <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>About Us</h1>
                <div className="space-y-4" style={{ color: 'var(--text-muted)' }}>
                    <p>
                        <strong>Koora Live</strong> is your go-to destination for real-time football information. We provide comprehensive coverage of football fixtures, standings, and match details from leagues all around the world.
                    </p>
                    <p>
                        Our mission is to deliver fast, accurate, and reliable football data to fans everywhere. Whether you are looking for the latest scores, league tables, or detailed match statistics, Koora Live has you covered.
                    </p>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>What We Offer</h2>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                        <li><strong>Simply football fixtures:</strong> Stay updated with upcoming matches and historical results.</li>
                        <li><strong>Standings:</strong> Real-time league tables and rankings.</li>
                        <li><strong>Match Details:</strong> In-depth stats, lineups, and live events for every match.</li>
                    </ul>
                    <p style={{ marginTop: '1.5rem' }}>
                        Thank you for choosing Koora Live as your football companion.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
