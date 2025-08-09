import React from 'react';
import { motion } from 'framer-motion';
import { Code, Shield, Network, Settings, Database, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming',
      icon: Code,
      skills: ['Python', 'C', 'Java', 'MySQL'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Cybersecurity Tools',
      icon: Shield,
      skills: ['Kali Linux', 'Wireshark', 'Metasploit'],
      color: 'from-red-500 to-orange-600'
    },
    {
      title: 'Networking',
      icon: Network,
      skills: ['DNS', 'VPN', 'Firewalls'],
      color: 'from-green-500 to-cyan-600'
    },
    {
      title: 'Operating Systems',
      icon: Settings,
      skills: ['Linux', 'Windows'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Tools & Frameworks',
      icon: Database,
      skills: ['Streamlit', 'Gradio', 'OpenCV', 'MediaPipe', 'Gemini AI', 'Pandas', 'NumPy'],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'Soft Skills',
      icon: Users,
      skills: ['Communication', 'Time Management', 'Teamwork'],
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 0 40px rgba(147, 51, 234, 0.3)',
                transition: { duration: 0.3 }
              }}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 group"
            >
              <div className="text-center mb-6">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mt-4 group-hover:text-purple-300 transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index * 0.1) + (skillIndex * 0.05) }}
                    whileHover={{ x: 5, transition: { duration: 0.2 } }}
                    className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-lg p-3 hover:bg-white/10 transition-all duration-200 cursor-default"
                  >
                    <span className="text-gray-300 font-medium">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm constantly expanding my skillset through hands-on projects, online courses, and staying 
              updated with the latest trends in cybersecurity and technology. Currently exploring advanced 
              machine learning techniques and cloud security practices.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;