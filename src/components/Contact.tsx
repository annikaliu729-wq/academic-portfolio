import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolio';
import { Mail, Github, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="glass-card rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-radial from-emerald-400/10 to-transparent opacity-50"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-[#2C2C2C]">Let's build something <span className="text-emerald-500 italic font-serif">extraordinary</span></h2>
            <p className="text-[#888888] text-lg mb-10 font-light">
              I'm currently available for freelance work and open to new opportunities. 
              If you have a project that needs some creative injection, I'd love to hear from you.
            </p>
            
            <a 
              href={`mailto:${personalInfo.email}`}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#2C2C2C] text-white font-bold rounded-full transition-all hover:bg-[#4A4A4A] hover:shadow-[0_0_30px_rgba(117,151,143,0.2)] hover:scale-105 active:scale-95 mb-16"
            >
              <Mail size={20} />
              <span>{personalInfo.email}</span>
            </a>
            
            <div className="flex justify-center gap-6">
              {personalInfo.github && <SocialLink href={personalInfo.github} icon={<Github size={24} />} label="GitHub" />}
              {personalInfo.twitter && <SocialLink href={personalInfo.twitter} icon={<Twitter size={24} />} label="Twitter" />}
              {personalInfo.linkedin && <SocialLink href={personalInfo.linkedin} icon={<Linkedin size={24} />} label="LinkedIn" />}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative flex items-center justify-center w-14 h-14 bg-surface hover:bg-[#F5F5F5] border border-[#EEEEEE] rounded-full transition-all hover:border-[#84A59D] text-[#888888] hover:text-[#2C2C2C]"
      aria-label={label}
    >
      {icon}
      <ArrowUpRight size={14} className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}