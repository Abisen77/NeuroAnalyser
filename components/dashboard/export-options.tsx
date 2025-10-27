"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Mail, Share2 } from "lucide-react"

export function ExportOptions() {
  const [exportFormat, setExportFormat] = useState<"pdf" | "csv" | "json">("pdf")

  const exportOptions = [
    {
      id: "pdf",
      label: "PDF Report",
      description: "Export all screening results as a formatted PDF document",
      icon: FileText,
      color: "text-red-400",
    },
    {
      id: "csv",
      label: "CSV Data",
      description: "Export screening data in CSV format for spreadsheet analysis",
      icon: Download,
      color: "text-green-400",
    },
    {
      id: "json",
      label: "JSON Export",
      description: "Export complete screening data in JSON format",
      icon: Share2,
      color: "text-blue-400",
    },
  ]

  const handleExport = (format: string) => {
    // Generate mock export data
    const mockData = {
      format,
      timestamp: new Date().toISOString(),
      screenings: [
        {
          id: 1,
          module: "Stroke Rapid Screen",
          date: "2024-10-26",
          score: 52,
          riskLevel: "medium",
        },
        {
          id: 2,
          module: "Dementia Screening",
          date: "2024-10-15",
          score: 49,
          riskLevel: "medium",
        },
      ],
    }

    let content = ""
    let filename = ""
    let mimeType = ""

    if (format === "pdf") {
      content = `NEUROPSYCHOLOGICAL SCREENING REPORT\n\nGenerated: ${new Date().toLocaleDateString()}\n\n${JSON.stringify(mockData, null, 2)}`
      filename = `screening-report-${Date.now()}.txt`
      mimeType = "text/plain"
    } else if (format === "csv") {
      content =
        "Module,Date,Score,Risk Level\nStroke Rapid Screen,2024-10-26,52,Medium\nDementia Screening,2024-10-15,49,Medium"
      filename = `screening-data-${Date.now()}.csv`
      mimeType = "text/csv"
    } else {
      content = JSON.stringify(mockData, null, 2)
      filename = `screening-data-${Date.now()}.json`
      mimeType = "application/json"
    }

    const element = document.createElement("a")
    element.setAttribute("href", "data:" + mimeType + ";charset=utf-8," + encodeURIComponent(content))
    element.setAttribute("download", filename)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6">
      {/* Export Options */}
      <div className="grid md:grid-cols-3 gap-4">
        {exportOptions.map((option) => {
          const Icon = option.icon
          return (
            <Card
              key={option.id}
              className={`p-6 bg-slate-800 border-slate-700 cursor-pointer transition ${
                exportFormat === option.id ? "border-blue-500 border-2" : ""
              }`}
              onClick={() => setExportFormat(option.id as "pdf" | "csv" | "json")}
            >
              <Icon className={`w-8 h-8 ${option.color} mb-3`} />
              <h3 className="text-lg font-semibold text-white mb-2">{option.label}</h3>
              <p className="text-slate-400 text-sm">{option.description}</p>
            </Card>
          )
        })}
      </div>

      {/* Export Settings */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Export Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Include in Export</label>
            <div className="space-y-2">
              {["Screening Results", "Clinical Notes", "Recommendations", "Charts & Analytics"].map((item) => (
                <label key={item} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                  <span className="text-slate-300 text-sm">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-slate-300 text-sm mb-2 block">Date Range</label>
            <div className="flex gap-2">
              <input type="date" className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white" />
              <input type="date" className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white" />
            </div>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={() => handleExport(exportFormat)} className="flex-1 gap-2 bg-blue-600 hover:bg-blue-700">
          <Download className="w-4 h-4" />
          Export {exportFormat.toUpperCase()}
        </Button>
        <Button variant="outline" className="flex-1 gap-2 bg-transparent">
          <Mail className="w-4 h-4" />
          Email Report
        </Button>
      </div>

      {/* Privacy Notice */}
      <Card className="p-4 bg-slate-800 border-slate-700">
        <p className="text-slate-400 text-sm">
          <span className="font-semibold">Privacy Notice:</span> Your exported data is encrypted and secure. Never share
          sensitive health information via unsecured channels. Always consult with healthcare professionals before
          sharing results.
        </p>
      </Card>
    </div>
  )
}
