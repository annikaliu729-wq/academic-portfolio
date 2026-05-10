import { motion } from 'framer-motion';
import { skills, personalInfo, education } from '../data/portfolio';
import { GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              <span className="text-emerald-500">/</span> 个人简介
            </h2>
            <div className="space-y-6 text-lg text-[#757575] font-light leading-relaxed mb-12">
              <p>
                {personalInfo.bio}
              </p>
            </div>

            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-[#2C2C2C]">
              <GraduationCap className="text-emerald-500" />
              教育与工作背景
            </h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:ml-[0.65rem] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-[#E0E0E0] before:to-transparent">
              {education.map((item, index) => (
                <div key={index} className="relative pl-8 md:pl-10">
                  <div className="absolute left-0 mt-1.5 w-4 h-4 rounded-full bg-background border-2 border-emerald-500"></div>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                    <h4 className="text-xl font-bold text-[#2C2C2C]">{item.institution}</h4>
                    <span className="text-sm font-mono text-emerald-600 mt-1 sm:mt-0">{item.period}</span>
                  </div>
                  <div className="flex justify-between items-center text-[#757575]">
                    <span className="font-medium">{item.degree}</span>
                    <span className="text-sm">{item.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold mb-8 text-[#2C2C2C]">技能</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-[#4A4A4A]">{skill.name}</span>
                    <span className="text-[#888888] font-mono text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#EEEEEE] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                      className="h-full bg-emerald-400 rounded-full relative"
                    >
                      <div className="absolute inset-0 bg-white/40 w-full h-full" style={{ filter: 'blur(2px)' }}></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}