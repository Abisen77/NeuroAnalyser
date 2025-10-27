"use client"

import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export function ScreeningStats() {
  // Mock data
  const stats = [
    { label: "Total Screenings", value: "8", subtext: "All time" },
    { label: "Average Score", value: "52", subtext: "Out of 100" },
    { label: "Last Screening", value: "2 days ago", subtext: "Stroke Screen" },
    { label: "Risk Trend", value: "Stable", subtext: "No change" },
  ]

  const scoreHistory = [
    { date: "Sep 1", stroke: 45, parkinsons: 35, dementia: 42 },
    { date: "Sep 15", stroke: 48, parkinsons: 38, dementia: 45 },
    { date: "Oct 1", stroke: 52, parkinsons: 40, dementia: 48 },
    { date: "Oct 15", stroke: 50, parkinsons: 42, dementia: 50 },
    { date: "Oct 26", stroke: 52, parkinsons: 41, dementia: 49 },
  ]

  const riskDistribution = [
    { name: "Low Risk", value: 3 },
    { name: "Medium Risk", value: 3 },
    { name: "High Risk", value: 2 },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 bg-slate-800 border-slate-700">
            <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-blue-400 mb-1">{stat.value}</p>
            <p className="text-xs text-slate-500">{stat.subtext}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Score Trend */}
        <Card className="p-6 bg-slate-800 border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Score Trends Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={scoreHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
              <Legend />
              <Line type="monotone" dataKey="stroke" stroke="#3b82f6" strokeWidth={2} name="Stroke" />
              <Line type="monotone" dataKey="parkinsons" stroke="#8b5cf6" strokeWidth={2} name="Parkinson's" />
              <Line type="monotone" dataKey="dementia" stroke="#ec4899" strokeWidth={2} name="Dementia" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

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
      </div>

      {/* Summary Card */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Health Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-3 border-b border-slate-700">
            <p className="text-slate-300">Overall Risk Assessment</p>
            <span className="px-3 py-1 rounded-full bg-yellow-900/20 text-yellow-400 text-sm font-medium">Medium</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b border-slate-700">
            <p className="text-slate-300">Most Recent Screening</p>
            <span className="text-blue-400 font-semibold">Stroke Screen (52/100)</span>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-slate-300">Recommended Follow-up</p>
            <span className="text-slate-400">In 3 months</span>
          </div>
        </div>
      </Card>
    </div>
  )
}
