"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Video, Square } from "lucide-react"

interface VideoRecordingTestProps {
  title: string
  instructions: string
  onComplete: (videoData: Blob) => void
}

export function VideoRecordingTest({ title, instructions, onComplete }: VideoRecordingTestProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const videoChunksRef = useRef<Blob[]>([])
  const [isRecording, setIsRecording] = useState(false)
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null)
  const [duration, setDuration] = useState(0)

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }

      const mediaRecorder = new MediaRecorder(stream)
      videoChunksRef.current = []
      let recordingDuration = 0

      const durationInterval = setInterval(() => {
        recordingDuration += 1
        setDuration(recordingDuration)
      }, 1000)

      mediaRecorder.ondataavailable = (event) => {
        videoChunksRef.current.push(event.data)
      }

      mediaRecorder.onstop = () => {
        clearInterval(durationInterval)
        const videoBlob = new Blob(videoChunksRef.current, { type: "video/webm" })
        const videoUrl = URL.createObjectURL(videoBlob)
        setRecordedVideo(videoUrl)

        stream.getTracks().forEach((track) => track.stop())
      }

      mediaRecorder.start()
      mediaRecorderRef.current = mediaRecorder
      setIsRecording(true)
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert("Unable to access camera. Please check permissions.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const submitRecording = () => {
    if (videoChunksRef.current.length > 0) {
      const videoBlob = new Blob(videoChunksRef.current, { type: "video/webm" })
      onComplete(videoBlob)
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

      {isRecording && (
        <div className="mb-4 bg-slate-700 p-4 rounded-lg">
          <video ref={videoRef} autoPlay muted className="w-full rounded" />
        </div>
      )}

      {recordedVideo && (
        <div className="mb-4">
          <p className="text-slate-300 text-sm mb-2">Playback</p>
          <video src={recordedVideo} controls className="w-full rounded" />
        </div>
      )}

      <div className="bg-slate-700 p-4 rounded-lg mb-4 text-center">
        <p className="text-slate-400 text-sm mb-2">Recording Duration</p>
        <p className="text-2xl font-bold text-blue-400">{formatTime(duration)}</p>
      </div>

      <div className="flex gap-3">
        {!isRecording ? (
          <Button onClick={startRecording} className="flex-1 gap-2 bg-red-600 hover:bg-red-700">
            <Video className="w-4 h-4" />
            Start Recording
          </Button>
        ) : (
          <Button onClick={stopRecording} className="flex-1 gap-2 bg-red-600 hover:bg-red-700">
            <Square className="w-4 h-4" />
            Stop Recording
          </Button>
        )}

        {recordedVideo && (
          <Button onClick={submitRecording} className="flex-1 bg-blue-600 hover:bg-blue-700">
            Submit Recording
          </Button>
        )}
      </div>
    </Card>
  )
}
