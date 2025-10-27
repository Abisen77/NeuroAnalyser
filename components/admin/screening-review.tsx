"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, Download } from "lucide-react"

export function ScreeningReview() {
  const [selectedScreening, setSelectedScreening] = useState<number | null>(null)

  const screenings = [
    {
      id: 1,
      patientName: "John Smith",
      module: "Stroke Rapid Screen",
      score: 72,
      maxScore: 100,
      riskLevel: "high",
      date: "2024-10-26",
      status: "completed",
    },
    {
      id: 2,
      patientName: "Jane Doe",
      module: "Dementia Screening",
      score: 45,
      maxScore: 100,
      riskLevel: "medium",
      date: "2024-10-26",
      status: "completed",
    },
    {
      id: 3,
      patientName: "Robert Johnson",
      module: "Parkinson's Disease",
      score: 22,
      maxScore: 100,
      riskLevel: "low",
      date: "2024-10-25",
      status: "completed",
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
    <div className="space-y-6">
      {/* Screening List */}
      <div className="grid gap-4">
        {screenings.map((screening) => (
          <Card key={screening.id} className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 transition">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{screening.patientName}</h3>
                  <Badge className={getRiskColor(screening.riskLevel)}>{screening.riskLevel.toUpperCase()}</Badge>
                </div>
                <p className="text-slate-400 text-sm mb-3">{screening.module}</p>
                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="text-slate-400">Score</p>
                    <p className="text-blue-400 font-semibold">
                      {screening.score}/{screening.maxScore}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Date</p>
                    <p className="text-slate-300">{screening.date}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Status</p>
                    <p className="text-green-400 capitalize">{screening.status}</p>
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
                  Review
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Screening Detail Modal */}
      {selectedScreening && (
        <Card className="p-6 bg-slate-800 border-slate-700 border-2 border-blue-500">
          <h3 className="text-lg font-semibold text-white mb-4">Screening Details</h3>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-slate-400 text-sm">Clinical Notes</p>
                <p className="text-slate-300 mt-1">
                  Patient presents with acute onset symptoms. Immediate neurological evaluation recommended.
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Recommendations</p>
                <ul className="text-slate-300 mt-1 space-y-1 text-sm">
                  <li>• Immediate medical evaluation</li>
                  <li>• Advanced imaging (CT/MRI)</li>
                  <li>• Specialist consultation</li>
                </ul>
              </div>
            </div>
            <Button onClick={() => setSelectedScreening(null)} variant="outline" className="bg-transparent">
              Close
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
