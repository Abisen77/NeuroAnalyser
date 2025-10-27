"use client"

import { AlertCircle, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { DetailedScoringResult } from "@/lib/scoring-utils"

interface ResultsDisplayProps {
  result: DetailedScoringResult
  moduleTitle: string
}

export function ResultsDisplay({ result, moduleTitle }: ResultsDisplayProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "text-red-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-slate-400"
    }
  }

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-900/20 border-red-500"
      case "medium":
        return "bg-yellow-900/20 border-yellow-500"
      case "low":
        return "bg-green-900/20 border-green-500"
      default:
        return "bg-slate-800 border-slate-700"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case "high":
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <TrendingUp className="w-5 h-5 text-blue-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Emergency Alert */}
      {result.urgentFlags.length > 0 && (
        <Card className={`p-6 border-2 flex gap-4 ${getRiskBgColor("high")}`}>
          <AlertCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-bold text-red-400 mb-2">URGENT ALERT</h3>
            <p className="text-red-300 mb-4">Based on your responses, immediate medical attention is recommended.</p>
            <div className="space-y-2 mb-4">
              {result.urgentFlags.map((flag, idx) => (
                <p key={idx} className="text-red-300 text-sm">
                  • {flag}
                </p>
              ))}
            </div>
            <Button className="bg-red-600 hover:bg-red-700 text-white">Call Emergency Services (911)</Button>
          </div>
        </Card>
      )}

      {/* Main Results Card */}
      <Card className="p-8 bg-slate-800 border-slate-700">
        <div className="flex items-center gap-3 mb-8">
          <CheckCircle className="w-8 h-8 text-green-500" />
          <h2 className="text-3xl font-bold text-white">Screening Complete</h2>
        </div>

        {/* Score Display Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-700 p-6 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">Your Score</p>
            <p className="text-4xl font-bold text-blue-400">
              {result.score}/{result.maxScore}
            </p>
          </div>
          <div className="bg-slate-700 p-6 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">Percentage</p>
            <p className="text-4xl font-bold text-blue-400">{result.percentage}%</p>
          </div>
          <div className={`bg-slate-700 p-6 rounded-lg border-2 ${getRiskBgColor(result.riskLevel)}`}>
            <p className="text-slate-400 text-sm mb-2">Risk Level</p>
            <p className={`text-4xl font-bold ${getRiskColor(result.riskLevel)}`}>{result.riskLevel.toUpperCase()}</p>
          </div>
          <div className="bg-slate-700 p-6 rounded-lg">
            <p className="text-slate-400 text-sm mb-2">Findings</p>
            <p className="text-4xl font-bold text-orange-400">{result.detailedFlags.length}</p>
          </div>
        </div>

        {/* Category Breakdown */}
        {Object.keys(result.categoryScores).length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Category Breakdown</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(result.categoryScores).map(([category, score]) => (
                <div key={category} className="bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-slate-300 capitalize">{category}</p>
                    <p className="text-blue-400 font-semibold">{Math.round(score)}</p>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${Math.min((score / 30) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Findings */}
        {result.detailedFlags.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Clinical Findings</h3>
            <div className="space-y-3">
              {result.detailedFlags.map((flag, idx) => (
                <div key={idx} className="bg-slate-700 p-4 rounded-lg flex gap-3">
                  {getSeverityIcon(flag.severity)}
                  <div className="flex-1">
                    <p className="text-slate-300">{flag.message}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Severity: <span className="capitalize">{flag.severity}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Clinical Notes */}
        {result.clinicalNotes.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Clinical Notes</h3>
            <div className="bg-slate-700 p-6 rounded-lg border-l-4 border-blue-500">
              <ul className="space-y-2">
                {result.clinicalNotes.map((note, idx) => (
                  <li key={idx} className="text-slate-300 flex gap-3">
                    <span className="text-blue-400 flex-shrink-0">•</span>
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Recommendations</h3>
          <div className={`p-6 rounded-lg border-2 ${getRiskBgColor(result.riskLevel)}`}>
            <ul className="space-y-3">
              {result.recommendations.map((rec, idx) => (
                <li key={idx} className="text-slate-300 flex gap-3">
                  <span className={`${getRiskColor(result.riskLevel)} flex-shrink-0 font-bold`}>→</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Disclaimer */}
      <Card className="p-4 bg-slate-800 border-slate-700">
        <p className="text-slate-400 text-sm">
          <span className="font-semibold">Disclaimer:</span> This screening tool is for educational purposes only and
          not a medical device. Results should be reviewed by a qualified healthcare professional. Always consult with
          medical professionals for diagnosis and treatment decisions.
        </p>
      </Card>
    </div>
  )
}
