import React from 'react';

const Privacy = () => {
    return (
        <div className="container">
            <div className="card">
                <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Privacy Policy</h1>
                <div className="space-y-4" style={{ color: 'var(--text-muted)' }}>
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        At Koora Live, we prioritize the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Koora Live and how we use it.
                    </p>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>Information We Collect</h2>
                    <p>
                        The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
                    </p>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>How We Use Your Information</h2>
                    <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem' }}>
                        <li>Provide, operate, and maintain our website</li>
                        <li>Improve, personalize, and expand our website</li>
                        <li>Understand and analyze how you use our website</li>
                        <li>Develop new products, services, features, and functionality</li>
                    </ul>
                    <h2 style={{ color: 'var(--text-main)', marginTop: '1.5rem' }}>Log Files</h2>
                    <p>
                        Koora Live follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
