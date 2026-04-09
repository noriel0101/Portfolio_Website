import { motion } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      type: 'education',
      title: 'B.S. Info Tech ',
      company: 'University of Abra',
      period: '2023-2027',
      description:
        'I am a 3rd-year BSIT student currently taking  web development, where I am building my skills in creating modern and functional websites.',
      achievements: [
        
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl mb-4 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Experience & Education
          </h2>
          <p className="text-center text-slate-700 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            My professional journey and academic background
          </p>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-pink-600 hidden md:block" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <motion.div 
                    className="absolute left-6 top-6 w-5 h-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-gray-900 hidden md:block shadow-lg shadow-purple-500/50"
                    whileHover={{ scale: 1.5 }}
                  />

                  <motion.div 
                    className="md:ml-20 bg-card p-6 rounded-lg shadow-lg border border-border dark:border-slate-700"
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div
                        className={`p-3 rounded-lg flex-shrink-0 ${
                          exp.type === 'work'
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
                            : 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-pink-500/50'
                        }`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {exp.type === 'work' ? (
                          <Briefcase size={24} />
                        ) : (
                          <GraduationCap size={24} />
                        )}
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl text-foreground mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-purple-400 mb-1">{exp.company}</p>
                        <p className="text-muted-foreground text-sm">{exp.period}</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-purple-400 mt-1">•</span>
                          <span className="text-muted-foreground">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
