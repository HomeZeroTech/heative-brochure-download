import React, { useState } from 'react';
import './widget.css';

function App() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Vul alstublieft een geldig e-mailadres in.');
            setLoading(false);
            return;
        }

        const payload = {
            Email: email,
            FlowID: 'bd4b9115-a9b1-45de-80a6-4aa16a651c1e'
        };

        try {
            const response = await fetch('https://pico.homezero.nl/rest/pico/v1/assignments/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-Key': 'Mf6euyady3dlB09ewzB56nCVcVwStk1s'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error('Er is iets misgegaan. Probeer het later opnieuw.');
            }

            setSuccess(true);
        } catch (err) {
            console.error('Submission error:', err);
            // Even if API fails, sometimes we might want to show success or a specific error. 
            // For now, generic error.
            setError('Er is iets misgegaan bij het versturen. Probeer het later opnieuw.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="heative-widget">
                <div className="heative-success">
                    <div className="heative-success-icon">✓</div>
                    <h2 className="heative-title" style={{ textAlign: 'center' }}>Bedankt!</h2>
                    <p className="heative-subtitle" style={{ textAlign: 'center', marginBottom: 0 }}>
                        De brochure is onderweg naar <strong>{email}</strong>.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="heative-widget">
            <h2 className="heative-title">Download onze brochure</h2>
            <p className="heative-subtitle">
                Ontvang direct onze uitgebreide brochure met alle informatie over warmtepompen.
            </p>

            <form className="heative-form" onSubmit={handleSubmit}>
                <div className="heative-input-group">
                    <label htmlFor="email" className="heative-label">E-mailadres</label>
                    <input
                        type="email"
                        id="email"
                        className="heative-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="uw.naam@voorbeeld.nl"
                        required
                    />
                </div>

                {error && <div className="heative-error">{error}</div>}

                <button type="submit" className="heative-button" disabled={loading}>
                    {loading ? 'Bezig met versturen...' : 'Download aanvragen'}
                </button>
            </form>
        </div>
    );
}

export default App;
