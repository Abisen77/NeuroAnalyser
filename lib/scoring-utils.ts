import type { Question, ScoringResult } from "@/lib/types"

export interface DetailedScoringResult extends ScoringResult {
  categoryScores: Record<string, number>
  detailedFlags: Array<{
    severity: "low" | "medium" | "high" | "critical"
    message: string
    questionId: string
  }>
  clinicalNotes: string[]
}

export function calculateDetailedScore(
  moduleId: string,
  questions: Question[],
  answers: Record<string, any>,
  questionBankConfig: any,
): DetailedScoringResult {
  let totalScore = 0
  const categoryScores: Record<string, number> = {}
  const detailedFlags: DetailedScoringResult["detailedFlags"] = []
  const clinicalNotes: string[] = []

  // Initialize category scores
  for (const question of questions) {
    const category = question.category || "general"
    if (!categoryScores[category]) {
      categoryScores[category] = 0
    }
  }

  // Process each question
  for (const question of questions) {
    const answer = answers[question.id]
    if (answer === undefined || answer === "") continue

    const category = question.category || "general"
    let questionScore = 0

    // Score based on question type
    switch (question.type) {
      case "boolean":
        if (answer === "yes" || answer === true) {
          questionScore = typeof question.weight === "number" ? question.weight : 0
          if (question.urgentFlagIf?.includes("yes")) {
            detailedFlags.push({
              severity: "high",
              message: `Positive finding: ${question.text}`,
              questionId: question.id,
            })
          }
        }
        break

      case "likert":
      case "numeric":
        const numValue = typeof answer === "number" ? answer : Number.parseInt(answer) || 0
        if (question.type === "likert") {
          questionScore = (numValue / 5) * (typeof question.weight === "number" ? question.weight : 0)
          if (numValue >= 4) {
            detailedFlags.push({
              severity: numValue === 5 ? "critical" : "high",
              message: `Elevated score on ${question.text}: ${numValue}/5`,
              questionId: question.id,
            })
          }
        } else {
          questionScore = typeof question.weight === "number" ? question.weight : 0
        }
        break

      case "text":
        if (typeof question.weight === "object") {
          questionScore = question.weight[answer] || 0
          if (question.urgentFlagIf?.includes(answer)) {
            detailedFlags.push({
              severity: answer === "marked" ? "critical" : "high",
              message: `${question.text}: ${answer}`,
              questionId: question.id,
            })
          }
        }
        break

      case "motor_test":
        const tapCount = typeof answer === "number" ? answer : Number.parseInt(answer) || 0
        const weight = typeof question.weight === "number" ? question.weight : 0
        if (tapCount < 40) {
          questionScore = weight
          detailedFlags.push({
            severity: tapCount < 20 ? "critical" : "high",
            message: `Low motor performance: ${tapCount} taps in 10 seconds`,
            questionId: question.id,
          })
        } else if (tapCount < 60) {
          questionScore = weight * 0.5
        }
        break

      case "canvas":
        // Clock drawing test scoring (0-10 scale)
        const clockScore = scoreClockDrawing(answer)
        questionScore = (clockScore / 10) * (typeof question.weight === "number" ? question.weight : 0)
        if (clockScore < 5) {
          detailedFlags.push({
            severity: "high",
            message: `Impaired clock drawing: ${clockScore}/10`,
            questionId: question.id,
          })
        }
        break

      case "voice":
        // Voice recording analysis (simplified)
        const voiceQuality = analyzeVoiceRecording(answer)
        questionScore = voiceQuality * (typeof question.weight === "number" ? question.weight : 0)
        if (voiceQuality < 0.5) {
          detailedFlags.push({
            severity: "medium",
            message: "Speech clarity concerns detected",
            questionId: question.id,
          })
        }
        break

      case "video":
        // Video analysis (simplified)
        const videoQuality = analyzeVideoRecording(answer)
        questionScore = videoQuality * (typeof question.weight === "number" ? question.weight : 0)
        break
    }

    totalScore += questionScore
    categoryScores[category] += questionScore
  }

  // Calculate percentage and risk level
  const maxScore = questionBankConfig.maxScore || 100
  const percentage = (totalScore / maxScore) * 100

  // Determine risk level based on percentage and flags
  let riskLevel: "low" | "medium" | "high" = "low"
  const criticalFlags = detailedFlags.filter((f) => f.severity === "critical")
  const highFlags = detailedFlags.filter((f) => f.severity === "high")

  if (criticalFlags.length > 0) {
    riskLevel = "high"
  } else if (percentage >= 65 || highFlags.length >= 3) {
    riskLevel = "high"
  } else if (percentage >= 30 || highFlags.length >= 1) {
    riskLevel = "medium"
  }

  // Generate clinical notes
  if (moduleId === "stroke") {
    clinicalNotes.push(...generateStrokeClinicalNotes(categoryScores, detailedFlags))
  } else if (moduleId === "parkinsons") {
    clinicalNotes.push(...generateParkinsonsClinicalNotes(categoryScores, detailedFlags))
  } else if (moduleId === "dementia") {
    clinicalNotes.push(...generateDementiaClinicalNotes(categoryScores, detailedFlags))
  }

  const recommendations = generateRecommendations(moduleId, riskLevel, detailedFlags, clinicalNotes)

  return {
    score: Math.round(totalScore),
    maxScore,
    percentage: Math.round(percentage),
    riskLevel,
    urgentFlags: detailedFlags.filter((f) => f.severity === "critical").map((f) => f.message),
    recommendations,
    categoryScores,
    detailedFlags,
    clinicalNotes,
  }
}

function scoreClockDrawing(imageData: string): number {
  // Simplified clock drawing scoring
  // In production, this would use image analysis
  // For now, return a default score
  return 7
}

function analyzeVoiceRecording(audioData: Blob): number {
  // Simplified voice analysis
  // In production, this would use speech analysis APIs
  return 0.8
}

function analyzeVideoRecording(videoData: Blob): number {
  // Simplified video analysis
  // In production, this would use video analysis APIs
  return 0.75
}

function generateStrokeClinicalNotes(categoryScores: Record<string, number>, flags: any[]): string[] {
  const notes: string[] = []

  if (flags.some((f) => f.message.includes("numbness") || f.message.includes("weakness"))) {
    notes.push("Motor deficits detected - assess for facial droop, arm drift, speech abnormalities")
  }

  if (flags.some((f) => f.message.includes("vision"))) {
    notes.push("Visual field defects noted - consider posterior circulation involvement")
  }

  if (flags.some((f) => f.message.includes("speech"))) {
    notes.push("Speech abnormalities detected - assess for aphasia or dysarthria")
  }

  return notes
}

function generateParkinsonsClinicalNotes(categoryScores: Record<string, number>, flags: any[]): string[] {
  const notes: string[] = []

  if (flags.some((f) => f.message.includes("tremor"))) {
    notes.push("Resting tremor present - classic Parkinsonian feature")
  }

  if (flags.some((f) => f.message.includes("rigidity"))) {
    notes.push("Muscle rigidity detected - assess for cogwheel or lead pipe rigidity")
  }

  if (flags.some((f) => f.message.includes("motor performance"))) {
    notes.push("Bradykinesia evident - reduced speed and amplitude of movements")
  }

  return notes
}

function generateDementiaClinicalNotes(categoryScores: Record<string, number>, flags: any[]): string[] {
  const notes: string[] = []

  if (flags.some((f) => f.message.includes("memory"))) {
    notes.push("Memory impairment documented - assess for pattern of cognitive decline")
  }

  if (flags.some((f) => f.message.includes("clock drawing"))) {
    notes.push("Visuospatial dysfunction indicated - consider cortical involvement")
  }

  if (flags.some((f) => f.message.includes("speech"))) {
    notes.push("Language difficulties noted - assess for aphasia or anomia")
  }

  return notes
}

function generateRecommendations(moduleId: string, riskLevel: string, flags: any[], clinicalNotes: string[]): string[] {
  const recommendations: string[] = []

  // Urgent recommendations
  if (flags.some((f) => f.severity === "critical")) {
    recommendations.push("URGENT: Seek immediate medical evaluation or call emergency services")
  }

  // Risk-based recommendations
  if (riskLevel === "high") {
    if (moduleId === "stroke") {
      recommendations.push("Immediate neurological evaluation required - possible acute stroke")
      recommendations.push("Consider advanced imaging (CT/MRI) and specialist consultation")
    } else if (moduleId === "parkinsons") {
      recommendations.push("Refer to movement disorder specialist for comprehensive evaluation")
      recommendations.push("Consider neuroimaging and advanced motor testing")
    } else if (moduleId === "dementia") {
      recommendations.push("Comprehensive neuropsychological testing recommended")
      recommendations.push("Refer to cognitive neurology specialist")
    }
  } else if (riskLevel === "medium") {
    recommendations.push("Schedule appointment with primary care physician within 1-2 weeks")
    recommendations.push("Consider specialist referral based on clinical presentation")
  } else {
    recommendations.push("Continue routine health monitoring")
    recommendations.push("Maintain cognitive and physical activity")
  }

  // Clinical note-based recommendations
  if (clinicalNotes.length > 0) {
    recommendations.push("Clinical notes for provider review: " + clinicalNotes.join("; "))
  }

  return recommendations
}
