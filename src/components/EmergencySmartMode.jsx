import { useState } from 'react'

const smartResponses = [
    {
        situation: "When asked a question you don't know:",
        answer: "\"That's actually a really nuanced topic. The literature is divided on this, but I lean towards the interpretation that considers multiple perspectives...\" *adjusts invisible glasses* 🤓"
    },
    {
        situation: "When your crush asks what you're into:",
        answer: "\"Oh, I'm really into quantum mechanics and... *checks notes* ...sunset photography. I also volunteer at... *squints at hand* ...animal shelters?\" 📸🐕"
    },
    {
        situation: "When the interviewer says 'Tell me about yourself':",
        answer: "\"I'm a passionate problem-solver who thrives in dynamic environments. My greatest weakness? I care TOO much about quality.\" *wipes single tear* 💪"
    },
    {
        situation: "When the professor asks 'Any questions?':",
        answer: "\"Yes professor, could you elaborate on the epistemological implications of your third slide? I found it particularly... *yawns intellectually* ...stimulating.\" 🎓"
    },
    {
        situation: "When someone says 'What do you think?':",
        answer: "\"I think we need to look at this holistically. Both sides have valid points, but the data clearly suggests... *trails off wisely* ...exactly what I was going to say.\" 🤔"
    },
    {
        situation: "When asked about your 5-year plan:",
        answer: "\"In 5 years, I see myself in a leadership role, having disrupted at least 2 industries and invented a new color. Also, I'll finally learn to cook rice properly.\" 🍚"
    },
    {
        situation: "Emergency filler for awkward silence:",
        answer: "\"You know what's fascinating? The mitochondria is the powerhouse of the cell. That's the only fact I remember from school and I use it in EVERY conversation.\" ⚡"
    },
    {
        situation: "When asked a math question:",
        answer: "\"Great question! So if we apply Euler's theorem... wait, that's for donuts. Let me use the Pythagorean theorem... no, that's triangles. Can I phone a friend?\" 📐"
    },
]

function EmergencySmartMode() {
    const [response, setResponse] = useState(null)
    const [isLoading, setIsLoading] = useState(false)

    const activateSmartMode = () => {
        setIsLoading(true)
        setResponse(null)

        setTimeout(() => {
            const randomResponse = smartResponses[Math.floor(Math.random() * smartResponses.length)]
            setResponse(randomResponse)
            setIsLoading(false)
        }, 1500)
    }

    return (
        <div className="feature-card emergency">
            <span className="card-icon">🚨</span>
            <h3 className="card-title">Emergency Smart Mode</h3>
            <p className="card-desc">
                Activate instant intelligence when you're caught off guard.
                Warning: May cause temporary imposter syndrome.
            </p>

            <button
                className={`emergency-btn ${isLoading ? 'active' : ''}`}
                onClick={activateSmartMode}
                disabled={isLoading}
                id="emergency-smart-btn"
            >
                {isLoading ? '🔄 Downloading Intelligence...' : '🚨 ACTIVATE EMERGENCY SMART MODE'}
            </button>

            {response && (
                <div className="smart-response">
                    <span className="response-label">📍 {response.situation}</span>
                    <p>{response.answer}</p>
                </div>
            )}
        </div>
    )
}

export default EmergencySmartMode
