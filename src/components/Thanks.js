import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Thanks() {
    const [showEmoji, setShowEmoji] = useState(false);
    const [showCena, setShowCena] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowEmoji(true), 300);
        const cenaTimer = setTimeout(() => setShowCena(true), 1200);
        return () => {
            clearTimeout(timer);
            clearTimeout(cenaTimer);
        };
    }, []);

    return (
        <>
            {/* Breadcrumb Section */}
            <div className="breadcrumbs bg-light py-2 shadow-sm">
                <div className="container">
                    <ol className="breadcrumb mb-0">
                        <li className="breadcrumb-item">
                            <Link to="/" className="text-decoration-none">
                                <span className="glyphicon glyphicon-home" aria-hidden="true"></span> Home
                            </Link>
                        </li>
                        <li className="breadcrumb-item active">Thanks</li>
                    </ol>
                </div>
            </div>

            {/* Main Thank You Section */}
            <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "80vh" }}>
                <div className="text-center p-4 rounded shadow-lg bg-white" style={{ maxWidth: "500px", width: "100%" }}>
                    <h2 className="fw-bold text-success mb-3">Thanks for signing up!</h2>

                    {/* Cute Emoji Animation */}
                    {showEmoji && (
                        <div
                            style={{
                                fontSize: "4rem",
                                animation: "popUp 0.6s ease forwards"
                            }}
                        >
                            🎉🙏
                        </div>
                    )}

                    {/* JOHN CENA APPEARS! */}
                    {showCena && (
                        <div style={{ margin: "2rem 0" }}>
                            <img
                                src="https://www.pngmart.com/files/22/John-Cena-PNG-Image.png"
                                alt="John Cena"
                                className="john-cena-jump"
                                style={{
                                    width: "200px",
                                    height: "auto",
                                    display: "block",
                                    margin: "0 auto"
                                }}
                            />
                                                <p className="text-muted mb-4">Please check your email to activate your account.</p>

                        </div>
                    )}

                    {/* Back to Home Button */}
                    <Link to="/" className="btn btn-primary mt-4 px-4 py-2">
                        Go to Home
                    </Link>
                </div>
            </div>

            {/* Animation Styles */}
            <style>
                {`
                    @keyframes popUp {
                        0% { transform: scale(0); opacity: 0; }
                        60% { transform: scale(1.2); opacity: 1; }
                        100% { transform: scale(1); }
                    }
                    @keyframes cenaJump {
                        0% {
                            transform: translateY(100px) scale(0.3) rotate(-20deg);
                            opacity: 0;
                        }
                        60% {
                            transform: translateY(-30px) scale(1.2) rotate(8deg);
                            opacity: 1;
                        }
                        80% {
                            transform: translateY(10px) scale(0.95) rotate(-3deg);
                        }
                        100% {
                            transform: translateY(0) scale(1) rotate(0);
                            opacity: 1;
                        }
                    }
                    .john-cena-jump {
                        animation: cenaJump 0.9s cubic-bezier(.6,-0.28,.74,.05) forwards;
                    }
                `}
            </style>
        </>
    );
}

export default Thanks;
