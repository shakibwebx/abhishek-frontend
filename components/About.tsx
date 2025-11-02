export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-30 -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 -z-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Passionate About <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text">Building Excellence</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image/Avatar */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-3xl flex items-center justify-center text-white text-7xl font-bold shadow-2xl transform hover:rotate-3 transition-transform duration-300">
                AS
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Hi! I'm <span className="font-semibold text-purple-600">Abhishek Sharma</span>, a passionate full-stack developer
              dedicated to crafting exceptional digital experiences. With expertise in modern web technologies,
              I transform ideas into powerful, scalable applications.
            </p>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              My journey in software development has equipped me with a versatile skill set spanning both
              frontend and backend technologies. I thrive on solving complex problems and building solutions
              that make a real impact.
            </p>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              When I'm not coding, you'll find me exploring cutting-edge technologies, contributing to
              open-source projects, and sharing knowledge with the developer community.
            </p>

            {/* Skills */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-8 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></span>
                Technical Arsenal
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  'React',
                  'Next.js',
                  'TypeScript',
                  'Node.js',
                  'Express.js',
                  'MongoDB',
                  'PostgreSQL',
                  'Tailwind CSS',
                  'Git',
                  'Docker',
                  'REST APIs',
                  'GraphQL',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2.5 bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700 rounded-xl font-medium border border-purple-100 hover:border-purple-300 hover:shadow-md transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
