import { useState } from 'react'

const confidenceQuotes = [
    {
        quote: "Walk in like you own the building. If anyone asks, say 'I'm considering purchasing it.'",
        pose: "💪 Power Pose: Stand with hands on hips like Superman",
        level: 94
    },
    {
        quote: "Remember: Everyone in the room is just as confused as you. They're just better at hiding it.",
        pose: "🕶️ Power Move: Put on invisible sunglasses slowly",
        level: 87
    },
    {
        quote: "If you don't know the answer, just say 'Interesting perspective' and nod thoughtfully.",
        pose: "🤔 Power Nod: Stroke invisible beard while nodding",
        level: 91
    },
    {
        quote: "Maintain eye contact for exactly 3 seconds. Any less is weak, any more is creepy.",
        pose: "👁️ Power Stare: Practice in mirror (but not too long)",
        level: 78
    },
    {
        quote: "Start every sentence with 'In my experience...' even if you have zero experience.",
        pose: "☝️ Power Gesture: Point upward like you just discovered gravity",
        level: 96
    },
    {
        quote: "If someone asks something hard, say 'Let me circle back on that' and then never circle back.",
        pose: "🔄 Power Move: Slowly spin in your chair",
        level: 89
    },
    {
        quote: "Dress one level above everyone else. If they're in casual, wear business casual. If they're naked... wait, that's a different problem.",
        pose: "👔 Power Outfit: Adjust tie you're not wearing",
        level: 82
    },
    {
        quote: "End every statement with 'and that's a fact' to make it sound more true. Works 60% of the time, every time.",
        pose: "📊 Power Stats: Quote fake statistics confidently",
        level: 99
    },
]

function FakeConfidence() {
    const [result, setResult] = useState(null)
    const [isGenerating, setIsGenerating] = useState(false)

    const generateConfidence = () => {
        setIsGenerating(true)
        setResult(null)

        setTimeout(() => {
            const random = confidenceQuotes[Math.floor(Math.random() * confidenceQuotes.length)]
            setResult(random)
            setIsGenerating(false)
        }, 1800)
    }

    return (
        <div className="feature-card confidence">
            <span className="card-icon">😎</span>
            <h3 className="card-title">Fake Confidence Generator</h3>
            <p className="card-desc">
                Generate instant fake confidence! Walk in like you own the place.
                Nobody needs to know you Googled "how to be smart" 5 mins ago.
            </p>

            <button
                className="confidence-btn"
                onClick={generateConfidence}
                disabled={isGenerating}
                id="confidence-btn"
            >
                {isGenerating ? '😎 Generating swagger...' : '😎 Generate Fake Confidence'}
            </button>

            {result && (
                <div className="confidence-result">
                    <div className="confidence-quote">
                        <p>"{result.quote}"</p>
                    </div>
                    <p className="confidence-pose">{result.pose}</p>
                    <div className="confidence-meter">
                        <div className="meter-label">
                            <span>Confidence Level</span>
                            <span>{result.level}%</span>
                        </div>
                        <div className="meter-bar">
                            <div className="meter-fill" style={{ '--target-width': `${result.level}%` }} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default FakeConfidence
