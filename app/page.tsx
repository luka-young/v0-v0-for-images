"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Paperclip, Mic, ArrowRight, Sparkles, Wand2, Palette, Share2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function LandingPage() {
  const [prompt, setPrompt] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      console.log("File uploaded:", file.name)
      // Handle file upload logic here
    }
  }

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
    // Handle voice input logic here
  }

  const handleSubmit = () => {
    if (prompt.trim()) {
      console.log("Submitting prompt:", prompt)
      // Handle submission logic here
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      {/* Noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: 0.03,
        }}
      />

      {/* Animated gradient blobs */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Left blob - positioned at 40% from top */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 animate-blob-1"
          style={{
            background: `radial-gradient(circle, #4A90C8 0%, transparent 70%)`,
            left: "-200px",
            top: "40%",
            transform: "translateY(-50%)",
          }}
        />
        {/* Right blob */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-25 animate-blob-2"
          style={{
            background: `radial-gradient(circle, #4A90C8 0%, transparent 70%)`,
            right: "-150px",
            top: "10%",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20">
        {/* Header */}
        <header className="px-6 py-6 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Image src="/logos/opengamma-logo.png" alt="OpenGamma" width={40} height={40} className="rounded-full" />
            <span className="text-xl font-bold text-white">OpenGamma</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/editor" className="text-gray-400 hover:text-white transition-colors">
              Editor
            </Link>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="px-6 py-20 max-w-5xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            Present{" "}
            <span
              className="bg-gradient-to-r from-[#4A90C8] via-[#6BA8D8] to-[#4A90C8] bg-clip-text text-transparent animate-gradient"
              style={{
                backgroundSize: "200% auto",
              }}
            >
              Anything
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your AI-powered presentation partner. Create stunning slides from your ideas, powered by the latest AI
            models.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && prompt.trim()) {
                    handleSubmit()
                  }
                }}
                placeholder="Enter your presentation topic and requirements..."
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-6 py-5 pr-40 text-white placeholder-gray-500 focus:outline-none focus:border-[#4A90C8] transition-colors text-lg"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-10 w-10 rounded-full hover:bg-[#2a2a2a] text-gray-400 hover:text-white transition-colors"
                >
                  <Paperclip className="w-5 h-5" />
                </Button>
                <input ref={fileInputRef} type="file" accept="*/*" onChange={handleFileUpload} className="hidden" />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleVoiceInput}
                  className={`h-10 w-10 rounded-full hover:bg-[#2a2a2a] transition-colors ${
                    isRecording ? "text-red-500" : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!prompt.trim()}
                  className="h-10 w-10 rounded-full bg-[#4A5568] hover:bg-[#5a6578] disabled:bg-[#2a2a2a] disabled:text-gray-600 text-white transition-all"
                >
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
          {/* </CHANGE> */}
        </section>

        {/* Features Section */}
        <section className="px-6 py-20 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Your AI-Powered Presentation Partner</h2>
          <p className="text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Transform your ideas into professional presentations with intelligent design and content generation
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#4A90C8] transition-all hover:shadow-lg hover:shadow-[#4A90C8]/10">
              <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-[#4A90C8]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered Generation</h3>
              <p className="text-gray-400 leading-relaxed">
                Describe your presentation topic and let AI create professional slides with relevant content and
                structure.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#4A90C8] transition-all hover:shadow-lg hover:shadow-[#4A90C8]/10">
              <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
                <Wand2 className="w-6 h-6 text-[#4A90C8]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Visual Editor</h3>
              <p className="text-gray-400 leading-relaxed">
                Fine-tune every element with our intuitive visual editor. Adjust layouts, colors, and content with ease.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#4A90C8] transition-all hover:shadow-lg hover:shadow-[#4A90C8]/10">
              <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
                <Palette className="w-6 h-6 text-[#4A90C8]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Design</h3>
              <p className="text-gray-400 leading-relaxed">
                Automatically apply professional design principles with intelligent color schemes and typography.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8 hover:border-[#4A90C8] transition-all hover:shadow-lg hover:shadow-[#4A90C8]/10">
              <div className="w-12 h-12 bg-[#4A90C8]/10 rounded-xl flex items-center justify-center mb-6">
                <Share2 className="w-6 h-6 text-[#4A90C8]" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Export & Share</h3>
              <p className="text-gray-400 leading-relaxed">
                Export your presentations in multiple formats and share them instantly with your audience.
              </p>
            </div>
          </div>
        </section>
      </div>

      <style jsx global>{`
        @keyframes blob-1 {
          0%,
          100% {
            transform: translateY(-50%) scale(1);
          }
          33% {
            transform: translateY(-50%) scale(1.1);
          }
          66% {
            transform: translateY(-50%) scale(0.9);
          }
        }

        @keyframes blob-2 {
          0%,
          100% {
            transform: scale(1);
          }
          33% {
            transform: scale(0.9);
          }
          66% {
            transform: scale(1.15);
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% center;
          }
          50% {
            background-position: 100% center;
          }
          100% {
            background-position: 0% center;
          }
        }

        .animate-blob-1 {
          animation: blob-1 8s ease-in-out infinite;
        }

        .animate-blob-2 {
          animation: blob-2 10s ease-in-out infinite;
        }

        .animate-gradient {
          animation: gradient 3s linear infinite;
        }
      `}</style>
    </div>
  )
}
