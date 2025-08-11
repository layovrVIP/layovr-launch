export interface ChatMessage {
  id: number
  sender: "user" | "other"
  message?: string
  audioBlob?: Blob
  audioDuration?: number
  time: string
  isNew?: boolean
  type: "text" | "voice"
}

export interface ChatConversation {
  profileId: string
  profileName: string
  profileImage: string
  messages: ChatMessage[]
  lastMessage: string
  lastMessageTime: string
  unread: boolean
}

// Initialize chat conversations for matched profiles
export function initializeChatConversation(profile: any): ChatConversation {
  const initialMessages: ChatMessage[] = [
    {
      id: 1,
      sender: "other",
      message: `Hey! Great to connect with you at ${profile.terminal}! ✈️`,
      time: new Date().toLocaleString(),
      type: "text",
    },
  ]

  return {
    profileId: profile.id,
    profileName: profile.name,
    profileImage: profile.image,
    messages: initialMessages,
    lastMessage: initialMessages[0].message || "",
    lastMessageTime: "Just now",
    unread: true,
  }
}

// Get conversation by profile ID
export function getChatConversation(profileId: string): ChatConversation | null {
  const conversations = localStorage.getItem("layovr_conversations")
  if (!conversations) return null

  const parsed: ChatConversation[] = JSON.parse(conversations)
  return parsed.find((conv) => conv.profileId === profileId) || null
}

// Save conversation
export function saveChatConversation(conversation: ChatConversation) {
  const conversations = localStorage.getItem("layovr_conversations")
  const parsed: ChatConversation[] = conversations ? JSON.parse(conversations) : []

  const existingIndex = parsed.findIndex((conv) => conv.profileId === conversation.profileId)
  if (existingIndex >= 0) {
    parsed[existingIndex] = conversation
  } else {
    parsed.push(conversation)
  }

  localStorage.setItem("layovr_conversations", JSON.stringify(parsed))
}

// Get all conversations
export function getAllConversations(): ChatConversation[] {
  const conversations = localStorage.getItem("layovr_conversations")
  return conversations ? JSON.parse(conversations) : []
}

// Add message to conversation
export function addMessageToConversation(profileId: string, message: ChatMessage): ChatConversation | null {
  const conversation = getChatConversation(profileId)
  if (!conversation) return null

  conversation.messages.push(message)
  conversation.lastMessage = message.message || "Voice message"
  conversation.lastMessageTime = message.time
  conversation.unread = message.sender === "other"

  saveChatConversation(conversation)
  return conversation
}

// Mark conversation as read
export function markConversationAsRead(profileId: string) {
  const conversation = getChatConversation(profileId)
  if (!conversation) return

  conversation.unread = false
  saveChatConversation(conversation)
}
