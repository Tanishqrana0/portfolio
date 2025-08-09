import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText, Code, Brain, Users } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: 'HackerRank – Python (Basic)',
      issuer: 'HackerRank',
      icon: Code,
      link: 'https://www.hackerrank.com/certificates/iframe/af29981dcf35',
      type: 'online',
      color: 'from-green-500 to-cyan-600',
      description: 'Demonstrated proficiency in Python programming fundamentals'
    },
    {
      title: 'Enhancing Soft Skills and Personality',
      issuer: 'NPTEL',
      icon: Users,
      type: 'pdf',
      color: 'from-blue-500 to-purple-600',
      description: 'Comprehensive course on professional development and communication'
    },
    {
      title: 'Python for Data Science',
      issuer: 'IBM - Cognitive Class',
      icon: Brain,
      type: 'pdf',
      color: 'from-purple-500 to-pink-600',
      description: 'Advanced Python programming for data analysis and machine learning'
    }
  ];

  const handleCertificationClick = (cert: any) => {
    if (cert.link) {
      window.open(cert.link, '_blank');
    }
  };

  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Professional certifications that validate my expertise and commitment to continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 0 40px rgba(147, 51, 234, 0.3)',
                transition: { duration: 0.3 }
              }}
              onClick={() => handleCertificationClick(cert)}
              className={`backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 group ${
                cert.link ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              {/* Certificate Header */}
              <div className={`p-6 bg-gradient-to-br ${cert.color} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_rgba(120,119,198,0.3),_transparent_50%)]" />
                </div>
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <cert.icon className="w-6 h-6 text-white" />
                    </div>
                    <Award className="w-8 h-8 text-white opacity-80" />
                  </div>
                  {cert.link && (
                    <ExternalLink className="w-5 h-5 text-white opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
                  )}
                </div>
              </div>

              {/* Certificate Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300 mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-cyan-300 font-semibold mb-3">{cert.issuer}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <span className={`px-3 py-1 text-xs font-semibold bg-white/10 backdrop-blur-sm border border-white/20 rounded-full ${
                    cert.type === 'online' ? 'text-green-300' : 'text-blue-300'
                  }`}>
                    {cert.type === 'online' ? '🌐 Online Certificate' : '📄 PDF Certificate'}
                  </span>
                  
                  {cert.link && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="p-2 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg shadow-lg"
                    >
                      <FileText className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Certificates Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Additional Certifications</h3>
            <p className="text-gray-300 mb-6">
              I have several other certificates and credentials that demonstrate my commitment to continuous learning. 
              These include various technical workshops, online courses, and professional development programs.
            </p>
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border-2 border-cyan-400 rounded-full font-semibold text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 backdrop-blur-sm"
              >
                View Certificate Gallery
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;