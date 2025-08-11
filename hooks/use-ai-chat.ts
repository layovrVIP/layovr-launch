"use client"

import { useState } from "react"

interface ChatMessage {
  id: number
  sender: "user" | "other"
  message?: string
  audioBlob?: Blob
  audioDuration?: number
  time: string
  isNew?: boolean
  type: "text" | "voice"
}

export function useAIChat() {
  const [isGenerating, setIsGenerating] = useState(false)

  const generateResponse = async (
    userMessage: string,
    profileName: string,
    conversationHistory: ChatMessage[] = [],
  ): Promise<string> => {
    setIsGenerating(true)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1500))

      // Generate contextual responses based on user message and profile
      const response = generateMockResponse(userMessage, profileName, conversationHistory)

      return response
    } catch (error) {
      console.error("AI response generation failed:", error)
      // Fallback responses
      const fallbackResponses = [
        "That's interesting! Tell me more about that.",
        "I totally get what you mean. This layover is actually pretty nice!",
        "Sounds great! Have you been to this airport before?",
        "Nice! I love meeting fellow travelers. Where are you headed?",
        "That's cool! This terminal has some great spots to check out.",
      ]
      return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    } finally {
      setIsGenerating(false)
    }
  }

  return { generateResponse, isGenerating }
}

function generateMockResponse(userMessage: string, profileName: string, conversationHistory: ChatMessage[]): string {
  const message = userMessage.toLowerCase()

  // Contextual responses based on keywords and conversation flow
  const responses = {
    greeting: [
      "Hey! Great to connect with you here! ✈️",
      "Hi there! How's your layover going so far?",
      "Hello! Nice to meet a fellow traveler!",
      "Hey! This airport is pretty nice, right?",
    ],

    travel: [
      "I love traveling too! Where are you headed after this?",
      "Travel is the best! I've been to so many amazing places.",
      "That sounds like an incredible trip! I'm jealous.",
      "I'm always looking for new travel destinations. Any recommendations?",
      "Flying can be exhausting but it's worth it for the adventures!",
    ],

    airport: [
      "This airport has some great amenities! Have you checked out the lounges?",
      "I know right? The food court here is actually pretty good.",
      "The WiFi here is surprisingly fast for an airport!",
      "I love people watching in airports. So many interesting stories.",
      "Have you been through this airport before? I'm still figuring it out.",
    ],

    food: [
      "I'm getting hungry too! Want to grab something together?",
      "The restaurants here are actually not bad for airport food.",
      "I saw a great coffee place near gate B12 if you're interested!",
      "Food always tastes better when you're traveling, don't you think?",
      "I'm always down for trying new food! What do you recommend?",
    ],

    drinks: [
      "Dope well then let's get some drinks! I know a good spot here.",
      "I could definitely go for a drink! This layover calls for it.",
      "There's a nice bar near the international gates if you're up for it!",
      "Drinks sound perfect! I need to unwind after that flight.",
      "I'm in! Nothing beats airport drinks with good company.",
    ],

    business: [
      "That's awesome! I'm in tech myself. Always interesting to meet other professionals.",
      "Business travel can be intense. How do you manage all the flying?",
      "I love networking with fellow business travelers. Great connections happen in airports!",
      "Work trips are the best when you can explore a bit too.",
      "The business world is so connected these days. Where's work taking you?",
    ],

    time: [
      "Time flies when you're having good conversation!",
      "I have a few hours too. Perfect timing to meet someone interesting!",
      "Layovers are so much better when you have someone to talk to.",
      "How long is your layover? Mine's pretty long so I'm glad we connected!",
      "Time always goes faster with good company!",
    ],

    positive: [
      "I'm really enjoying our conversation.",
      "I'm so glad we matched! This is exactly why I love this app.",
      "You seem really cool! It's great meeting like-minded travelers.",
      "This is turning out to be a great layover thanks to you!",
      "I love your energy! We should definitely stay in touch.",
    ],

    question: [
      "That's a great question! I'd love to hear your thoughts on it too.",
      "Hmm, let me think about that. What's your take?",
      "Interesting question! I have some thoughts but curious about yours first.",
      "Good point! I hadn't thought about it that way.",
      "That's something I've been wondering about too actually!",
    ],

    default: [
      "That's really interesting! Tell me more.",
      "I can relate to that completely.",
      "You have such a great perspective on things!",
      "I love how you think about that.",
      "That's exactly what I was thinking too!",
      "You're so right about that.",
      "I hadn't considered that angle before.",
      "That's a really good point!",
    ],
  }

  // Determine response category based on message content
  let category = "default"

  if (
    message.includes("hi") ||
    message.includes("hello") ||
    message.includes("hey") ||
    conversationHistory.length <= 2
  ) {
    category = "greeting"
  } else if (
    message.includes("travel") ||
    message.includes("trip") ||
    message.includes("vacation") ||
    message.includes("destination")
  ) {
    category = "travel"
  } else if (
    message.includes("airport") ||
    message.includes("terminal") ||
    message.includes("gate") ||
    message.includes("flight")
  ) {
    category = "airport"
  } else if (
    message.includes("food") ||
    message.includes("eat") ||
    message.includes("hungry") ||
    message.includes("restaurant")
  ) {
    category = "food"
  } else if (
    message.includes("drink") ||
    message.includes("bar") ||
    message.includes("coffee") ||
    message.includes("beer") ||
    message.includes("wine")
  ) {
    category = "drinks"
  } else if (
    message.includes("work") ||
    message.includes("business") ||
    message.includes("job") ||
    message.includes("career")
  ) {
    category = "business"
  } else if (
    message.includes("time") ||
    message.includes("hour") ||
    message.includes("layover") ||
    message.includes("wait")
  ) {
    category = "time"
  } else if (
    message.includes("great") ||
    message.includes("awesome") ||
    message.includes("love") ||
    message.includes("amazing")
  ) {
    category = "positive"
  } else if (message.includes("?")) {
    category = "question"
  }

  // Get random response from selected category
  const categoryResponses = responses[category as keyof typeof responses]
  const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)]

  return randomResponse
}
