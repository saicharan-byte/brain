import { useState, useEffect, useRef } from 'react'

const reasons = [
    { id: 'exam', emoji: '📝', label: 'Exam in 10 min' },
    { id: 'interview', emoji: '💼', label: 'Job Interview' },
    { id: 'crush', emoji: '😍', label: 'Talking to Crush' },
    { id: 'viva', emoji: '🎤', label: 'Viva / Presentation' },
]

function BrainRental({ isRented, setIsRented, rentalReason, setRentalReason, timeLeft, setTimeLeft }) {
    const timerRef = useRef(null)

    useEffect(() => {
        if (isRented && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current)
                        setIsRented(false)
                        setRentalReason('')
                        return 600
                    }
                    return prev - 1
                })
            }, 1000)
        }
        return () => clearInterval(timerRef.current)
    }, [isRented])

    const handleRent = () => {
        if (!rentalReason) return
        setIsRented(true)
        setTimeLeft(600)
    }

    const handleReturn = () => {
        clearInterval(timerRef.current)
        setIsRented(false)
        setRentalReason('')
        setTimeLeft(600)
    }

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60)
        const s = seconds % 60
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    }

    const getReasonLabel = (id) => {
        const r = reasons.find(r => r.id === id)
        return r ? `${r.emoji} ${r.label}` : ''
    }

    const getWarningText = () => {
        if (timeLeft <= 30) return "🚨 BRAIN IS OVERHEATING! RETURN IMMEDIATELY!"
        if (timeLeft <= 60) return "😰 Less than 1 minute! Brain melting soon..."
        if (timeLeft <= 120) return "⚡ 2 minutes left! Think faster!"
        if (timeLeft <= 300) return "⏰ Half time! Make every neuron count!"
        return "🧠 Brain is warmed up and ready!"
    }

    return (
        <section className="rental-section">
            <div className="rental-card">
                {!isRented ? (
                    <>
                        <h2 className="rental-card-title">🧠 Rent Your Brain Now</h2>
                        <p className="rental-card-subtitle">
                            Select your emergency situation and get instant intelligence!
                        </p>

                        <p className="reason-label">Why do you need a brain? 🤔</p>
                        <div className="reason-options">
                            {reasons.map((reason) => (
                                <button
                                    key={reason.id}
                                    className={`reason-btn ${rentalReason === reason.id ? 'active' : ''}`}
                                    onClick={() => setRentalReason(reason.id)}
                                    id={`reason-btn-${reason.id}`}
                                >
                                    <span className="reason-emoji">{reason.emoji}</span>
                                    <span className="reason-text">{reason.label}</span>
                                </button>
                            ))}
                        </div>

                        <button
                            className="rent-button"
                            onClick={handleRent}
                            disabled={!rentalReason}
                            id="rent-brain-btn"
                        >
                            {rentalReason ? '🧠 Rent Brain Now - $0.00 (Free Trial!)' : 'Select a reason first! ☝️'}
                        </button>
                    </>
                ) : (
                    <div className="timer-section">
                        <div className="timer-brain">🧠</div>
                        <div className="timer-status">
                            <span className="dot"></span>
                            Brain Active & Connected
                        </div>
                        <p className="timer-reason">Reason: {getReasonLabel(rentalReason)}</p>
                        <div className="timer-display">{formatTime(timeLeft)}</div>
                        <div className="timer-progress">
                            <div
                                className="timer-progress-bar"
                                style={{ width: `${(timeLeft / 600) * 100}%` }}
                            />
                        </div>
                        <p className={`timer-warning ${timeLeft <= 60 ? 'critical' : ''}`}>
                            {getWarningText()}
                        </p>
                        <button className="return-brain-btn" onClick={handleReturn} id="return-brain-btn">
                            🔙 Return Brain Early (No Refund 😤)
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}

export default BrainRental
