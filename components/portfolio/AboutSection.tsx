import { GraduationCap, Shield, Award } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 glow-text">{">"} ABOUT_ME.txt</h2>
          <div className="h-1 w-24 bg-[#00ff41] shadow-[0_0_10px_#00ff41]" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Profile with Photo */}
          <div className="cyber-card p-6 md:p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-[#00ff41]" />
              <h3 className="text-xl font-bold">Profile</h3>
            </div>

            {/* Profile Photo */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6914c50d90e16cc6b57886cd/5ef878de6_WhatsAppImage2025-11-12at113210PM1.jpg"
                  alt="Devesh"
                  className="w-32 h-32 rounded-full border-4 border-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.3)] object-cover"
                />
                <div className="absolute inset-0 rounded-full border-4 border-[#00ff41] animate-pulse opacity-50" />
              </div>
            </div>

            <p className="text-[#00ff41]/70 leading-relaxed mb-6">
              I'm a cybersecurity enthusiast and software engineering student passionate about building secure systems
              and forensic tools. Currently pursuing B.Tech in Electronics and Communication Engineering at Maharaja
              Surajmal Institute of Technology with a CGPA of 8.088/10.
            </p>
            <p className="text-[#00ff41]/70 leading-relaxed">
              My work spans from developing full-stack forensic applications for Delhi Police to creating AI-driven
              platforms for brand sentiment analysis. I combine my knowledge of cybersecurity, software development, and
              AI to solve real-world problems.
            </p>
          </div>

          {/* Education & Achievements */}
          <div className="space-y-6">
            <div className="cyber-card p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-6 h-6 text-[#00ff41]" />
                <h3 className="text-xl font-bold">Education</h3>
              </div>
              <div>
                <p className="font-semibold text-[#00ff41]">Maharaja Surajmal Institute of Technology</p>
                <p className="text-sm text-[#00ff41]/60 mb-2">Sep 2023 - Jun 2027</p>
                <p className="text-[#00ff41]/70">B.Tech in Electronics and Communication Engineering</p>
                <p className="text-sm text-[#00ff41] mt-2">CGPA: 8.088/10</p>
              </div>
            </div>

            <div className="cyber-card p-6 rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-[#00ff41]" />
                <h3 className="text-xl font-bold">Key Achievements</h3>
              </div>
              <ul className="space-y-3 text-[#00ff41]/70">
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff41] mt-1">{">"}</span>
                  <span>Finalist – Execute 4.0 Hackathon, DTU</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff41] mt-1">{">"}</span>
                  <span>Selected – Stanford Code in Place 2025</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#00ff41] mt-1">{">"}</span>
                  <span>Chairperson – IEEE MSIT Editorial Committee</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
