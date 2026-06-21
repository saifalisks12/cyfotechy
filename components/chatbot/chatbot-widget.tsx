'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Loader, Bot } from 'lucide-react'

interface ChatStep {
  key: string
  question: string
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea'
  options?: string[]
  placeholder?: string
}

const steps: ChatStep[] = [
  { key: 'name', question: "What's your name?", type: 'text', placeholder: 'Your full name' },
  { key: 'email', question: "What's your email address?", type: 'email', placeholder: 'your@email.com' },
  { key: 'company', question: "What company do you represent?", type: 'text', placeholder: 'Company name' },
  { key: 'industry', question: "What industry are you in?", type: 'select', options: ['Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Professional Services', 'Other'] },
  { key: 'service', question: "What service are you interested in?", type: 'select', options: ['AI Consulting', 'AI Development', 'Equity Research', 'Market Analysis', 'Technology Development', 'Strategy Consulting', 'Other'] },
  { key: 'budget', question: "What's your approximate budget range?", type: 'select', options: ['Under $10k', '$10k - $50k', '$50k - $100k', '$100k - $500k', '$500k+', 'Not sure'] },
  { key: 'timeline', question: "What's your preferred timeline?", type: 'select', options: ['ASAP', '1-3 months', '3-6 months', '6+ months', 'Just exploring'] },
  { key: 'requirements', question: "Tell us about your project requirements", type: 'textarea', placeholder: 'Describe your project, goals, and expectations...' },
]

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [input, setInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; text: string }[]>([
    { role: 'bot', text: "Hi! I'm your AI assistant. Tell me about your project and I'll help connect you with the right team." },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isOpen && currentStep < steps.length) {
      const timer = setTimeout(() => {
        setMessages(prev => [...prev, { role: 'bot', text: steps[currentStep].question }])
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [isOpen, currentStep])

  const handleSend = async () => {
    if (!input.trim()) return
    const step = steps[currentStep]
    setMessages(prev => [...prev, { role: 'user', text: input }])
    setAnswers(prev => ({ ...prev, [step.key]: input }))
    setInput('')

    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    } else {
      setSubmitting(true)
      try {
        const res = await fetch('/api/chatbot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...answers, [step.key]: input }),
        })
        const data = await res.json()
        if (data.success) {
          setSubmitted(true)
          setMessages(prev => [...prev, { role: 'bot', text: 'Thank you! We\'ve received your information and will be in touch within 24 hours.' }])
        }
      } catch {
        setMessages(prev => [...prev, { role: 'bot', text: 'Something went wrong. Please try again or email us directly.' }])
      } finally {
        setSubmitting(false)
      }
    }
  }

  const reset = () => {
    setCurrentStep(0)
    setAnswers({})
    setInput('')
    setSubmitted(false)
    setMessages([{ role: 'bot', text: "Hi! I'm your AI assistant. Tell me about your project and I'll help connect you with the right team." }])
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-20 right-5 z-50 w-[360px] max-w-[calc(100vw-40px)] bg-background rounded-xl shadow-xl border border-border overflow-hidden"
          >
            <div className="bg-primary p-3.5 text-primary-foreground">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary-foreground/15 flex items-center justify-center">
                  <Bot size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium">Cyfotechy AI</p>
                  <p className="text-xs opacity-75">Project Assistant</p>
                </div>
              </div>
            </div>

            <div className="h-[360px] overflow-y-auto p-3.5 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-xl p-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-sm'
                      : 'bg-muted text-foreground rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {submitting && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-xl rounded-tl-sm p-2.5">
                    <Loader size={16} className="animate-spin text-primary" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {!submitted && currentStep < steps.length && (
              <div className="p-3.5 border-t border-border">
                <div className="flex gap-2">
                  {steps[currentStep].type === 'select' ? (
                    <select
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">{steps[currentStep].placeholder || 'Select...'}</option>
                      {steps[currentStep].options?.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input
                      type={steps[currentStep].type}
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder={steps[currentStep].placeholder || 'Type your answer...'}
                      className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  )}
                  <button
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 transition-all flex-shrink-0"
                    aria-label="Send message"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </div>
            )}

            {submitted && (
              <div className="p-3.5 border-t border-border">
                <button onClick={reset} className="w-full py-2 rounded-lg border border-border text-xs font-medium hover:bg-muted/50 transition-colors">
                  Start New Conversation
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
