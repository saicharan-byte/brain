import { useState, useEffect, useRef } from 'react'

const loadingStages = [
    "🔌 Connecting to brain server...",
    "📡 Downloading neurons...",
    "🧬 Installing synapses...",
    "⚡ Overclocking prefrontal cortex...",
    "🎯 Calibrating IQ sensors...",
    "💾 Loading Wikipedia into RAM...",
    "🔧 Fixing grammar module...",
    "✅ IQ boost complete!",
]

const resultMessages = [
    { iq: 420, message: "Einstein is jealous. Newton is shaking. You're basically a god now. 🧠✨" },
    { iq: 69, message: "Nice. That's all we'll say about this. 😏" },
    { iq: 9001, message: "IT'S OVER 9000!!! Your brain just went Super Saiyan! 🔥💥" },
    { iq: 404, message: "IQ Not Found. Have you tried turning your brain off and on again? 🔄" },
    { iq: 200, message: "You're officially smarter than 99% of people who took this test (sample size: 1) 📊" },
    { iq: 1337, message: "LEET IQ detected! You can now hack the mainframe and say 'I'm in' dramatically. 💻" },
    { iq: 42, message: "The answer to life, the universe, and everything. Your brain is cosmically aligned! 🌌" },
    { iq: 999, message: "Max IQ reached! Your brain has been overclocked. Side effects may include spontaneous knowledge drops. 🤯" },
]

function IQBooster() {
    const [isLoading, setIsLoading] = useState(false)
    const [currentStage, setCurrentStage] = useState(0)
    const [displayIQ, setDisplayIQ] = useState(0)
    const [result, setResult] = useState(null)
    const intervalRef = useRef(null)

    const startBoost = () => {
        setIsLoading(true)
        setCurrentStage(0)
        setResult(null)
        setDisplayIQ(0)

        let stage = 0
        const stageInterval = setInterval(() => {
            stage++
            setCurrentStage(stage)
            if (stage >= loadingStages.length - 1) {
                clearInterval(stageInterval)

                // Pick random result
                const randomResult = resultMessages[Math.floor(Math.random() * resultMessages.length)]

                // Animate IQ number counting up
                let currentIQ = 0
                const targetIQ = randomResult.iq
                const step = Math.max(1, Math.floor(targetIQ / 50))

                const countInterval = setInterval(() => {
                    currentIQ += step
                    if (currentIQ >= targetIQ) {
                        currentIQ = targetIQ
                        clearInterval(countInterval)
                        setIsLoading(false)
                        setResult(randomResult)
                    }
                    setDisplayIQ(currentIQ)
                }, 30)
            }
        }, 800)
    }

    return (
        <div className="feature-card iq-booster">
            <span className="card-icon">📈</span>
            <h3 className="card-title">IQ Booster</h3>
            <p className="card-desc">
                Boost your IQ with our totally real and scientifically accurate
                brain enhancement technology! (Results may vary. By "vary" we mean "fake".)
            </p>

            {!isLoading && !result && (
                <button
                    className="iq-btn"
                    onClick={startBoost}
                    id="iq-boost-btn"
                >
                    📈 Boost My IQ Now!
                </button>
            )}

            {isLoading && (
                <div className="iq-loading">
                    <div className="iq-spinner-container">
                        <div className="iq-spinner"></div>
                        <div className="iq-spinner-inner">{displayIQ || '🧠'}</div>
                    </div>
                    <p className="iq-status-text">Boosting in progress...</p>
                    <div className="iq-stages">
                        {loadingStages.map((stage, i) => (
                            <div
                                key={i}
                                className={`iq-stage ${i === currentStage ? 'active' : ''} ${i < currentStage ? 'done' : ''}`}
                            >
                                {i < currentStage ? '✅' : i === currentStage ? '⏳' : '⬜'} {stage}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {result && !isLoading && (
                <div className="iq-result">
                    <div className="iq-result-number">{result.iq}</div>
                    <p className="iq-result-label">Your New IQ Score™</p>
                    <p className="iq-result-joke">{result.message}</p>
                    <button
                        className="iq-btn"
                        onClick={startBoost}
                        style={{ marginTop: '15px' }}
                        id="iq-boost-again-btn"
                    >
                        🔄 Boost Again (Double or Nothing!)
                    </button>
                </div>
            )}
        </div>
    )
}

export default IQBooster
