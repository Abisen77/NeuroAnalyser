"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Download, Share2, RotateCcw, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import type { DetailedScoringResult } from "@/lib/scoring-utils"

interface ResultsActionsProps {
  result: DetailedScoringResult
  moduleId: string
}

export function ResultsActions({ result, moduleId }: ResultsActionsProps) {
  const router = useRouter()

  const handleExportPDF = () => {
    // Generate PDF export
    const content = `
NEUROPSYCHOLOGICAL SCREENING RESULTS
=====================================

Module: ${moduleId}
Date: ${new Date().toLocaleDateString()}

SCORE SUMMARY
Score: ${result.score}/${result.maxScore}
Percentage: ${result.percentage}%
Risk Level: ${result.riskLevel.toUpperCase()}

RECOMMENDATIONS
${result.recommendations.map((r) => `- ${r}`).join("\n")}

CLINICAL NOTES
${result.clinicalNotes.map((n) => `- ${n}`).join("\n")}

Disclaimer: This screening tool is for educational purposes only.
    `

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content))
    element.setAttribute("download", `screening-results-${Date.now()}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleShare = () => {
    const text = `I completed a neuropsychological screening. Risk Level: ${result.riskLevel.toUpperCase()}, Score: ${result.score}/${result.maxScore}`
    if (navigator.share) {
      navigator.share({
        title: "Screening Results",
        text: text,
      })
    } else {
      alert("Share functionality not available on this device")
    }
  }

  return (
    <Card className="p-6 bg-slate-800 border-slate-700">
      <h3 className="text-lg font-semibold text-white mb-4">What's Next?</h3>
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <Button onClick={handleExportPDF} variant="outline" className="gap-2 bg-transparent">
          <Download className="w-4 h-4" />
          Export Results
        </Button>
        <Button onClick={handleShare} variant="outline" className="gap-2 bg-transparent">
          <Share2 className="w-4 h-4" />
          Share Results
        </Button>
        <Button onClick={() => router.push("/screening")} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <RotateCcw className="w-4 h-4" />
          Take Another Screening
        </Button>
        <Button onClick={() => router.push("/dashboard")} variant="outline" className="gap-2 bg-transparent">
          <Home className="w-4 h-4" />
          View Dashboard
        </Button>
      </div>

      <div className="bg-slate-700 p-4 rounded-lg">
        <p className="text-slate-300 text-sm">
          <span className="font-semibold">Important:</span> If you received a high-risk result or urgent flags, please
          seek immediate medical attention. Contact your healthcare provider or call emergency services if needed.
        </p>
      </div>
    </Card>
  )
}
