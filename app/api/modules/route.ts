import { NextResponse } from "next/server"

export async function GET() {
  const modules = [
    {
      id: "stroke",
      name: "Stroke Rapid Screen",
      description: "Quick assessment for stroke symptoms",
      estimatedTime: "5-10 minutes",
      icon: "⚡",
    },
    {
      id: "parkinsons",
      name: "Parkinson's Disease",
      description: "Screen for Parkinson's symptoms",
      estimatedTime: "8-12 minutes",
      icon: "🧠",
    },
    {
      id: "dementia",
      name: "Dementia Screening",
      description: "Cognitive assessment for dementia risk",
      estimatedTime: "10-15 minutes",
      icon: "🧩",
    },
  ]

  return NextResponse.json(modules)
}
