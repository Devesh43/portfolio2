import { Mail, Github, Linkedin, Phone, Send, Terminal } from "lucide-react"

export default function ContactSection() {
  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: "rakeshdevesh43@gmail.com",
      href: "mailto:rakeshdevesh43@gmail.com",
      color: "hover:text-red-400",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Devesh43",
      href: "https://github.com/Devesh43",
      color: "hover:text-purple-400",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/devesh2005",
      href: "https://linkedin.com/in/devesh2005",
      color: "hover:text-blue-400",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 997-1970-102",
      href: "tel:+919971970102",
      color: "hover:text-green-400",
    },
  ]

  return (
    <section id="contact" className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 glow-text">{">"} CONTACT.sys</h2>
          <div className="h-1 w-24 bg-[#00ff41] shadow-[0_0_10px_#00ff41]" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="cyber-card p-8 rounded-lg">
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-6 h-6 text-[#00ff41]" />
                <h3 className="text-2xl font-bold">Get In Touch</h3>
              </div>
              <p className="text-[#00ff41]/70 leading-relaxed mb-6">
                I'm always open to discussing new projects, creative ideas, or opportunities to collaborate. Whether
                you're interested in cybersecurity, forensics, or full-stack development, feel free to reach out!
              </p>
              <div className="flex items-center gap-2 text-sm text-[#00ff41]/60 font-mono">
                <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
                <span>Status: Available for collaboration</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="cyber-card p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Send className="w-5 h-5 text-[#00ff41]" />
                Quick Connect
              </h3>
              <div className="space-y-4">
                {contactLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 border border-[#00ff41]/20 rounded-lg hover:border-[#00ff41] hover:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all group ${link.color}`}
                  >
                    <link.icon className="w-5 h-5 text-[#00ff41] group-hover:scale-110 transition-transform" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#00ff41]/60 font-mono">{link.label}</p>
                      <p className="text-sm text-[#00ff41]/90 truncate">{link.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Terminal-style CTA */}
          <div className="cyber-card rounded-lg overflow-hidden">
            {/* Terminal Header */}
            <div className="bg-[#0a0e27] border-b border-[#00ff41]/20 px-4 py-2 flex items-center gap-2">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <span className="text-xs text-[#00ff41]/60 ml-4">contact@devesh:~$</span>
            </div>

            {/* Terminal Content */}
            <div className="p-8 space-y-4 font-mono text-sm">
              <div className="text-[#00ff41]/80">
                <span className="text-[#00ff41]">{">"}</span> Initializing contact protocol...
              </div>
              <div className="text-[#00ff41]/80">
                <span className="text-[#00ff41]">{">"}</span> Loading communication channels...
              </div>
              <div className="text-[#00ff41]/80">
                <span className="text-[#00ff41]">{">"}</span> System ready.
              </div>

              <div className="border-t border-[#00ff41]/20 pt-4 mt-6">
                <p className="text-[#00ff41] mb-4">$ ./send_message.sh</p>
                <div className="space-y-2 text-[#00ff41]/70">
                  <p>{">"} Choose your preferred channel:</p>
                  <p className="pl-4">1. Email for detailed inquiries</p>
                  <p className="pl-4">2. LinkedIn for professional networking</p>
                  <p className="pl-4">3. GitHub for code collaboration</p>
                  <p className="pl-4">4. Phone for urgent matters</p>
                </div>
              </div>

              <div className="border-t border-[#00ff41]/20 pt-4 mt-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
                  <span className="text-[#00ff41]">Response time: {"<"} 24 hours</span>
                </div>
                <a
                  href="mailto:rakeshdevesh43@gmail.com"
                  className="block w-full text-center px-6 py-3 border border-[#00ff41] rounded-md hover:bg-[#00ff41] hover:text-[#0a0e27] transition-all duration-300 font-mono"
                >
                  SEND EMAIL
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-[#00ff41]/60 font-mono text-sm">
            {">"} Built with React + TailwindCSS | Secured with passion for cybersecurity
          </p>
        </div>
      </div>
    </section>
  )
}
