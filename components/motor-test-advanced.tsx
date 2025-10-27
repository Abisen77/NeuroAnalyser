"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface MotorTestAdvancedProps {
  title: string
  testType: "finger_tapping" | "hand_grip" | "rapid_alternation"
  duration: number
  onComplete: (result: { tapCount?: number; gripStrength?: number; alternations?: number }) => void
}

export function MotorTestAdvanced({ title, testType, duration, onComplete }: MotorTestAdvancedProps) {
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(duration)
  const [count, setCount] = useState(0)
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false)
          setCompleted(true)
          return duration
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, duration])

  const handleStart = () => {
    setTimeLeft(duration)
    setCount(0)
    setCompleted(false)
    setIsActive(true)
  }

  const handleTap = () => {
    if (isActive) {
      setCount(count + 1)
    }
  }

  const handleSubmit = () => {
    const result = {
      tapCount: testType === "finger_tapping" ? count : undefined,
      alternations: testType === "rapid_alternation" ? count : undefined,
      gripStrength: testType === "hand_grip" ? count : undefined,
    }
    onComplete(result)
  }

  const getInstructions = () => {
    switch (testType) {
      case "finger_tapping":
        return "Tap the button as quickly as possible with your index finger"
      case "hand_grip":
        return "Squeeze the button to measure grip strength"
      case "rapid_alternation":
        return "Rapidly alternate between pronation and supination (palm up/down)"
      default:
        return ""
    }
  }

  return (
    <Card className="p-6 bg-slate-800 border-slate-700">
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-300 text-sm mb-4">{getInstructions()}</p>

      <div className="bg-slate-700 p-6 rounded-lg mb-4 text-center">
        <p className="text-slate-400 text-sm mb-2">
          {isActive ? "Time Remaining" : completed ? "Test Complete" : "Ready"}
        </p>
        <p className="text-4xl font-bold text-blue-400 mb-2">{isActive ? timeLeft : count}</p>
        <p className="text-slate-400 text-sm">{isActive ? "seconds" : "taps/alternations"}</p>
      </div>

      <div className="flex gap-3">
        {!isActive && !completed && (
          <Button onClick={handleStart} className="flex-1 bg-green-600 hover:bg-green-700 py-6 text-lg">
            Start Test
          </Button>
        )}

        {isActive && (
          <Button onClick={handleTap} className="flex-1 bg-blue-600 hover:bg-blue-700 py-8 text-2xl font-bold">
            TAP
          </Button>
        )}

        {completed && (
          <>
            <Button onClick={handleStart} variant="outline" className="flex-1 bg-transparent">
              Retry
            </Button>
            <Button onClick={handleSubmit} className="flex-1 bg-blue-600 hover:bg-blue-700">
              Submit Result
            </Button>
          </>
        )}
      </div>
    </Card>
  )
}
