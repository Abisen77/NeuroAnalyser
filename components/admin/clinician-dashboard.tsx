"use client"

import { Card } from "@/components/ui/card"
import { AlertCircle, Users, FileText, TrendingUp } from "lucide-react"

export function ClinicianDashboard() {
  // Mock data
  const stats = [
    { label: "Total Patients", value: "248", icon: Users, color: "text-blue-400" },
    { label: "Screenings Today", value: "12", icon: FileText, color: "text-green-400" },
    { label: "High Risk Cases", value: "8", icon: AlertCircle, color: "text-red-400" },
    { label: "Completion Rate", value: "94%", icon: TrendingUp, color: "text-purple-400" },
  ]

  const recentCases = [
    {
      id: 1,
      patientName: "John Smith",
      module: "Stroke Rapid Screen",
      riskLevel: "high",
      date: "2024-10-26",
      score: "72/100",
    },
    {
      id: 2,
      patientName: "Jane Doe",
      module: "Dementia Screening",
      riskLevel: "medium",
      date: "2024-10-26",
      score: "45/100",
    },
    {
      id: 3,
      patientName: "Robert Johnson",
      module: "Parkinson's Disease",
      riskLevel: "low",
      date: "2024-10-25",
      score: "22/100",
    },
  ]

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "text-red-400 bg-red-900/20"
      case "medium":
        return "text-yellow-400 bg-yellow-900/20"
      case "low":
        return "text-green-400 bg-green-900/20"
      default:
        return "text-slate-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="p-6 bg-slate-800 border-slate-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Cases */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Screenings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Patient</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Module</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Score</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Risk Level</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentCases.map((case_) => (
                <tr key={case_.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">{case_.patientName}</td>
                  <td className="py-3 px-4 text-slate-300">{case_.module}</td>
                  <td className="py-3 px-4 text-blue-400 font-semibold">{case_.score}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(case_.riskLevel)}`}>
                      {case_.riskLevel.charAt(0).toUpperCase() + case_.riskLevel.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-400">{case_.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
