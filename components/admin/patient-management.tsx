"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus, Edit2, Trash2 } from "lucide-react"

export function PatientManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const patients = [
    { id: 1, name: "John Smith", email: "john@example.com", age: 65, screenings: 3, lastScreening: "2024-10-26" },
    { id: 2, name: "Jane Doe", email: "jane@example.com", age: 58, screenings: 2, lastScreening: "2024-10-26" },
    { id: 3, name: "Robert Johnson", email: "robert@example.com", age: 72, screenings: 5, lastScreening: "2024-10-25" },
    { id: 4, name: "Mary Williams", email: "mary@example.com", age: 61, screenings: 1, lastScreening: "2024-10-24" },
  ]

  const filteredPatients = patients.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <div className="space-y-6">
      {/* Search and Add */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-800 border-slate-700 text-white"
          />
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4" />
          Add Patient
        </Button>
      </div>

      {/* Patients Table */}
      <Card className="p-6 bg-slate-800 border-slate-700">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Name</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Email</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Age</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Screenings</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Last Screening</th>
                <th className="text-left py-3 px-4 text-slate-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                  <td className="py-3 px-4 text-slate-300">{patient.name}</td>
                  <td className="py-3 px-4 text-slate-400">{patient.email}</td>
                  <td className="py-3 px-4 text-slate-300">{patient.age}</td>
                  <td className="py-3 px-4 text-blue-400 font-semibold">{patient.screenings}</td>
                  <td className="py-3 px-4 text-slate-400">{patient.lastScreening}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </Button>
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
