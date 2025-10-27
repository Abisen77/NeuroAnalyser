"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScreeningStepper } from "@/components/screening-stepper"
import { QuestionRenderer } from "@/components/question-renderer"
import { ResultsDisplay } from "@/components/results-display"
import { ResultsActions } from "@/components/results-actions"
import { ArrowLeft, Loader2 } from "lucide-react"

const questionBanks: Record<string, any> = {
  stroke: {
    title: "Stroke Rapid Screen",
    questions: [
      { id: "q1", type: "boolean", text: "Sudden numbness or weakness on one side of face/arm/leg?", weight: 30 },
      { id: "q2", type: "boolean", text: "Sudden confusion, trouble speaking or understanding?", weight: 25 },
      { id: "q3", type: "boolean", text: "Sudden trouble seeing in one or both eyes?", weight: 15 },
      { id: "q4", type: "numeric", text: "Time since symptom onset (hours)", weight: 0 },
      { id: "q5", type: "likert", text: "Severity of headache (0 none - 5 worst)", weight: 10 },
      {
        id: "q6",
        type: "motor_test",
        text: "Tap the spacebar as quickly as possible for 10 seconds (left hand)",
        weight: 5,
      },
      {
        id: "q7",
        type: "motor_test",
        text: "Tap the spacebar as quickly as possible for 10 seconds (right hand)",
        weight: 5,
      },
      { id: "q8", type: "text", text: "Any facial droop observed?", weight: { none: 0, mild: 10, marked: 30 } },
    ],
  },
  parkinsons: {
    title: "Parkinson's Disease Screening",
    questions: [
      { id: "q1", type: "boolean", text: "Tremor at rest (shaking when not moving)?", weight: 25 },
      { id: "q2", type: "boolean", text: "Stiffness or rigidity in limbs?", weight: 20 },
      { id: "q3", type: "boolean", text: "Slowness of movement (bradykinesia)?", weight: 20 },
      { id: "q4", type: "likert", text: "Balance problems (0 none - 5 severe)", weight: 15 },
      { id: "q5", type: "motor_test", text: "Finger tapping speed test", weight: 10 },
      { id: "q6", type: "boolean", text: "Difficulty with fine motor tasks?", weight: 10 },
    ],
  },
  dementia: {
    title: "Dementia Screening",
    questions: [
      { id: "q1", type: "boolean", text: "Memory loss affecting daily activities?", weight: 30 },
      { id: "q2", type: "boolean", text: "Difficulty with familiar tasks?", weight: 20 },
      { id: "q3", type: "boolean", text: "Confusion about time or place?", weight: 20 },
      { id: "q4", type: "likert", text: "Mood changes (0 none - 5 severe)", weight: 15 },
      { id: "q5", type: "boolean", text: "Difficulty with language or communication?", weight: 10 },
      { id: "q6", type: "likert", text: "Difficulty concentrating (0 none - 5 severe)", weight: 5 },
    ],
  },
}

export default function ScreeningModulePage() {
  const params = useParams()
  const router = useRouter()
  const moduleId = params.moduleId as string

  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const module = questionBanks[moduleId]
  if (!module) {
    return <div className="text-white">Module not found</div>
  }

  const questions = module.questions
  const currentQuestion = questions[currentStep]

  const isCurrentQuestionAnswered = answers[currentQuestion.id] !== undefined && answers[currentQuestion.id] !== ""

  const handleNext = async () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Submit answers and get scoring
      setLoading(true)
      try {
        const response = await fetch("/api/scoring", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ moduleId, answers }),
        })
        const data = await response.json()
        setResult(data)
      } catch (error) {
        console.error("Scoring error:", error)
      }
      setLoading(false)
    }
  }

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  if (result) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-8 flex items-center gap-4">
            <Button
              onClick={() => router.push("/screening")}
              variant="ghost"
              className="text-slate-300 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-3xl font-bold text-white">{module.title}</h1>
          </div>

          {/* Results Display */}
          <ResultsDisplay result={result} moduleTitle={module.title} />

          {/* Actions */}
          <div className="mt-8">
            <ResultsActions result={result} moduleId={moduleId} />
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header with back button */}
        <div className="mb-8 flex items-center gap-4">
          <Button onClick={() => router.push("/screening")} variant="ghost" className="text-slate-300 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white">{module.title}</h1>
            <p className="text-slate-400">
              Question {currentStep + 1} of {questions.length}
            </p>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <QuestionRenderer
            question={currentQuestion}
            answer={answers[currentQuestion.id]}
            onChange={(value) => setAnswers({ ...answers, [currentQuestion.id]: value })}
          />
        </div>

        {/* Stepper */}
        <ScreeningStepper
          steps={questions.map((q, i) => `Q${i + 1}`)}
          currentStep={currentStep}
          onNext={handleNext}
          onPrev={handlePrev}
          isComplete={loading}
          isAnswered={isCurrentQuestionAnswered}
        />

        {loading && (
          <div className="mt-8 flex justify-center">
            <Card className="p-6 bg-slate-800 border-slate-700 flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
              <p className="text-slate-300">Analyzing your responses...</p>
            </Card>
          </div>
        )}
      </div>
    </main>
  )
}
