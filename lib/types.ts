export interface DetailedScoringResult extends ScoringResult {
  categoryScores: Record<string, number>
  detailedFlags: Array<{
    severity: "low" | "medium" | "high" | "critical"
    message: string
    questionId: string
  }>
  clinicalNotes: string[]
}

export interface Question {
  id: string
  type: "boolean" | "likert" | "numeric" | "text" | "motor_test" | "canvas" | "voice" | "video"
  category?: string
  text: string
  weight: number | Record<string, number>
  urgentFlagIf?: string[]
  options?: string[]
  min?: number
  max?: number
}

export interface ScreeningModule {
  id: string
  title: string
  maxScore: number
  questions: Question[]
}

export interface ScreeningSession {
  id: string
  userId: string
  moduleId: string
  answers: Record<string, any>
  score: number
  riskLevel: "low" | "medium" | "high"
  urgentFlags: string[]
  recommendations: string[]
  createdAt: Date
  completedAt?: Date
}

export interface ScoringResult {
  score: number
  maxScore: number
  percentage: number
  riskLevel: "low" | "medium" | "high"
  urgentFlags: string[]
  recommendations: string[]
}
