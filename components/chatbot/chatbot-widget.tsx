'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Loader, Bot, User, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ChatStep {
  key: string
  question: string
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea'
  options?: string[]
  required?: boolean
  placeholder?: string
}

const steps: ChatStep[] = [
  { key: 'name', question: "What's your name?", type: 'text', required: true, placeholder: 'Your full name' },
  { key: 'email', question: "What's your email address?", type: 'email', required: true, placeholder: 'your@email.com' },
  { key: 'company', question: "What company do you represent?", type: 'text', placeholder: 'Company name' },
  { key: 'industry', question: "What industry are you in?", type: 'select', options: ['Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Professional Services', 'Other'], placeholder: 'Select your industry' },
  { key: 'service', question: "What service are you interested in?", type: 'select', options: ['AI Consulting', 'AI Development', 'AI Agents', 'Equity Research', 'Market Analysis', 'Technology Development', 'Strategy Consulting', 'Other'], placeholder: 'Select a service' },
  { key: 'budget', question: "What's your approximate budget range?", type: 'select', options: ['Under $10k', '$10k - $50k', '$50k - $100k', '$100k - $500k', '$500k+', 'Not sure'], placeholder: 'Select budget range' },
  { key: 'timeline', question: "What's your preferred timeline?", type: 'select', options: ['ASAP', '1-3 months', '3-6 months', '6+ months', 'Just exploring'], placeholder: 'Select timeline' },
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
  const inputRef = useRef<HTMLInputElement>(null)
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
          setMessages(prev => [...prev, { role: 'bot', text: 'Thank you! We\'ve received your information and will be in touch within 24 hours. A confirmation has been sent to your email.' }])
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
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] glass rounded-2xl shadow-2xl overflow-hidden border border-border"
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Cyfotechy AI</h3>
                  <p className="text-xs opacity-80">Project Assistant</p>
                </div>
              </div>
            </div>

            <div className="h-[400px] overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-3 ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-md'
                      : 'bg-muted text-foreground rounded-bl-md'
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
              {submitting && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-2xl rounded-bl-md p-3">
                    <Loader size={18} className="animate-spin text-primary" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {!submitted && currentStep < steps.length && (
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  {steps[currentStep].type === 'select' ? (
                    <select
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">{steps[currentStep].placeholder || 'Select...'}</option>
                      {steps[currentStep].options?.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input
                      ref={inputRef as any}
                      type={steps[currentStep].type}
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSend()}
                      placeholder={steps[currentStep].placeholder || 'Type your answer...'}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  )}
                  <button onClick={handleSend} disabled={!input.trim()} className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-50 transition-all">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            )}

            {submitted && (
              <div className="p-4 border-t border-border">
                <Button className="w-full" variant="outline" onClick={reset}>Start New Conversation</Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
