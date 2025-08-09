import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, FileText, Star } from 'lucide-react';

const Resume: React.FC = () => {
  const handleDownloadResume = () => {
    // In a real implementation, you would host your resume PDF and provide the direct link
    // For demo purposes, we'll show an alert
    alert('Resume download would be implemented with your actual PDF file.');
  };

  const handleViewResume = () => {
    // In a real implementation, you would open your resume in a new tab
    alert('Resume preview would open your PDF in a new tab.');
  };

  const resumeHighlights = [
    'BCA Cybersecurity Student at Poornima University',
    '3+ AI/ML Projects with Real-world Applications',
    'Proficient in Python, Java, and Cybersecurity Tools',
    'Certified in Python Programming and Soft Skills',
    'Experience with Streamlit, OpenCV, and MediaPipe'
  ];

  return (
    <section id="resume" className="py-20 px-4 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Resume
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto mb-6" />
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Download my comprehensive resume or view it online to learn more about my experience and qualifications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Resume Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            <div className="text-center mb-8">
              <div className="inline-flex p-4 bg-gradient-to-br from-purple-500 to-cyan-400 rounded-2xl shadow-lg mb-4">
                <FileText className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Professional Resume</h3>
              <p className="text-gray-300">
                Complete overview of my skills, experience, and achievements
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <h4 className="text-lg font-semibold text-purple-300 mb-4">Key Highlights:</h4>
              {resumeHighlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <Star className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{highlight}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadResume}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleViewResume}
                className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-cyan-400 rounded-lg font-semibold text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 backdrop-blur-sm"
              >
                <Eye className="w-4 h-4" />
                <span>View Online</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Resume Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h4 className="text-xl font-bold text-white mb-4">Document Details</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between items-center">
                  <span>Format:</span>
                  <span className="font-semibold text-cyan-300">PDF</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Pages:</span>
                  <span className="font-semibold text-cyan-300">2 Pages</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Last Updated:</span>
                  <span className="font-semibold text-cyan-300">Dec 2024</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>File Size:</span>
                  <span className="font-semibold text-cyan-300">~500 KB</span>
                </div>
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
              <h4 className="text-xl font-bold text-white mb-4">Resume Sections</h4>
              <div className="space-y-2 text-gray-300">
                {[
                  'Contact Information',
                  'Professional Summary',
                  'Education',
                  'Technical Skills',
                  'Projects',
                  'Certifications',
                  'Experience'
                ].map((section, index) => (
                  <motion.div
                    key={section}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center gap-2 py-1"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full"></div>
                    <span className="text-sm">{section}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl max-w-2xl mx-auto">
            <p className="text-gray-300 text-sm">
              💡 <strong className="text-white">Tip:</strong> My resume is regularly updated with new projects, 
              skills, and certifications. Feel free to download the latest version or contact me for any 
              specific information you might need.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;