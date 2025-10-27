"use client"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface StepperProps {
  steps: string[]
  currentStep: number
  onNext: () => void
  onPrev: () => void
  isComplete: boolean
  isAnswered: boolean
}

export function ScreeningStepper({ steps, currentStep, onNext, onPrev, isComplete, isAnswered }: StepperProps) {
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="w-full space-y-4">
      {/* Progress bar */}
      <div className="w-full bg-slate-700 rounded-full h-2">
        <div
          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step indicators */}
      <div className="flex justify-between items-center">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                index <= currentStep ? "bg-blue-500 text-white" : "bg-slate-700 text-slate-400"
              }`}
            >
              {index + 1}
            </div>
            <span className="text-xs text-slate-400 mt-2 text-center">{step}</span>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between pt-4 gap-3">
        <Button onClick={onPrev} disabled={currentStep === 0} variant="outline" className="gap-2 bg-transparent">
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>

        <Button
          onClick={onNext}
          disabled={!isAnswered || isComplete}
          className="gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isComplete ? "Submitting..." : currentStep === steps.length - 1 ? "Complete" : "Next"}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {!isAnswered && <p className="text-sm text-yellow-400 text-center">Please answer the question to continue</p>}
    </div>
  )
}
