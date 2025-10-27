import { NextResponse, type NextRequest } from "next/server"
import { calculateDetailedScore } from "@/lib/scoring-utils"

interface ScoringRequest {
  moduleId: string
  answers: Record<string, any>
}

const questionBanks: Record<string, any> = {
  stroke: {
    title: "Stroke Rapid Screen",
    maxScore: 100,
    questions: [
      {
        id: "q1",
        type: "boolean",
        category: "motor",
        text: "Sudden numbness or weakness on one side of face/arm/leg?",
        weight: 30,
        urgentFlagIf: ["yes"],
      },
      {
        id: "q2",
        type: "boolean",
        category: "speech",
        text: "Sudden confusion, trouble speaking or understanding?",
        weight: 25,
        urgentFlagIf: ["yes"],
      },
      {
        id: "q3",
        type: "boolean",
        category: "vision",
        text: "Sudden trouble seeing in one or both eyes?",
        weight: 15,
        urgentFlagIf: ["yes"],
      },
      {
        id: "q4",
        type: "numeric",
        category: "timing",
        text: "Time since symptom onset (hours)",
        weight: 0,
        min: 0,
        max: 24,
      },
      {
        id: "q5",
        type: "likert",
        category: "symptoms",
        text: "Severity of headache (0 none - 5 worst)",
        weight: 10,
      },
      {
        id: "q6",
        type: "motor_test",
        category: "motor",
        text: "Tap the spacebar as quickly as possible for 10 seconds (left hand)",
        weight: 5,
      },
      {
        id: "q7",
        type: "motor_test",
        category: "motor",
        text: "Tap the spacebar as quickly as possible for 10 seconds (right hand)",
        weight: 5,
      },
      {
        id: "q8",
        type: "text",
        category: "motor",
        text: "Any facial droop observed?",
        weight: { none: 0, mild: 10, marked: 30 },
        urgentFlagIf: ["marked"],
      },
    ],
  },
  parkinsons: {
    title: "Parkinson's Disease Screening",
    maxScore: 100,
    questions: [
      {
        id: "q1",
        type: "boolean",
        category: "tremor",
        text: "Tremor at rest (shaking when not moving)?",
        weight: 25,
        urgentFlagIf: ["yes"],
      },
      {
        id: "q2",
        type: "boolean",
        category: "rigidity",
        text: "Stiffness or rigidity in limbs?",
        weight: 20,
        urgentFlagIf: ["yes"],
      },
      {
        id: "q3",
        type: "boolean",
        category: "bradykinesia",
        text: "Slowness of movement (bradykinesia)?",
        weight: 20,
      },
      {
        id: "q4",
        type: "likert",
        category: "balance",
        text: "Balance problems (0 none - 5 severe)",
        weight: 15,
      },
      {
        id: "q5",
        type: "motor_test",
        category: "motor",
        text: "Finger tapping speed test",
        weight: 10,
      },
      {
        id: "q6",
        type: "boolean",
        category: "motor",
        text: "Difficulty with fine motor tasks?",
        weight: 10,
      },
    ],
  },
  dementia: {
    title: "Dementia Screening",
    maxScore: 100,
    questions: [
      {
        id: "q1",
        type: "boolean",
        category: "memory",
        text: "Memory loss affecting daily activities?",
        weight: 30,
      },
      {
        id: "q2",
        type: "boolean",
        category: "cognition",
        text: "Difficulty with familiar tasks?",
        weight: 20,
      },
      {
        id: "q3",
        type: "boolean",
        category: "orientation",
        text: "Confusion about time or place?",
        weight: 20,
      },
      {
        id: "q4",
        type: "canvas",
        category: "visuospatial",
        text: "Clock drawing test",
        weight: 15,
      },
      {
        id: "q5",
        type: "likert",
        category: "mood",
        text: "Mood changes (0 none - 5 severe)",
        weight: 10,
      },
      {
        id: "q6",
        type: "boolean",
        category: "language",
        text: "Difficulty with language or communication?",
        weight: 5,
      },
    ],
  },
}

export async function POST(request: NextRequest) {
  try {
    const body: ScoringRequest = await request.json()
    const module = questionBanks[body.moduleId]

    if (!module) {
      return NextResponse.json({ error: `Unknown module: ${body.moduleId}` }, { status: 400 })
    }

    const result = calculateDetailedScore(body.moduleId, module.questions, body.answers, module)

    return NextResponse.json(result)
  } catch (error) {
    console.error("Scoring error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Scoring failed" }, { status: 400 })
  }
}
