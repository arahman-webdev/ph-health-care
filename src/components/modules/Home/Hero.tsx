"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Star, Search } from "lucide-react"

export default function HeroSection() {
  const [symptoms, setSymptoms] = useState("")

  const handleAIFind = () => {
    if (!symptoms.trim()) {
      alert("Please enter symptoms!")
      return
    }
    console.log("Fetching AI doctor suggestions for:", symptoms)
  }

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Radial Gradient Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 90%, #ffffff 30%, #155DFC 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-6 py-20">
        {/* Left Section */}
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 mb-4 shadow-sm">
            <Sparkles className="h-4 w-4" />
            AI-Powered Healthcare
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Find Your Perfect Doctor with{" "}
            <span className="text-blue-600">AI</span>
          </h1>

          <p className="text-gray-600 mb-8 max-w-lg">
            Our advanced AI analyzes your symptoms and preferences to match you
            with the best-fit doctors in seconds.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Search className="mr-2 h-4 w-4" /> Find Your Doctor
            </Button>
            <Button size="lg" variant="outline">
              Book Appointment
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-10 text-gray-700">
            <div>
              <p className="text-2xl font-bold text-gray-900">50K+</p>
              <p className="text-sm">Patients Served</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1000+</p>
              <p className="text-sm">Expert Doctors</p>
            </div>
            <div className="flex items-center gap-1">
              <p className="text-2xl font-bold text-gray-900">4.9</p>
              <Star
                className="h-5 w-5 text-yellow-400"
                fill="currentColor"
                stroke="none"
              />
              <p className="text-sm">Rating</p>
            </div>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="flex-1 w-full md:w-auto"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Card className="shadow-xl rounded-2xl border-0 backdrop-blur-md bg-white/80">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-600" />
                AI Doctor Finder
              </h2>

              <label
                htmlFor="symptoms"
                className="text-sm text-gray-600 mb-2 block"
              >
                What are your symptoms?
              </label>
              <Input
                id="symptoms"
                placeholder="e.g. headache, fever, cough"
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="mb-4"
              />
              <Button
                onClick={handleAIFind}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Get AI Recommendations
              </Button>

              <p className="text-xs text-gray-500 mt-4 text-center leading-snug">
                ⚡ Powered by advanced AI algorithms for accurate doctor matching
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
