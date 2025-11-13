import { Shield, TrendingUp } from "lucide-react"

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Cybersecurity and Mobile Forensics Intern",
      company: "IFSO/NCFL Special Cell, Delhi Police",
      period: "June - August, 2025",
      icon: Shield,
      description: [
        "Developed a full-stack, cross-platform forensic tool using Flask and PyWebView to securely decrypt, process, and visualize chat data from WhatsApp, Signal, and Instagram",
        "Engineered advanced data pipelines incorporating cryptographic methods such as pyzipper, wadecrypt, and AES-GCM decryption, ensuring accurate artifact analysis with forensic integrity enforced through SHA-256 hashing",
        "Architected a unified forensic suite with a master orchestration script to manage specialized extraction modules, integrating results into a modern, interactive dashboard",
      ],
    },
    {
      title: "Software Engineering Virtual Intern",
      company: "JPMorgan Chase (Forage)",
      period: "April, 2024",
      icon: TrendingUp,
      description: [
        "Debugged and optimized front-end codebase, configuring a local Node.js environment for seamless dashboard rendering",
        "Integrated JPMorgan's open-source Perspective library to visualize live trading data with custom logic",
        "Delivered a real-time monitoring interface simulating trader-focused graph-based analytics",
      ],
    },
  ]

  return (
    <section id="experience" className="relative py-20 px-4 bg-[#0a0e27]/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 glow-text">{">"} WORK_EXPERIENCE.log</h2>
          <div className="h-1 w-24 bg-[#00ff41] shadow-[0_0_10px_#00ff41]" />
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="cyber-card p-6 md:p-8 rounded-lg group">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex items-start gap-4 mb-4 md:mb-0">
                  <div className="p-3 border border-[#00ff41]/30 rounded-lg group-hover:border-[#00ff41] group-hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all">
                    <exp.icon className="w-6 h-6 text-[#00ff41]" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-[#00ff41] mb-2">{exp.title}</h3>
                    <p className="text-[#00ff41]/80 font-semibold">{exp.company}</p>
                  </div>
                </div>
                <span className="text-sm text-[#00ff41]/60 font-mono px-4 py-2 border border-[#00ff41]/20 rounded-md w-fit">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-3">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[#00ff41]/70">
                    <span className="text-[#00ff41] mt-1 flex-shrink-0">{">"}</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
