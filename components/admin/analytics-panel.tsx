"use client"

import { Card } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export function AnalyticsPanel() {
  const riskDistribution = [
    { name: "Low", value: 45, fill: "#22c55e" },
    { name: "Medium", value: 32, fill: "#eab308" },
    { name: "High", value: 23, fill: "#ef4444" },
  ]

  const screeningTrends = [
    { date: "Oct 20", screenings: 12, completed: 11 },
    { date: "Oct 21", screenings: 15, completed: 14 },
    { date: "Oct 22", screenings: 18, completed: 17 },
    { date: "Oct 23", screenings: 14, completed: 13 },
    { date: "Oct 24", screenings: 20, completed: 19 },
    { date: "Oct 25", screenings: 16, completed: 15 },
    { date: "Oct 26", screenings: 12, completed: 12 },
  ]

  const moduleStats = [
    { module: "Stroke", screenings: 45, avgScore: 52 },
    { module: "Parkinson's", screenings: 38, avgScore: 38 },
    { module: "Dementia", screenings: 42, avgScore: 48 },
  ]

  return (
    <div className="space-y-6">
      {/* Charts Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Risk Distribution */}
        <Card className="p-6 bg-slate-800 border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Risk Level Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Screening Trends */}
        <Card className="p-6 bg-slate-800 border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Screening Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={screeningTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Legend />
              <Line type="monotone" dataKey="screenings" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Module Statistics */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Module Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Module</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Total Screenings</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Average Score</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Completion Rate</th>
              </tr>
            </thead>
            <tbody>
              {moduleStats.map((stat, idx) => (
                <tr key={idx} className="border-b border-slate-700 hover:bg-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">{stat.module}</td>
                  <td className="py-3 px-4 text-blue-400 font-semibold">{stat.screenings}</td>
                  <td className="py-3 px-4 text-slate-300">{stat.avgScore}/100</td>
                  <td className="py-3 px-4">
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${(stat.avgScore / 100) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
