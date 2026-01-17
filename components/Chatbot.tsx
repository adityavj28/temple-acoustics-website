'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi'
import { chatbotKnowledge } from '@/lib/chatbotKnowledge'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Namaste! I\'m your Temple Acoustics AI guide. Ask me about ancient Indian temple architecture, sound science, or acoustic phenomena.',
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const findAnswer = (question: string): string => {
    const lowerQuestion = question.toLowerCase()

    // Check knowledge base
    for (const topic of chatbotKnowledge.topics) {
      if (topic.keywords.some((keyword) => lowerQuestion.includes(keyword))) {
        return topic.answer
      }
    }

    // Check for specific temple questions
    for (const temple of chatbotKnowledge.temples) {
      if (lowerQuestion.includes(temple.name.toLowerCase())) {
        return temple.description
      }
    }

    // Check for acoustic concepts
    for (const concept of chatbotKnowledge.concepts) {
      if (lowerQuestion.includes(concept.term.toLowerCase())) {
        return concept.explanation
      }
    }

    // Default response
    return chatbotKnowledge.defaultResponse
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const answer = findAnswer(input)
    const assistantMessage: Message = { role: 'assistant', content: answer }

    setIsTyping(false)
    setMessages((prev) => [...prev, assistantMessage])
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const suggestedQuestions = [
    'Why do temple bells sound calming?',
    'How did ancient builders understand acoustics?',
    'Explain musical pillars',
    'What is Nada Brahma?',
  ]

  return (
    <>
      {/* Floating Button */}
      <motion.button
        id="chatbot-trigger"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
          isOpen
            ? 'bg-primary-500 text-dark-200'
            : 'bg-primary-500/90 text-white glass hover:bg-primary-500'
        }`}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <FiX size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <FiMessageCircle size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 z-40 w-[90vw] max-w-md h-[70vh] max-h-[600px] glass-strong rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-primary-500/30"
          >
            {/* Header */}
            <div className="bg-primary-500/20 px-6 py-4 border-b border-primary-500/30">
              <h3 className="text-xl font-serif text-primary-300 flex items-center">
                <span className="mr-2">🕉️</span>
                Temple Acoustics AI
              </h3>
              <p className="text-sm text-sandstone-400 mt-1">
                Ask me about temple acoustics
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === 'user'
                        ? 'bg-primary-500 text-dark-200'
                        : 'glass text-sandstone-200 border border-sandstone-800/30'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="glass rounded-lg px-4 py-2">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.2s' }}
                      />
                      <div
                        className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"
                        style={{ animationDelay: '0.4s' }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            {messages.length <= 1 && (
              <div className="px-6 py-4 border-t border-sandstone-800/30">
                <p className="text-xs text-sandstone-500 mb-2">Try asking:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInput(question)
                        inputRef.current?.focus()
                      }}
                      className="text-xs glass px-3 py-1 rounded-full text-sandstone-300 hover:border-primary-500/50 transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="px-6 py-4 border-t border-sandstone-800/30 bg-dark-100/40">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about temple acoustics..."
                  className="flex-1 bg-dark-200/50 border border-sandstone-800/30 rounded-lg px-4 py-2 text-sandstone-200 placeholder-sandstone-500 focus:outline-none focus:border-primary-500/50"
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={!input.trim()}
                  className="bg-primary-500 text-dark-200 p-2 rounded-lg hover:bg-primary-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <FiSend size={20} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
