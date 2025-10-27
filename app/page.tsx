"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Shield, Brain, Zap } from "lucide-react"

export default function Home() {
  const [modules, setModules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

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
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold text-white">NeuroScreen</h1>
          </div>
          <nav className="flex gap-4">
            <Link href="/screening">
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                Start Screening
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                Dashboard
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">Early Detection of Neurological Conditions</h2>
          <p className="text-xl text-slate-300 mb-8">
            Comprehensive screening tool for stroke, Parkinson's, dementia, and more
          </p>
          <Link href="/screening">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg gap-2">
              Start Screening <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 transition">
            <Shield className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Secure & Private</h3>
            <p className="text-slate-400">Your health data is encrypted and protected</p>
          </Card>
          <Card className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 transition">
            <Zap className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Quick Assessment</h3>
            <p className="text-slate-400">Complete screening in 5-15 minutes</p>
          </Card>
          <Card className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 transition">
            <Brain className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Evidence-Based</h3>
            <p className="text-slate-400">Based on clinical screening protocols</p>
          </Card>
        </div>

        {/* Available Modules */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Available Screenings</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {loading ? (
              <p className="text-slate-400">Loading modules...</p>
            ) : (
              modules.map((module) => (
                <Link key={module.id} href={`/screening/${module.id}`}>
                  <Card className="p-6 bg-slate-800 border-slate-700 hover:border-blue-500 hover:bg-slate-750 transition cursor-pointer h-full">
                    <div className="text-3xl mb-3">{module.icon}</div>
                    <h4 className="text-lg font-semibold text-white mb-2">{module.name}</h4>
                    <p className="text-slate-400 text-sm mb-4">{module.description}</p>
                    <p className="text-blue-400 text-sm font-medium">{module.estimatedTime}</p>
                  </Card>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-slate-400 text-sm">
          <p>
            ⚠️ Disclaimer: This tool is for educational purposes only and not a medical device. Always consult with
            healthcare professionals for medical advice.
          </p>
        </div>
      </footer>
    </main>
  )
}
