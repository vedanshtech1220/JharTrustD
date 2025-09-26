import React from 'react';
 // Import the CSS file

// ✅ Define component type
const landingPage: React.FC = () => {
    return (
        <>
            <header
                style={{
                    padding: '20px 5%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                    backgroundColor: '#0d1a2e',
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src="https://jharsewa.jharkhand.gov.in/resources/homePage/20/images/logo-jharkhand.png"
                        alt="Jharkhand Logo"
                        style={{ height: '70px', marginRight: '15px', borderRadius: '15px' }}
                    />
                    <span style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '1px' }}>
                        JHARTRUST
                    </span>
                </div>
                <nav style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
                    <a href="#solution" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500 }}>
                        The Solution
                    </a>
                    <a href="#features" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500 }}>
                        Features
                    </a>
                    <a href="#stakeholders" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500 }}>
                        For Employers
                    </a>
                    <a href="#stakeholders" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500 }}>
                        For Institutions
                    </a>
                    <a
                        href="#"
                        className="btn-primary"
                        style={{
                            backgroundColor: '#28a745',
                            color: 'white',
                            padding: '10px 25px',
                            borderRadius: '5px',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                        }}
                    >
                        Verify Certificate
                    </a>
                </nav>
            </header>

            {/* Your main sections remain unchanged */}
            <main>
                {/* HERO SECTION */}
                <section
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '80px 5%',
                        textAlign: 'left',
                        backgroundImage: "url('https://www.blockcerts.org/images/verifier-bg.png')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div style={{ maxWidth: '50%' }}>
                        <h1
                            style={{
                                fontSize: '52px',
                                fontWeight: 700,
                                lineHeight: 1.2,
                                marginBottom: '20px',
                            }}
                        >
                            Verify Academic Certificates in Seconds, Not Weeks
                        </h1>
                        <p
                            style={{
                                fontSize: '18px',
                                color: '#a9b3c4',
                                marginBottom: '30px',
                            }}
                        >
                            JharTrust is an AI-powered digital platform for instant, tamper-proof
                            authentication of academic credentials across Jharkhand, designed to detect
                            forged degrees with over 90% accuracy.
                        </p>
                        <div>
                            <a
                                href="#"
                                className="btn-primary"
                                style={{
                                    backgroundColor: '#28a745',
                                    color: 'white',
                                    padding: '15px 35px',
                                    borderRadius: '5px',
                                    textDecoration: 'none',
                                    fontWeight: 'bold',
                                    marginRight: '15px',
                                }}
                            >
                                Verify a Certificate Now
                            </a>
                        </div>
                    </div>
                    <div style={{ maxWidth: '40%' }}>
                        <img
                            src="https://i.pinimg.com/1200x/ea/b7/d0/eab7d0e682d716659817ff8e03f05bed.jpg"
                            alt="Certificate Verification Illustration"
                            style={{ width: '100%', borderRadius: '10px' }}
                        />
                    </div>
                </section>

                {/* REST OF SECTIONS… */}
                {/* Keep your <section> blocks same as before. No type changes needed. */}
            </main>

            <footer
                style={{
                    padding: '40px 5%',
                    backgroundColor: '#0b1729',
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    textAlign: 'center',
                    color: '#a9b3c4',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '20px',
                    }}
                >
                    <div style={{ textAlign: 'left' }}>
                        <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#fff' }}>
                            JHARTRUST
                        </span>
                        <p style={{ margin: '5px 0 0 0' }}>
                            A Smart India Hackathon project by <strong>Team Tech Veer</strong>.
                        </p>
                        <p style={{ margin: '5px 0 0 0' }}>
                            Addressing SIH Problem Statement ID: SIH25029.
                        </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <a href="#" style={{ color: '#a9b3c4', textDecoration: 'none', marginLeft: '20px' }}>
                            About Us
                        </a>
                        <a href="#" style={{ color: '#a9b3c4', textDecoration: 'none', marginLeft: '20px' }}>
                            Contact
                        </a>
                        <a href="#" style={{ color: '#a9b3c4', textDecoration: 'none', marginLeft: '20px' }}>
                            Privacy Policy
                        </a>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid #1a233a', paddingTop: '20px', marginTop: '20px' }}>
                    <p style={{ margin: 0 }}>&copy; 2025 JharTrust. All Rights Reserved.</p>
                </div>
            </footer>
        </>
    );
};

export default landingPage;
