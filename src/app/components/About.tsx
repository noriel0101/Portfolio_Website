import { motion } from 'motion/react';
import { Code2, Rocket, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: 'Clean Code Advocate',
      description: 'Writing maintainable, scalable, and well-documented code',
    },
    {
      icon: <Rocket size={24} />,
      title: 'Performance Focused',
      description: 'Optimizing applications for speed and efficiency',
    },
   
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <ImageWithFallback
                src="/profile.jpg"
                alt="Developer workspace"
                className="w-full h-[400px] object-cover rounded-lg shadow-2xl shadow-purple-500/30 border border-gray-800"
              />
            </div>

            <div>
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-6">
                I’m a passionate 3rd-year BSIT student majoring in web development, currently building my skills in creating modern and functional web applications. My journey in tech started with a curiosity about how websites work, and it has grown into a strong interest in developing clean, user-friendly, and efficient solutions.

          
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">
                I’m focusing on learning modern web technologies and continuously improving my skills through hands-on projects and coursework. When I’m not studying or coding, I enjoy exploring new tools, practicing my development skills, and staying updated with the latest trends in web development.
              </p>

              <div className="space-y-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4"
                  >
                    <motion.div 
                      className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg flex-shrink-0 shadow-lg shadow-purple-500/50"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {item.icon}
                    </motion.div>
                    <div>
                      <h3 className="text-lg text-slate-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
