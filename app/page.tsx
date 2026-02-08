"use client"

import { TamboProvider, useTamboThread, useTamboThreadInput } from "@tambo-ai/react"
import { tamboComponents } from "@/lib/tambo-components"
import { tamboTools } from "@/lib/tambo-tools"
import { mcpServers } from "@/lib/mcp-config"
import { Send, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { QuickActions } from "@/components/ui/quick-actions"
import { useEffect, useRef, useState } from "react"

function ChatInterface() {
  const { thread } = useTamboThread()
  const { value, setValue, submit, isPending } = useTamboThreadInput()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [isListening, setIsListening] = useState(false)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [thread.messages])

  const handleQuickAction = (action: string) => {
    setValue(action)
    submit()
  }

  const handleVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice input not supported in this browser. Please use Chrome or Edge.")
      return
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-US"

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setValue(transcript)
      setTimeout(() => submit(), 100)
    }

    recognition.onerror = () => {
      setIsListening(false)
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognition.start()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim() && !isPending) {
      submit()
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <header className="bg-white border-b border-gray-200 p-4 shadow-sm">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">🌍 LifeOS Assistant</h1>
          <QuickActions onAction={handleQuickAction} />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {thread.messages.length === 0 && (
            <div className="text-center py-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Welcome to LifeOS Assistant! 👋
              </h2>
              <p className="text-gray-600 mb-6">
                Powered by <span className="font-semibold text-purple-600">Tambo AI</span> - Generative UI + Local Tools + MCP Integration
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">💰</div>
                  <h3 className="font-semibold mb-1">Finance</h3>
                  <p className="text-sm text-gray-600">Track expenses, budgets, and savings</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">🩺</div>
                  <h3 className="font-semibold mb-1">Health</h3>
                  <p className="text-sm text-gray-600">Manage reminders and appointments</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">📅</div>
                  <h3 className="font-semibold mb-1">Planning</h3>
                  <p className="text-sm text-gray-600">Organize tasks and schedules</p>
                </div>
              </div>
            </div>
          )}

          {thread.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-lg p-4 ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-900 shadow-sm"
                }`}
              >
                {message.renderedComponent ? (
                  <div>
                    {message.renderedComponent}
                  </div>
                ) : (
                  Array.isArray(message.content) ? (
                    message.content.map((part, i) =>
                      part.type === "text" ? (
                        <p key={i} className="whitespace-pre-wrap">
                          {part.text}
                        </p>
                      ) : null
                    )
                  ) : (
                    <p className="whitespace-pre-wrap">{String(message.content)}</p>
                  )
                )}
              </div>
            </div>
          ))}

          {isPending && (
            <div className="flex justify-start">
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 p-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Type a message or use voice input..."
              disabled={isPending}
              className="flex-1"
            />
            <Button
              type="button"
              onClick={handleVoiceInput}
              disabled={isPending || isListening}
              variant={isListening ? "destructive" : "outline"}
              size="icon"
            >
              <Mic className={`w-5 h-5 ${isListening ? "animate-pulse" : ""}`} />
            </Button>
            <Button type="submit" disabled={isPending || !value.trim()} size="icon">
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-xs text-gray-500 text-center mt-2">
            Powered by Tambo AI (Generative + Tools + MCP) • Try: "dashboard", "show expenses", "remember my name is John"
          </p>
        </div>
      </footer>
    </div>
  )
}

export default function Home() {
  const apiKey = process.env.NEXT_PUBLIC_TAMBO_API_KEY

  if (!apiKey) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold text-red-600 mb-4">⚠️ Missing API Key</h1>
          <p className="text-gray-700">
            Please add your Tambo API key to <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Run: <code className="bg-gray-100 px-2 py-1 rounded">npx tambo init</code>
          </p>
        </div>
      </div>
    )
  }

  return (
    <TamboProvider
      components={tamboComponents}
      tools={tamboTools}
      mcpServers={mcpServers}
      apiKey={apiKey}
    >
      <ChatInterface />
    </TamboProvider>
  )
}
