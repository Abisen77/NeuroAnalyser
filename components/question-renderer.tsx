"use client"

import { useState, useEffect } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CanvasDrawingTest } from "@/components/canvas-drawing-test"
import { VoiceRecordingTest } from "@/components/voice-recording-test"
import { VideoRecordingTest } from "@/components/video-recording-test"
import type { Question } from "@/lib/types"

interface QuestionRendererProps {
  question: Question
  answer: any
  onChange: (value: any) => void
}

export function QuestionRenderer({ question, answer, onChange }: QuestionRendererProps) {
  const [timerActive, setTimerActive] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [timeLeft, setTimeLeft] = useState(10)

  useEffect(() => {
    if (!timerActive) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimerActive(false)
          onChange(tapCount)
          return 10
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [timerActive, tapCount, onChange])

  const handleMotorTest = () => {
    if (!timerActive) {
      setTimerActive(true)
      setTapCount(0)
      setTimeLeft(10)
    }
  }

  switch (question.type) {
    case "boolean":
      return (
        <Card className="p-6 bg-slate-800 border-slate-700">
          <p className="text-lg font-medium text-white mb-4">{question.text}</p>
          <div className="flex gap-3">
            <Button
              onClick={() => onChange("yes")}
              variant={answer === "yes" ? "default" : "outline"}
              className={answer === "yes" ? "bg-blue-600 hover:bg-blue-700" : ""}
            >
              Yes
            </Button>
            <Button
              onClick={() => onChange("no")}
              variant={answer === "no" ? "default" : "outline"}
              className={answer === "no" ? "bg-blue-600 hover:bg-blue-700" : ""}
            >
              No
            </Button>
          </div>
        </Card>
      )

    case "likert":
      return (
        <Card className="p-6 bg-slate-800 border-slate-700">
          <p className="text-lg font-medium text-white mb-6">{question.text}</p>
          <div className="space-y-4">
            <Slider
              value={[answer || 0]}
              onValueChange={(value) => onChange(value[0])}
              min={0}
              max={5}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-slate-400">
              <span>0 (None)</span>
              <span className="text-blue-400 font-semibold">{answer || 0}</span>
              <span>5 (Worst)</span>
            </div>
          </div>
        </Card>
      )

    case "numeric":
      return (
        <Card className="p-6 bg-slate-800 border-slate-700">
          <p className="text-lg font-medium text-white mb-4">{question.text}</p>
          <input
            type="number"
            value={answer || ""}
            onChange={(e) => onChange(Number.parseFloat(e.target.value) || "")}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500"
            placeholder="Enter value"
            min={question.min}
            max={question.max}
          />
        </Card>
      )

    case "motor_test":
      return (
        <Card className="p-6 bg-slate-800 border-slate-700">
          <p className="text-lg font-medium text-white mb-4">{question.text}</p>
          <div className="space-y-4">
            <div className="bg-slate-700 p-4 rounded-lg text-center">
              <p className="text-slate-300 text-sm mb-2">
                {timerActive ? `Time remaining: ${timeLeft}s` : `Tap count: ${answer || 0}`}
              </p>
              <p className="text-3xl font-bold text-blue-400">{timerActive ? tapCount : answer || 0}</p>
            </div>
            <Button
              onClick={() => {
                if (timerActive) {
                  setTapCount(tapCount + 1)
                } else {
                  handleMotorTest()
                }
              }}
              className={`w-full py-6 text-lg font-semibold ${
                timerActive ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {timerActive ? "TAP HERE" : "Start Test"}
            </Button>
            {timerActive && <p className="text-sm text-slate-400 text-center">Test in progress...</p>}
          </div>
        </Card>
      )

    case "text":
      return (
        <Card className="p-6 bg-slate-800 border-slate-700">
          <p className="text-lg font-medium text-white mb-4">{question.text}</p>
          <div className="flex gap-2 flex-wrap">
            {["none", "mild", "marked"].map((option) => (
              <Button
                key={option}
                onClick={() => onChange(option)}
                variant={answer === option ? "default" : "outline"}
                className={answer === option ? "bg-blue-600 hover:bg-blue-700" : ""}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Button>
            ))}
          </div>
        </Card>
      )

    case "canvas":
      return (
        <CanvasDrawingTest
          title={question.text}
          instructions="Draw a clock showing 10:10. Include all numbers and hands."
          onComplete={(imageData) => onChange(imageData)}
        />
      )

    case "voice":
      return (
        <VoiceRecordingTest
          title={question.text}
          instructions="Record yourself speaking clearly. Say the days of the week backwards."
          onComplete={(audioData) => onChange(audioData)}
        />
      )

    case "video":
      return (
        <VideoRecordingTest
          title={question.text}
          instructions="Record a video of yourself performing the requested task."
          onComplete={(videoData) => onChange(videoData)}
        />
      )

    default:
      return <div className="text-slate-400">Unsupported question type: {question.type}</div>
  }
}
