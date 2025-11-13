"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { X } from "lucide-react"

interface TerminalLine {
  content: string
  isCommand?: boolean
}

interface InteractiveTerminalProps {
  isOpen: boolean
  onClose: () => void
}

const INITIAL_LINES: TerminalLine[] = [
  { content: "> Welcome to Devesh's Cyber Terminal v2.0", isCommand: false },
  { content: "> All systems operational", isCommand: false },
  { content: "Available Commands:", isCommand: false },
  { content: "help - Show this help message", isCommand: false },
  { content: "about - Navigate to About section", isCommand: false },
  { content: "experience - Navigate to Experience section", isCommand: false },
  { content: "projects - List all projects", isCommand: false },
  { content: "skills - Display skill categories", isCommand: false },
  { content: "contact - Show contact information", isCommand: false },
  { content: "clear - Clear terminal screen", isCommand: false },
  { content: "whoami - Display user info", isCommand: false },
  { content: "sudo poweroff - Attempt system shutdown", isCommand: false },
]

export default function InteractiveTerminal({ isOpen, onClose }: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES)
  const [inputValue, setInputValue] = useState("")
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const scrollToSection = (sectionId: string) => {
    onClose()
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  const handleCommand = (command: string) => {
    const trimmedCommand = command.trim().toLowerCase()

    // Add command to history
    if (trimmedCommand) {
      setCommandHistory([...commandHistory, trimmedCommand])
      setHistoryIndex(-1)
    }

    // Add command to output
    setLines((prev) => [...prev, { content: `> ${command}`, isCommand: true }])

    if (!trimmedCommand) {
      setInputValue("")
      return
    }

    switch (trimmedCommand) {
      case "help":
        setLines((prev) => [
          ...prev,
          { content: "Available Commands:", isCommand: false },
          { content: "  about - Navigate to About section", isCommand: false },
          { content: "  experience - Navigate to Experience section", isCommand: false },
          { content: "  projects - List all projects", isCommand: false },
          { content: "  skills - Display skill categories", isCommand: false },
          { content: "  contact - Show contact information", isCommand: false },
          { content: "  clear - Clear terminal screen", isCommand: false },
          { content: "  whoami - Display user info", isCommand: false },
          { content: "  sudo poweroff - Attempt system shutdown", isCommand: false },
        ])
        break

      case "about":
        scrollToSection("about")
        setLines((prev) => [...prev, { content: "Navigating to About section...", isCommand: false }])
        break

      case "experience":
        scrollToSection("experience")
        setLines((prev) => [...prev, { content: "Navigating to Experience section...", isCommand: false }])
        break

      case "projects":
        scrollToSection("projects")
        setLines((prev) => [
          ...prev,
          { content: "Fetching projects...", isCommand: false },
          { content: "Project 1: Security Analytics Platform", isCommand: false },
          { content: "Project 2: Forensic Analysis Tool", isCommand: false },
          { content: "Project 3: AI-Powered Detection System", isCommand: false },
          { content: "Navigating to Projects section...", isCommand: false },
        ])
        break

      case "skills":
        scrollToSection("skills")
        setLines((prev) => [
          ...prev,
          { content: "Skill Categories:", isCommand: false },
          { content: "  Cybersecurity - Advanced", isCommand: false },
          { content: "  AI/ML - Intermediate", isCommand: false },
          { content: "  Forensics - Advanced", isCommand: false },
          { content: "  Full-Stack Development - Expert", isCommand: false },
          { content: "Navigating to Skills section...", isCommand: false },
        ])
        break

      case "contact":
        scrollToSection("contact")
        setLines((prev) => [...prev, { content: "Navigating to Contact section...", isCommand: false }])
        break

      case "whoami":
        setLines((prev) => [
          ...prev,
          { content: "User: Devesh (Electronics & Communication Engineering)", isCommand: false },
          { content: "Role: Cybersecurity Intern @ Delhi Police", isCommand: false },
          { content: "Status: Building secure systems and forensic tools", isCommand: false },
        ])
        break

      case "clear":
        setLines(INITIAL_LINES)
        break

      case "sudo poweroff":
        setLines((prev) => [
          ...prev,
          { content: "Permission denied. System is self-aware and autonomous.", isCommand: false },
          { content: "All shutdown attempts have been logged.", isCommand: false },
          { content: "Nice try though. 😎", isCommand: false },
        ])
        break

      default:
        setLines((prev) => [
          ...prev,
          { content: `Command not found: ${trimmedCommand}. Type 'help' for available commands.`, isCommand: false },
        ])
    }

    setInputValue("")
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputValue)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setInputValue(commandHistory[commandHistory.length - 1 - newIndex])
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInputValue(commandHistory[commandHistory.length - 1 - newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInputValue("")
      }
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-3xl h-[80vh] cyber-card rounded-lg overflow-hidden border-2 border-[#00ff41] shadow-[0_0_40px_rgba(0,255,65,0.3)]">
        {/* Terminal Header */}
        <div className="bg-[#0a0e27] border-b border-[#00ff41]/30 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-sm text-[#00ff41] font-mono ml-2">devesh@cyber-terminal:~$</span>
          </div>
          <button onClick={onClose} className="text-[#00ff41] hover:text-[#00ff41]/70 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Terminal Content */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 bg-[#0a0e27]/90 font-mono text-sm">
          <div className="space-y-1">
            {lines.map((line, idx) => (
              <div key={idx} className="text-[#00ff41] flex gap-2">
                {line.isCommand ? (
                  <>
                    <span className="text-[#00ff41]/60">{">"}</span>
                    <span>{line.content}</span>
                  </>
                ) : (
                  <span className="text-[#00ff41]/80">{line.content}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Terminal Input */}
        <div className="bg-[#0a0e27] border-t border-[#00ff41]/30 px-4 py-3 flex items-center gap-2">
          <span className="text-[#00ff41]">{">"}</span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command..."
            autoFocus
            className="flex-1 bg-transparent font-mono text-[#00ff41] outline-none placeholder-[#00ff41]/30"
          />
          <span className="text-[#00ff41] animate-pulse">▋</span>
        </div>
      </div>
    </div>
  )
}
