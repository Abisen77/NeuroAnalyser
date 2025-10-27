"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Download, Trash2 } from "lucide-react"

export function ScreeningHistory() {
  const [selectedScreening, setSelectedScreening] = useState<number | null>(null)

  const screenings = [
    {
      id: 1,
      module: "Stroke Rapid Screen",
      date: "October 26, 2024",
      score: 52,
      maxScore: 100,
      riskLevel: "medium",
      duration: "8 minutes",
    },
    {
      id: 2,
      module: "Dementia Screening",
      date: "October 15, 2024",
      score: 49,
      maxScore: 100,
      riskLevel: "medium",
      duration: "12 minutes",
    },
    {
      id: 3,
      module: "Parkinson's Disease",
      date: "October 1, 2024",
      score: 41,
      maxScore: 100,
      riskLevel: "low",
      duration: "10 minutes",
    },
    {
      id: 4,
      module: "Stroke Rapid Screen",
      date: "September 15, 2024",
      score: 48,
      maxScore: 100,
      riskLevel: "medium",
      duration: "7 minutes",
    },
    {
      id: 5,
      module: "Dementia Screening",
      date: "September 1, 2024",
      score: 45,
      maxScore: 100,
      riskLevel: "low",
      duration: "11 minutes",
    },
  ]

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-red-900/20 text-red-400"
      case "medium":
        return "bg-yellow-900/20 text-yellow-400"
      case "low":
        return "bg-green-900/20 text-green-400"
      default:
        return "bg-slate-700 text-slate-400"
    }
  }

  return (
    <div className="space-y-4">
      {screenings.map((screening) => (
        <Card key={screening.id} className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 transition">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-white">{screening.module}</h3>
                <Badge className={getRiskColor(screening.riskLevel)}>{screening.riskLevel.toUpperCase()}</Badge>
              </div>
              <div className="grid md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-slate-400">Date</p>
                  <p className="text-slate-300">{screening.date}</p>
                </div>
                <div>
                  <p className="text-slate-400">Score</p>
                  <p className="text-blue-400 font-semibold">
                    {screening.score}/{screening.maxScore}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Duration</p>
                  <p className="text-slate-300">{screening.duration}</p>
                </div>
                <div>
                  <p className="text-slate-400">Percentage</p>
                  <p className="text-slate-300">{Math.round((screening.score / screening.maxScore) * 100)}%</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setSelectedScreening(screening.id)}
                variant="outline"
                className="gap-2 bg-transparent"
              >
                <Eye className="w-4 h-4" />
                View
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="gap-2 bg-transparent text-red-400 hover:text-red-300">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {selectedScreening === screening.id && (
            <div className="mt-4 pt-4 border-t border-slate-700">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Clinical Notes</p>
                  <p className="text-slate-300 text-sm">
                    Screening completed successfully. Results indicate moderate risk level. Follow-up recommended in 3
                    months.
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-2">Recommendations</p>
                  <ul className="text-slate-300 text-sm space-y-1">
                    <li>• Schedule follow-up appointment</li>
                    <li>• Maintain healthy lifestyle</li>
                    <li>• Monitor symptoms</li>
                  </ul>
                </div>
              </div>
              <Button onClick={() => setSelectedScreening(null)} variant="outline" className="mt-4 bg-transparent">
                Close
              </Button>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
