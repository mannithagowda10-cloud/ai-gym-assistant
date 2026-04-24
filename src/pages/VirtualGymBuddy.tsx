import { useState, useRef, useEffect } from 'react'
import '../styles/pages.css'

interface Message {
  id: number
  text: string
  sender: 'user' | 'buddy'
  timestamp: Date
}

function VirtualGymBuddy() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hey! I'm your Virtual Gym Buddy! 💪 Ready to crush your workout today?",
      sender: 'buddy',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickReplies = [
    "How should I warm up?",
    "What's a good chest workout?",
    "How can I improve my form?",
    "What should I eat post-workout?"
  ]

  const aiResponses: { [key: string]: string } = {
    'warm up': "Great question! Start with 5-10 minutes of light cardio, then do dynamic stretches. Arm circles, leg swings, and cat-cow stretches work great!",
    'chest': "For chest, try this: Warm up with light cardio. Then do 3 sets of: 8 bench press, 10 incline dumbbell press, 12 cable flyes, 15 push-ups. Rest 90 seconds between sets!",
    'form': "Perfect form is crucial! Key tips: Keep your core tight, control the weight (don't swing), full range of motion, and breathe properly. Record yourself and compare to tutorials!",
    'post': "Post-workout nutrition is key! Aim for a meal with protein (chicken, fish, protein shake) and carbs (rice, potato, fruit) within 30-60 minutes. This aids recovery!",
    'default': "That's a great question! Remember to stay hydrated, maintain proper form, and listen to your body. Want specific exercise recommendations?"
  }

  const handleSendMessage = (text?: string) => {
    const messageText = text || input
    if (!messageText.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages([...messages, userMessage])
    setInput('')

    // Simulate AI response
    setTimeout(() => {
      const responseKey = Object.keys(aiResponses).find(key => 
        messageText.toLowerCase().includes(key)
      ) || 'default'

      const buddyMessage: Message = {
        id: messages.length + 2,
        text: aiResponses[responseKey],
        sender: 'buddy',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, buddyMessage])
    }, 500)
  }

  return (
    <main className="page buddy-page">
      <section className="section-header">
        <h1>🤖 Virtual Gym Buddy</h1>
        <p>Your AI-powered fitness companion and motivator</p>
      </section>

      <section className="buddy-section">
        <div className="buddy-container">
          <div className="chat-area">
            <div className="messages">
              {messages.map(msg => (
                <div key={msg.id} className={`message ${msg.sender}`}>
                  <div className="message-content">
                    <p>{msg.text}</p>
                    <span className="message-time">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="quick-replies">
              <p>Quick questions:</p>
              <div className="reply-buttons">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    className="quick-reply-btn"
                    onClick={() => handleSendMessage(reply)}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>

            <div className="chat-input-area">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask your gym buddy anything..."
                className="chat-input"
              />
              <button 
                onClick={() => handleSendMessage()}
                className="send-btn"
              >
                Send
              </button>
            </div>
          </div>

          <div className="buddy-sidebar">
            <div className="buddy-profile">
              <div className="buddy-avatar">🤖</div>
              <h3>Gym Buddy AI</h3>
              <p>Your 24/7 fitness coach</p>
            </div>

            <div className="buddy-features">
              <h4>I can help with:</h4>
              <ul>
                <li>✓ Workout planning</li>
                <li>✓ Form correction tips</li>
                <li>✓ Nutrition advice</li>
                <li>✓ Motivation & support</li>
                <li>✓ Recovery strategies</li>
                <li>✓ Exercise alternatives</li>
              </ul>
            </div>

            <div className="buddy-stats">
              <h4>Session Stats</h4>
              <div className="stat">
                <span>Messages:</span>
                <strong>{messages.length}</strong>
              </div>
              <div className="stat">
                <span>Session Time:</span>
                <strong>5 min</strong>
              </div>
              <div className="stat">
                <span>Motivation Level:</span>
                <strong>High 🔥</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default VirtualGymBuddy
