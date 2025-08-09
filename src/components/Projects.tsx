import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, BookOpen, Heart, Music } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Code Storyteller',
      description: 'Converts code to stories using Gemini 1.5 Flash. An innovative tool that transforms programming code into readable, engaging narratives for better code documentation and understanding.',
      technologies: ['Gradio', 'Python', 'HTML/CSS', 'Gemini AI'],
      icon: BookOpen,
      github: 'https://github.com/Tanishqrana0/Gradio-project/blob/main/Gradio.py',
      gradient: 'from-blue-500 to-purple-600',
      shadowColor: 'rgba(59, 130, 246, 0.3)'
    },
    {
      title: 'Health & Nutrition Tracker',
      description: 'Comprehensive Streamlit application for BMI calculation and nutrition analysis. Features personalized health recommendations and interactive data visualizations.',
      technologies: ['Streamlit', 'Pandas', 'Python', 'Data Analysis'],
      icon: Heart,
      github: 'https://github.com/Tanishqrana0/Streamlit-project/blob/main/Streamlit.py',
      gradient: 'from-green-500 to-cyan-600',
      shadowColor: 'rgba(34, 197, 94, 0.3)'
    },
    {
      title: 'AI DJ – Gesture Controlled Player',
      description: 'Revolutionary music player controlled by hand gestures using computer vision. Supports play, pause, volume control, and track navigation through intuitive hand movements.',
      technologies: ['OpenCV', 'MediaPipe', 'Python', 'Computer Vision'],
      icon: Music,
      github: 'https://github.com/Tanishqrana0/Sign-language-code-/blob/main/Sign%20Language.ipynb',
      gradient: 'from-purple-500 to-pink-600',
      shadowColor: 'rgba(168, 85, 247, 0.3)'
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Here are some of my favorite projects that showcase my skills in AI, cybersecurity, and full-stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: `0 0 40px ${project.shadowColor}`,
                transition: { duration: 0.3 }
              }}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 group"
            >
              {/* Project Header */}
              <div className={`p-6 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_rgba(120,119,198,0.3),_transparent_50%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_rgba(255,255,255,0.2),_transparent_50%)]" />
                </div>
                <div className="relative z-10 flex items-center gap-4">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-semibold bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-4 pt-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 group-hover:shadow-purple-500/25"
                  >
                    <Github className="w-4 h-4" />
                    <span>Code</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/Tanishqrana0"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-3 border-2 border-cyan-400 rounded-full font-semibold text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 backdrop-blur-sm"
          >
            <Github className="w-5 h-5" />
            <span>View All Projects on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;