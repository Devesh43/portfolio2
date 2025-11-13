import { Code, Database, Wrench, Shield } from "lucide-react"

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages",
      icon: Code,
      skills: ["C/C++", "Python", "JavaScript", "TypeScript", "SQL", "Bash"],
    },
    {
      title: "Frontend",
      icon: Code,
      skills: ["HTML5", "CSS3", "TailwindCSS", "ReactJS", "NextJS", "ShadCN"],
    },
    {
      title: "Backend & Database",
      icon: Database,
      skills: ["Node.js", "Express.js", "Flask", "MongoDB", "NeonDB", "MySQL", "Prisma"],
    },
    {
      title: "Security & Tools",
      icon: Shield,
      skills: ["Cryptography", "AES-GCM", "SHA-256", "Forensics", "Git/GitHub", "Pandas"],
    },
    {
      title: "AI & Data",
      icon: Wrench,
      skills: ["NLP", "Gemini API", "Web Scraping", "Data Visualization", "Matplotlib", "Cheerio"],
    },
    {
      title: "Other Technologies",
      icon: Wrench,
      skills: ["Next-Auth", "PyWebView", "Pygame", "REST APIs", "Responsive Design"],
    },
  ]

  return (
    <section id="skills" className="relative py-20 px-4 bg-[#0a0e27]/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 glow-text">{">"} SKILLS.json</h2>
          <div className="h-1 w-24 bg-[#00ff41] shadow-[0_0_10px_#00ff41]" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="cyber-card p-6 rounded-lg group">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 border border-[#00ff41]/30 rounded-lg group-hover:border-[#00ff41] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all">
                  <category.icon className="w-5 h-5 text-[#00ff41]" />
                </div>
                <h3 className="text-lg font-bold text-[#00ff41]">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-sm border border-[#00ff41]/20 rounded-md text-[#00ff41]/70 hover:border-[#00ff41] hover:text-[#00ff41] hover:shadow-[0_0_10px_rgba(0,255,65,0.2)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Summary */}
        <div className="mt-12 cyber-card p-8 rounded-lg text-center">
          <p className="text-[#00ff41]/70 mb-4">
            {">"} Full-stack developer with expertise in cybersecurity, AI, and forensic tool development
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
              <span className="text-[#00ff41]/70">20+ Technologies</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
              <span className="text-[#00ff41]/70">Security-First Approach</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
              <span className="text-[#00ff41]/70">AI Integration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
