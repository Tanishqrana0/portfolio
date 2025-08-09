import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education: React.FC = () => {
  const educationData = [
    {
      degree: 'BCA (Cybersecurity)',
      institution: 'Poornima University',
      location: 'Jaipur, Rajasthan',
      duration: '2023 - 2026',
      description: 'Specializing in cybersecurity, network security, and ethical hacking with hands-on experience in security tools and frameworks.',
      current: true
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Kendriya Vidyalaya',
      location: 'Mehsana, Gujarat',
      duration: '2021 - 2023',
      description: 'Completed with a focus on science and mathematics, building a strong foundation for technical education.',
      current: false
    }
  ];

  return (
    <section id="education" className="py-20 px-4 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-cyan-400 hidden md:block" />

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-16'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-8 w-4 h-4 bg-gradient-to-br from-purple-400 to-cyan-400 rounded-full hidden md:block shadow-lg shadow-purple-500/30" />
                
                <motion.div
                  whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(147, 51, 234, 0.3)' }}
                  className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 group ml-4 md:ml-0"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-4 mb-6">
                    <div className="flex-shrink-0 p-3 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-grow">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                        <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                          {edu.degree}
                        </h3>
                        {edu.current && (
                          <span className="inline-block px-3 py-1 text-xs font-semibold bg-gradient-to-r from-green-500 to-cyan-400 text-white rounded-full shadow-lg">
                            Current
                          </span>
                        )}
                      </div>
                      
                      <h4 className="text-xl font-semibold text-purple-300 mb-3">
                        {edu.institution}
                      </h4>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4 text-gray-300">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-cyan-400" />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-cyan-400" />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;