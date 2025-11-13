"use client"

import { useState, useEffect } from "react"

export default function AccessControl({ onComplete }: { onComplete: () => void }) {
  const [displayedText, setDisplayedText] = useState("")
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const [progress, setProgress] = useState(0)

  const authLines = [
    "> Accessing mainframe...",
    "> Scanning security protocols...",
    "> Verifying credentials...",
    "> Authentication successful...",
    "> Negotiating access with Devesh's AI counterpart…",
    "> Processing...",
  ]

  useEffect(() => {
    if (currentLineIndex < authLines.length) {
      const currentLine = authLines[currentLineIndex]
      const timer = setTimeout(() => {
        if (displayedText.length < currentLine.length) {
          setDisplayedText(currentLine.slice(0, displayedText.length + 1))
        } else {
          setTimeout(() => {
            setCurrentLineIndex(currentLineIndex + 1)
            setDisplayedText("")
          }, 400)
        }
      }, 40)

      return () => clearTimeout(timer)
    } else {
      setProgress(100)
      setTimeout(() => {
        onComplete()
      }, 1000)
    }
  }, [displayedText, currentLineIndex, onComplete])

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 500)

    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15
        return newProgress > 95 ? 95 : newProgress
      })
    }, 300)

    return () => clearInterval(progressInterval)
  }, [])

  return (
    <div className="fixed inset-0 bg-[#0a0e27] flex items-center justify-center z-50 overflow-hidden">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 opacity-10">
        <div
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-4">
        {/* Security Shield Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 border-2 border-[#00ff41] rounded-lg flex items-center justify-center animate-pulse">
              <div className="text-4xl">🔐</div>
            </div>
            <div className="absolute -inset-1 border border-[#00ff41]/30 rounded-lg" />
          </div>
        </div>

        {/* Terminal Window */}
        <div className="cyber-card rounded-lg overflow-hidden border-2 border-[#00ff41]/40">
          {/* Terminal Header */}
          <div className="bg-[#0a0e27] border-b border-[#00ff41]/20 px-4 py-3 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <span className="text-xs text-[#00ff41]/60 ml-4 font-mono">security@auth:~$</span>
          </div>

          {/* Terminal Content */}
          <div className="p-8 md:p-12 min-h-[300px] bg-[#0a0e27]/50">
            <div className="space-y-3 mb-8">
              {authLines.slice(0, currentLineIndex).map((line, index) => (
                <div key={index} className="font-mono text-sm md:text-base text-[#00ff41]/80">
                  {line}
                </div>
              ))}
              {currentLineIndex < authLines.length && (
                <div className="font-mono text-sm md:text-base text-[#00ff41]">
                  {displayedText}
                  {showCursor && <span className="animate-pulse">▋</span>}
                </div>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-12 space-y-3">
              <div className="w-full bg-[#00ff41]/10 rounded-full h-2 overflow-hidden border border-[#00ff41]/20">
                <div
                  className="h-full bg-[#00ff41] shadow-[0_0_10px_#00ff41] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-center text-[#00ff41] font-mono text-sm">{Math.round(progress)}% Complete</div>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-[#00ff41]/60 font-mono text-xs">
              CLASSIFIED SYSTEM - AUTHORIZED ACCESS ONLY
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cyber-card {
          background: rgba(10, 14, 39, 0.8);
          border: 1px solid rgba(0, 255, 65, 0.2);
        }
      `}</style>
    </div>
  )
}
