"use client"

import { useState, useRef } from "react"
import { Mic, MicOff, Play, Pause, Send } from "lucide-react"
import { useHaptic } from "@/hooks/use-haptic"

interface VoiceRecorderProps {
  onSend: (audioBlob: Blob, duration: number) => void
  onCancel: () => void
}

export default function VoiceRecorder({ onSend, onCancel }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [duration, setDuration] = useState(0)
  const [recordingTime, setRecordingTime] = useState(0)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const { triggerHaptic } = useHaptic()

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      const chunks: BlobPart[] = []

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data)
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" })
        setAudioBlob(blob)
        setDuration(recordingTime)
        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorderRef.current = mediaRecorder
      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)
      triggerHaptic("light")

      // Start timer
      intervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1)
      }, 1000)
    } catch (error) {
      console.error("Error accessing microphone:", error)
      triggerHaptic("error")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      triggerHaptic("success")

      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }

  const playAudio = () => {
    if (audioBlob && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
        triggerHaptic("light")
      }
    }
  }

  const sendAudio = () => {
    if (audioBlob) {
      onSend(audioBlob, duration)
      triggerHaptic("success")
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl border border-gray-200 dark:border-gray-700 animate-slide-up">
      {audioBlob && <audio ref={audioRef} src={URL.createObjectURL(audioBlob)} onEnded={() => setIsPlaying(false)} />}

      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900 dark:text-white">Voice Message</h3>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          ×
        </button>
      </div>

      {/* Recording/Playback Controls */}
      <div className="flex items-center justify-center space-x-4 mb-4">
        {!audioBlob ? (
          <>
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`p-4 rounded-full transition-all duration-300 ${
                isRecording ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-blue-500 hover:bg-blue-600"
              } text-white shadow-lg hover:scale-105 active:scale-95`}
            >
              {isRecording ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </button>
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {isRecording ? "Recording..." : "Tap to record"}
              </p>
              {isRecording && <p className="text-lg font-mono text-red-500">{formatTime(recordingTime)}</p>}
            </div>
          </>
        ) : (
          <>
            <button
              onClick={playAudio}
              className="p-3 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">Voice message ready</p>
              <p className="text-lg font-mono text-green-500">{formatTime(duration)}</p>
            </div>
            <button
              onClick={sendAudio}
              className="p-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Send className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Waveform visualization (simplified) */}
      {isRecording && (
        <div className="flex items-center justify-center space-x-1 mb-4">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="bg-red-500 rounded-full animate-pulse"
              style={{
                width: "3px",
                height: `${Math.random() * 20 + 10}px`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}

      {audioBlob && (
        <div className="flex space-x-2">
          <button
            onClick={() => {
              setAudioBlob(null)
              setDuration(0)
              triggerHaptic("light")
            }}
            className="flex-1 py-2 px-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Re-record
          </button>
          <button
            onClick={sendAudio}
            className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Send
          </button>
        </div>
      )}
    </div>
  )
}
