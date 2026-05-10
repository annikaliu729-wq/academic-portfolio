import { motion } from 'framer-motion';
import { projects } from '../data/portfolio';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-[#2C2C2C]">
            <span className="text-emerald-500">/</span> 学术成果
          </h2>

        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col glass-card rounded-3xl overflow-hidden transition-all hover:-translate-y-2 hover:shadow-xl hover:border-emerald-500/30"
            >
              <div className="relative h-64 overflow-hidden bg-[#F5F5F5]">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-transparent opacity-80"></div>
              </div>
              
              <div className="flex flex-col flex-grow p-8 relative">
                <div className="absolute -top-6 right-8 flex gap-3">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 bg-surface hover:bg-emerald-500 hover:text-white text-[#757575] rounded-full backdrop-blur-md border border-[#EEEEEE] transition-colors shadow-lg">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl font-bold mb-3 mt-2 text-[#2C2C2C]">{project.title}</h3>
                <p className="text-[#757575] font-light mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-mono text-[#4A4A4A] bg-[#F5F5F5] rounded-full border border-[#E0E0E0]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}