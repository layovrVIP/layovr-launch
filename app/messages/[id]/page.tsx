"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, Send, Mic, Paperclip, Bot } from "lucide-react"
import BottomNav from "@/components/bottom-nav"
import VoiceRecorder from "@/components/voice-recorder"
import { useHaptic } from "@/hooks/use-haptic"
import { useAIChat } from "@/hooks/use-ai-chat"
import {
  getChatConversation,
  addMessageToConversation,
  markConversationAsRead,
  type ChatMessage,
} from "@/data/chat-data"

export default function ChatPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [otherTyping, setOtherTyping] = useState(false)
  const [conversation, setConversation] = useState<any>(null)
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false)
  const [playingAudio, setPlayingAudio] = useState<number | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { triggerHaptic } = useHaptic()
  const { generateResponse, isGenerating } = useAIChat()

  useEffect(() => {
    // Load conversation data
    const conv = getChatConversation(params.id)
    if (conv) {
      setConversation(conv)
      setMessages(conv.messages)
      markConversationAsRead(params.id)
    }
  }, [params.id])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (message.trim() && !isTyping && conversation) {
      const userMessage: ChatMessage = {
        id: messages.length + 1,
        sender: "user",
        message: message.trim(),
        time: new Date().toLocaleString(),
        isNew: true,
        type: "text",
      }

      // Add user message
      const updatedMessages = [...messages, userMessage]
      setMessages(updatedMessages)
      addMessageToConversation(params.id, userMessage)

      setMessage("")
      setIsTyping(true)
      triggerHaptic("light")

      // Show typing indicator
      setOtherTyping(true)

      try {
        // Generate AI response
        const aiResponse = await generateResponse(userMessage.message!, conversation.profileName, updatedMessages)

        // Add AI response after delay
        setTimeout(
          () => {
            setOtherTyping(false)
            const aiMessage: ChatMessage = {
              id: updatedMessages.length + 1,
              sender: "other",
              message: aiResponse,
              time: new Date().toLocaleString(),
              isNew: true,
              type: "text",
            }

            const finalMessages = [...updatedMessages, aiMessage]
            setMessages(finalMessages)
            addMessageToConversation(params.id, aiMessage)
            setIsTyping(false)
            triggerHaptic("success")
          },
          1500 + Math.random() * 1000,
        ) // Random delay for realism
      } catch (error) {
        console.error("Failed to generate AI response:", error)
        setOtherTyping(false)
        setIsTyping(false)
      }
    }
  }

  const handleVoiceSend = (audioBlob: Blob, duration: number) => {
    const newMessage: ChatMessage = {
      id: messages.length + 1,
      sender: "user",
      audioBlob,
      audioDuration: duration,
      time: new Date().toLocaleString(),
      isNew: true,
      type: "voice",
    }

    const updatedMessages = [...messages, newMessage]
    setMessages(updatedMessages)
    addMessageToConversation(params.id, newMessage)
    setShowVoiceRecorder(false)
    triggerHaptic("success")

    // Generate AI response to voice message
    setTimeout(async () => {
      setOtherTyping(true)
      try {
        const aiResponse = await generateResponse(
          "I sent you a voice message",
          conversation?.profileName || "Traveler",
          updatedMessages,
        )

        setTimeout(() => {
          setOtherTyping(false)
          const aiMessage: ChatMessage = {
            id: updatedMessages.length + 1,
            sender: "other",
            message: aiResponse,
            time: new Date().toLocaleString(),
            isNew: true,
            type: "text",
          }

          const finalMessages = [...updatedMessages, aiMessage]
          setMessages(finalMessages)
          addMessageToConversation(params.id, aiMessage)
        }, 1000)
      } catch (error) {
        setOtherTyping(false)
      }
    }, 500)
  }

  const playAudio = (messageId: number, audioBlob: Blob) => {
    if (playingAudio === messageId) {
      setPlayingAudio(null)
      return
    }

    const audio = new Audio(URL.createObjectURL(audioBlob))
    setPlayingAudio(messageId)
    triggerHaptic("light")

    audio.onended = () => setPlayingAudio(null)
    audio.play()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value)
  }

  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <p className="text-muted">Conversation not found</p>
          <button onClick={() => router.back()} className="mt-4 text-blue-500">
            Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full max-h-[805px] bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="p-4 flex-shrink-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="text-sm text-muted mb-2 animate-fade-in">Messaging</div>

        {/* Chat Header */}
        <div className="flex items-center justify-between animate-slide-down">
          <div className="flex items-center">
            <div
              className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-full p-1.5 mr-2 cursor-pointer transition-all duration-300 hover:scale-110 hover:shadow-lg active:scale-95"
              onClick={() => router.push("/messages")}
            >
              <ChevronLeft className="h-5 w-5 text-white" />
            </div>
            <div className="flex items-center">
              <div className="relative">
                <img
                  src={conversation.profileImage || "/placeholder.svg?height=40&width=40"}
                  alt={conversation.profileName}
                  className="h-10 w-10 rounded-full mr-3 border-2 border-blue-200 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src =
                      "/placeholder.svg?height=40&width=40&text=" +
                      encodeURIComponent(conversation.profileName.charAt(0))
                  }}
                />
                <div className="absolute bottom-0 right-2 h-3 w-3 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <p className="font-medium text-contrast">{conversation.profileName}</p>
                <div className="flex items-center space-x-1">
                  <p className="text-xs text-green-500">Online</p>
                  <Bot className="h-3 w-3 text-blue-500" title="AI-powered responses" />
                </div>
              </div>
            </div>
          </div>
          <button className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95">
            Unmatch
          </button>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto pb-[140px]">
        <div className="p-4">
          <div className="space-y-3">
            {messages.map((msg, index) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} ${msg.isNew ? "animate-message-in" : "animate-fade-in"}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-3 shadow-sm transition-all duration-300 hover:shadow-md ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-tr-md"
                      : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-tl-md"
                  }`}
                >
                  {msg.type === "text" ? (
                    <p className="text-sm">{msg.message}</p>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => msg.audioBlob && playAudio(msg.id, msg.audioBlob)}
                        className="bg-white bg-opacity-20 rounded-full p-2 hover:bg-opacity-30 transition-colors"
                      >
                        <div
                          className="w-4 h-4 border-l-2 border-white"
                          style={{
                            borderLeft: playingAudio === msg.id ? "4px solid white" : "0",
                            borderTop: playingAudio === msg.id ? "4px solid transparent" : "4px solid white",
                            borderBottom: playingAudio === msg.id ? "4px solid transparent" : "4px solid white",
                          }}
                        />
                      </button>
                      <span className="text-xs font-mono">
                        {msg.audioDuration ? formatTime(msg.audioDuration) : "0:00"}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {(otherTyping || isGenerating) && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-md p-3 max-w-[80%]">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                    {isGenerating && <Bot className="h-3 w-3 text-blue-500 animate-pulse" />}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Voice Recorder */}
      {showVoiceRecorder && (
        <div className="absolute bottom-[140px] left-0 right-0 p-4 z-50">
          <VoiceRecorder onSend={handleVoiceSend} onCancel={() => setShowVoiceRecorder(false)} />
        </div>
      )}

      {/* Fixed Message Input */}
      <div className="absolute bottom-[80px] left-0 right-0 p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-full border border-gray-300 dark:border-gray-600 shadow-lg">
          <div className="flex items-center p-2">
            <button
              onClick={() => setShowVoiceRecorder(true)}
              className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
            >
              <Mic className="h-4 w-4" />
            </button>
            <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
              <Paperclip className="h-4 w-4" />
            </button>
            <input
              ref={inputRef}
              type="text"
              placeholder="Say something..."
              className="flex-1 px-2 py-2 bg-transparent outline-none font-light text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
              value={message}
              onChange={handleInputChange}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              disabled={isTyping || isGenerating}
            />
            <button
              className={`p-2 rounded-full transition-all duration-300 ${
                message.trim() && !isTyping && !isGenerating
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:shadow-lg hover:scale-110 active:scale-95"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-400"
              }`}
              onClick={handleSend}
              disabled={!message.trim() || isTyping || isGenerating}
            >
              <Send
                className={`h-4 w-4 transition-transform duration-300 ${message.trim() ? "translate-x-0.5" : ""}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-0 left-0 right-0">
        <BottomNav activeTab="messages" />
      </div>
    </div>
  )
}
