import { Github, Shield, TrendingUp, Newspaper } from "lucide-react"

export default function ProjectsSection() {
  const projects = [
    {
      title: "EvidenX",
      subtitle: "Flask-PyWebView Forensic Suite",
      icon: Shield,
      tags: ["Flask", "PyWebView", "TailwindCSS", "AES-GCM", "SHA-256"],
      description:
        "Cross-platform forensic tool integrating extractors for WhatsApp, Signal, and Instagram with secure artifact decryption. Features modular extraction pipelines and centralized orchestration dashboard for digital evidence analysis.",
      highlights: [
        "Secure decryption with AES-GCM and SHA-256 hashing",
        "SQLite parsing and regex-based artifact discovery",
        "Dynamic timelines and user profile views",
        "Professional interface for investigators",
      ],
      github: "https://github.com/Devesh43/EvidenX-GUI-",
    },
    {
      title: "RepuLens",
      subtitle: "AI-Driven Brand Sentiment Platform",
      icon: TrendingUp,
      tags: ["Next.js", "Prisma", "NeonDB", "Gemini API", "ClerkAuth"],
      description:
        "Scalable sentiment analysis platform that fetches, stores, and tracks brand-related Reddit content in real-time. Implements polarity classification using transformer-based models.",
      highlights: [
        "Real-time brand sentiment tracking",
        "Transformer-based polarity classification",
        "Interactive dashboards with filters",
        "Secure authentication flows",
      ],
      github: "https://github.com/Athaxv/RepuLens",
    },
    {
      title: "FlashFeedAI",
      subtitle: "Autonomous News Aggregator",
      icon: Newspaper,
      tags: ["Node.js", "MongoDB", "Gemini API", "Cheerio", "React"],
      description:
        "News platform that fetches and organizes content using RSS and real-time pipelines. Auto-summarizes and classifies headlines based on current topics.",
      highlights: [
        "Real-time news aggregation from multiple sources",
        "AI-powered content summarization",
        "Search and category filters",
        "Seamless news exploration UI",
      ],
      github: "https://github.com/Devesh43/FlashFeedAI",
    },
  ]

  return (
    <section id="projects" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 glow-text">{">"} PROJECTS.dir</h2>
          <div className="h-1 w-24 bg-[#00ff41] shadow-[0_0_10px_#00ff41]" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="cyber-card p-6 rounded-lg group hover:scale-[1.02] transition-all duration-300 relative"
            >
              {/* Decryption Overlay on Hover */}
              <div className="absolute inset-0 bg-[#00ff41]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none">
                <div className="absolute top-2 left-2 text-xs text-[#00ff41] font-mono animate-pulse">
                  &gt; Accessing Repository...
                </div>
              </div>

              <div className="flex items-start justify-between mb-4">
                <div className="p-3 border border-[#00ff41]/30 rounded-lg group-hover:border-[#00ff41] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all">
                  <project.icon className="w-6 h-6 text-[#00ff41]" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#00ff41] mb-1">{project.title}</h3>
              <p className="text-sm text-[#00ff41]/60 mb-4 font-mono">{project.subtitle}</p>

              <p className="text-[#00ff41]/70 text-sm leading-relaxed mb-4">{project.description}</p>

              <div className="mb-4">
                <p className="text-xs text-[#00ff41]/60 mb-2 font-mono">Key Features:</p>
                <ul className="space-y-1">
                  {project.highlights.slice(0, 2).map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#00ff41]/70">
                      <span className="text-[#00ff41] mt-0.5">{">"}</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.slice(0, 3).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 border border-[#00ff41]/20 rounded text-[#00ff41]/70 hover:border-[#00ff41] hover:shadow-[0_0_8px_rgba(0,255,65,0.2)] transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="text-xs px-2 py-1 text-[#00ff41]/50">+{project.tags.length - 3}</span>
                )}
              </div>

              {/* Code Button Only */}
              <div className="mt-4 pt-4 border-t border-[#00ff41]/20">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-[#00ff41]/30 rounded-md hover:border-[#00ff41] hover:bg-[#00ff41]/10 hover:shadow-[0_0_10px_rgba(0,255,65,0.2)] transition-all group/btn"
                >
                  <Github className="w-4 h-4 text-[#00ff41] group-hover/btn:rotate-12 transition-transform" />
                  <span className="text-sm font-mono text-[#00ff41]">Code</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
