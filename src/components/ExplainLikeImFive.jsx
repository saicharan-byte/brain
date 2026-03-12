import { useState } from 'react'

const explanations = {
    'quantum physics': "Imagine you have a magic marble. When you're NOT looking at it, it's in EVERY color at once — red, blue, green, ALL of them! But the moment you peek at it... BOOM! It picks just one color. That's quantum physics! The marble is shy. 🔮",
    'blockchain': "Imagine you and your friends have matching diaries. Every time someone trades a Pokemon card, EVERYONE writes it down. Nobody can cheat because everyone's diary has to match! That's blockchain — a bunch of matching diaries! 📓✨",
    'machine learning': "You know how you learned that the stove is hot? You touched it (ouch!), and now you know. Computers do the same thing but without the crying. They look at TONS of examples and go 'Oh! I see the pattern now!' Like a robot baby learning stuff! 🤖👶",
    'recursion': "You know those Russian dolls where you open one and there's a smaller one inside? And you keep opening them until you find the teeny tiny one? That's recursion! A thing... inside the same thing... inside the same thing... 🪆",
    'api': "Imagine you're at a restaurant. You don't go into the kitchen to cook, right? You tell the waiter what you want, the waiter tells the chef, and food comes back! The waiter is an API — the messenger between you and the kitchen! 🍕",
    'cloud computing': "You know how you can watch Netflix on any TV? The movies aren't IN your TV — they live on Netflix's super-computers somewhere far away. Cloud computing is like that, but for everything! Your stuff lives in the sky! ☁️",
    'default': "Okay so imagine you're 5 years old (not hard, right? 😄). Now imagine the most complicated thing in the world was actually just... a sandwich. Everything is sandwiches. Layers on layers. The universe is a cosmic sandwich. 🥪 There, I explained it!"
}

function ExplainLikeImFive() {
    const [topic, setTopic] = useState('')
    const [explanation, setExplanation] = useState(null)
    const [isThinking, setIsThinking] = useState(false)

    const handleExplain = () => {
        if (!topic.trim()) return
        setIsThinking(true)
        setExplanation(null)

        setTimeout(() => {
            const key = Object.keys(explanations).find(k =>
                topic.toLowerCase().includes(k)
            )
            setExplanation(explanations[key] || explanations['default'])
            setIsThinking(false)
        }, 2000)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleExplain()
    }

    return (
        <div className="feature-card eli5">
            <span className="card-icon">👶</span>
            <h3 className="card-title">Explain Like I'm 5</h3>
            <p className="card-desc">
                Type any complex topic and we'll explain it so simply, even a
                toddler would get it. No PhD required!
            </p>

            <div className="eli5-input-group">
                <input
                    type="text"
                    className="eli5-input"
                    placeholder="Type a topic... (try 'quantum physics')"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    onKeyDown={handleKeyPress}
                    id="eli5-topic-input"
                />
            </div>

            <button
                className="eli5-btn"
                onClick={handleExplain}
                disabled={isThinking || !topic.trim()}
                id="eli5-explain-btn"
            >
                {isThinking ? '🤔 Dumbing it down...' : '👶 Explain Like I\'m 5!'}
            </button>

            {explanation && (
                <div className="eli5-response">
                    <span className="baby-emoji">👶</span>
                    <p>{explanation}</p>
                </div>
            )}
        </div>
    )
}

export default ExplainLikeImFive
