"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ClinicianDashboard } from "@/components/admin/clinician-dashboard"
import { PatientManagement } from "@/components/admin/patient-management"
import { ScreeningReview } from "@/components/admin/screening-review"
import { AnalyticsPanel } from "@/components/admin/analytics-panel"
import { Settings } from "lucide-react"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white">Clinician Portal</h1>
            <p className="text-slate-400 mt-2">Manage screenings and patient data</p>
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800 border border-slate-700">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="patients">Patients</TabsTrigger>
            <TabsTrigger value="screenings">Screenings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="mt-6">
            <ClinicianDashboard />
          </TabsContent>

          <TabsContent value="patients" className="mt-6">
            <PatientManagement />
          </TabsContent>

          <TabsContent value="screenings" className="mt-6">
            <ScreeningReview />
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <AnalyticsPanel />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
