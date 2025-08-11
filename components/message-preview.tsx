"use client"

interface MessagePreviewProps {
  name: string
  avatar: string
  message: string
  time: string
  isMatch?: boolean
  onClick: () => void
}

export default function MessagePreview({ name, avatar, message, time, isMatch, onClick }: MessagePreviewProps) {
  return (
    <div
      className="bg-card border-card rounded-xl shadow-sm p-3 flex items-center cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.01]"
      onClick={onClick}
    >
      <div className="relative flex-shrink-0">
        <img
          src={avatar || "/placeholder.svg?height=48&width=48"}
          alt={name}
          className="h-12 w-12 rounded-full mr-3 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = "/placeholder.svg?height=48&width=48&text=" + encodeURIComponent(name.charAt(0))
          }}
        />
        {isMatch && (
          <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-xs">🤝</span>
          </div>
        )}
        <div className="absolute bottom-0 right-2 h-3 w-3 bg-green-400 rounded-full border-2 border-white"></div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <h3 className="font-medium text-sm truncate text-contrast">{name}</h3>
          <p className="text-xs text-muted flex-shrink-0 ml-2">{time}</p>
        </div>
        <p className="text-sm text-muted truncate">{message}</p>
      </div>
    </div>
  )
}
