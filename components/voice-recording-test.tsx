"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, Square } from "lucide-react"

interface VoiceRecordingTestProps {
  title: string
  instructions: string
  onComplete: (audioData: Blob) => void
}

export function VoiceRecordingTest({ title, instructions, onComplete }: VoiceRecordingTestProps) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null)
  const [duration, setDuration] = useState(0)

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)

      audioChunksRef.current = []
      let recordingDuration = 0

      const durationInterval = setInterval(() => {
        recordingDuration += 1
        setDuration(recordingDuration)
      }, 1000)

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = () => {
        clearInterval(durationInterval)
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" })
        const audioUrl = URL.createObjectURL(audioBlob)
        setRecordedAudio(audioUrl)
      }

      mediaRecorder.start()
      mediaRecorderRef.current = mediaRecorder
      setIsRecording(true)
    } catch (error) {
      console.error("Error accessing microphone:", error)
      alert("Unable to access microphone. Please check permissions.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
      setIsRecording(false)
    }
  }

  const submitRecording = () => {
    if (audioChunksRef.current.length > 0) {
      const audioBlob = new Blob(audioChunksRef.current, { type: "audio/wav" })
      onComplete(audioBlob)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <Card className="p-6 bg-slate-800 border-slate-700">
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-300 text-sm mb-4">{instructions}</p>

      <div className="bg-slate-700 p-6 rounded-lg mb-4 text-center">
        <p className="text-slate-400 text-sm mb-2">Recording Duration</p>
        <p className="text-3xl font-bold text-blue-400">{formatTime(duration)}</p>
      </div>

      {recordedAudio && (
        <div className="mb-4">
          <p className="text-slate-300 text-sm mb-2">Playback</p>
          <audio src={recordedAudio} controls className="w-full" />
        </div>
      )}

      <div className="flex gap-3">
        {!isRecording ? (
          <Button onClick={startRecording} className="flex-1 gap-2 bg-red-600 hover:bg-red-700">
            <Mic className="w-4 h-4" />
            Start Recording
          </Button>
        ) : (
          <Button onClick={stopRecording} className="flex-1 gap-2 bg-red-600 hover:bg-red-700">
            <Square className="w-4 h-4" />
            Stop Recording
          </Button>
        )}

        {recordedAudio && (
          <Button onClick={submitRecording} className="flex-1 bg-blue-600 hover:bg-blue-700">
            Submit Recording
          </Button>
        )}
      </div>
    </Card>
  )
}
