"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScreeningHistory } from "@/components/dashboard/screening-history"
import { ScreeningStats } from "@/components/dashboard/screening-stats"
import { ExportOptions } from "@/components/dashboard/export-options"
import { Brain, Download, BarChart3 } from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-8 h-8 text-blue-500" />
            <h1 className="text-4xl font-bold text-white">Your Screening Dashboard</h1>
          </div>
          <p className="text-slate-400">Track your neuropsychological screening history and results</p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800 border border-slate-700">
            <TabsTrigger value="overview" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              History
            </TabsTrigger>
            <TabsTrigger value="export" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <ScreeningStats />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <ScreeningHistory />
          </TabsContent>

          <TabsContent value="export" className="mt-6">
            <ExportOptions />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
