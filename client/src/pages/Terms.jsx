import React from 'react';

const Terms = () => {
    return (
        <div className="container">
            <div className="card">
                <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Terms of Use</h1>
                <div className="space-y-4" style={{ color: 'var(--text-muted)' }}>
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        Welcome to Koora Live! These terms and conditions outline the rules and regulations for the use of Koora Live's Website.
                    </p>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>1. Acceptance of Terms</h2>
                    <p>
                        By accessing this website we assume you accept these terms and conditions. Do not continue to use Koora Live if you do not agree to take all of the terms and conditions stated on this page.
                    </p>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>2. Intellectual Property</h2>
                    <p>
                        Unless otherwise stated, Koora Live and/or its licensors own the intellectual property rights for all material on Koora Live. All intellectual property rights are reserved.
                    </p>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>3. User Responsibilities</h2>
                    <p>
                        You must not:
                    </p>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                        <li>Republish material from Koora Live</li>
                        <li>Sell, rent or sub-license material from Koora Live</li>
                        <li>Reproduce, duplicate or copy material from Koora Live</li>
                        <li>Redistribute content from Koora Live</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Terms;
