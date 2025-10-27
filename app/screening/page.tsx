"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { ArrowRight, Info } from "lucide-react"

export default function ScreeningPage() {
  const [modules, setModules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [consent, setConsent] = useState(false)

  useEffect(() => {
    fetch("/api/modules")
      .then((res) => res.json())
      .then((data) => {
        setModules(data)
        setLoading(false)
      })
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Consent Section */}
        <Card className="p-8 bg-slate-800 border-slate-700 mb-8">
          <div className="flex gap-4 mb-6">
            <Info className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Important Information</h2>
              <div className="text-slate-300 space-y-3 text-sm">
                <p>
                  This screening tool is designed for educational purposes and early detection awareness only. It is NOT
                  a medical diagnosis or substitute for professional medical advice.
                </p>
                <p>
                  Your responses will help identify potential risk factors. If you receive a high-risk result, please
                  consult with a healthcare professional immediately.
                </p>
                <p>
                  Your data will be securely stored and can be deleted at any time. We comply with privacy regulations.
                </p>
              </div>
            </div>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="w-5 h-5 rounded border-slate-600 bg-slate-700"
            />
            <span className="text-white font-medium">I understand and agree to proceed with the screening</span>
          </label>
        </Card>

        {/* Module Selection */}
        {consent && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Select a Screening Module</h3>
            <div className="grid gap-4">
              {loading ? (
                <p className="text-slate-400">Loading modules...</p>
              ) : (
                modules.map((module) => (
                  <Link key={module.id} href={`/screening/${module.id}`}>
                    <Card className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition cursor-pointer">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="text-3xl mb-2">{module.icon}</div>
                          <h4 className="text-xl font-semibold text-white mb-2">{module.name}</h4>
                          <p className="text-slate-400 mb-3">{module.description}</p>
                          <p className="text-blue-400 text-sm">⏱️ {module.estimatedTime}</p>
                        </div>
                        <ArrowRight className="w-6 h-6 text-blue-500 flex-shrink-0" />
                      </div>
                    </Card>
                  </Link>
                ))
              )}
            </div>
          </div>
        )}

        {!consent && (
          <div className="text-center py-12">
            <p className="text-slate-400">Please read and accept the terms to proceed</p>
          </div>
        )}
      </div>
    </main>
  )
}
