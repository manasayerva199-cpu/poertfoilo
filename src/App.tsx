import { Mail, MapPin, Code, GraduationCap, Briefcase, Award, User } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-amber-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-amber-500">Y. Manasa</h1>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-300 hover:text-amber-500 transition-colors">About</a>
              <a href="#education" className="text-gray-300 hover:text-amber-500 transition-colors">Education</a>
              <a href="#skills" className="text-gray-300 hover:text-amber-500 transition-colors">Skills</a>
              <a href="#projects" className="text-gray-300 hover:text-amber-500 transition-colors">Projects</a>
              <a href="#contact" className="text-gray-300 hover:text-amber-500 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-slate-950 text-5xl font-bold shadow-2xl shadow-amber-500/30">
                YM
              </div>
            </div>
            <h1 className="text-6xl font-bold text-white">
              Y. Manasa
            </h1>
            <p className="text-2xl text-amber-500 font-semibold">B.Tech Student & Web Developer</p>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Motivated and hardworking technology enthusiast seeking opportunities to build a strong career in the field of technology
            </p>
            <div className="flex justify-center gap-6 pt-4">
              <a href="#contact" className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-8 py-3 rounded-full font-semibold transition-all shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50">
                Get In Touch
              </a>
              <a href="#projects" className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-950 px-8 py-3 rounded-full font-semibold transition-all">
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <User className="w-8 h-8 text-amber-500" />
            <h2 className="text-4xl font-bold text-white">About Me</h2>
          </div>
          <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I am a dedicated B.Tech student at Santhiram Engineering College with a strong passion for technology and software development.
              My journey in technology has been marked by continuous learning and hands-on project experience.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-amber-500 font-semibold text-lg flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Strengths
                </h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    Quick Learner
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    Self-Motivated
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    Team Player
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    Good Communication
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-amber-500 font-semibold text-lg">Personal Info</h3>
                <div className="space-y-2 text-gray-300">
                  <p><span className="text-amber-500">Date of Birth:</span> September 19, 2006</p>
                  <p><span className="text-amber-500">Age:</span> 18 years</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <GraduationCap className="w-8 h-8 text-amber-500" />
            <h2 className="text-4xl font-bold text-white">Education</h2>
          </div>
          <div className="space-y-6">
            <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl hover:border-amber-500/40 transition-all">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-amber-500 mb-2">Bachelor of Technology</h3>
                  <p className="text-gray-300 text-lg mb-1">Santhiram Engineering College</p>
                  <p className="text-gray-500">Currently Pursuing</p>
                </div>
                <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full font-semibold">
                  In Progress
                </span>
              </div>
            </div>

            <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl hover:border-amber-500/40 transition-all">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-amber-500 mb-2">Intermediate</h3>
                  <p className="text-gray-300 text-lg mb-1">SR Prime College</p>
                  <p className="text-gray-500">2023–2025</p>
                </div>
                <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full font-semibold text-xl">
                  87%
                </span>
              </div>
            </div>

            <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl hover:border-amber-500/40 transition-all">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-amber-500 mb-2">Secondary School Certificate</h3>
                  <p className="text-gray-300 text-lg mb-1">Ushodaya High School</p>
                  <p className="text-gray-500">2023</p>
                </div>
                <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full font-semibold text-xl">
                  86%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <Code className="w-8 h-8 text-amber-500" />
            <h2 className="text-4xl font-bold text-white">Skills</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-amber-500 mb-6">Technical Skills</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">HTML & CSS</span>
                    <span className="text-amber-500">Advanced</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">JavaScript</span>
                    <span className="text-amber-500">Intermediate</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">PHP</span>
                    <span className="text-amber-500">Basic</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full" style={{width: '60%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">MySQL</span>
                    <span className="text-amber-500">Basic</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-gradient-to-r from-amber-500 to-amber-600 h-2 rounded-full" style={{width: '60%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-amber-500 mb-6">Soft Skills</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/50 border border-amber-500/10 rounded-xl p-4 hover:border-amber-500/30 transition-all">
                  <p className="text-gray-300 font-semibold text-center">Communication</p>
                </div>
                <div className="bg-slate-900/50 border border-amber-500/10 rounded-xl p-4 hover:border-amber-500/30 transition-all">
                  <p className="text-gray-300 font-semibold text-center">Problem Solving</p>
                </div>
                <div className="bg-slate-900/50 border border-amber-500/10 rounded-xl p-4 hover:border-amber-500/30 transition-all">
                  <p className="text-gray-300 font-semibold text-center">Teamwork</p>
                </div>
                <div className="bg-slate-900/50 border border-amber-500/10 rounded-xl p-4 hover:border-amber-500/30 transition-all">
                  <p className="text-gray-300 font-semibold text-center">Quick Learning</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-8 h-8 text-amber-500" />
            <h2 className="text-4xl font-bold text-white">Projects</h2>
          </div>
          <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl hover:border-amber-500/40 transition-all">
            <h3 className="text-2xl font-bold text-amber-500 mb-4">Legal Aid Information Portal</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Developed a comprehensive website to provide legal information and guidance for citizens.
              The platform serves as a valuable resource for individuals seeking legal assistance and information.
            </p>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full text-sm font-semibold border border-amber-500/20">HTML</span>
              <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full text-sm font-semibold border border-amber-500/20">CSS</span>
              <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full text-sm font-semibold border border-amber-500/20">JavaScript</span>
              <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full text-sm font-semibold border border-amber-500/20">PHP</span>
              <span className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-full text-sm font-semibold border border-amber-500/20">MySQL</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-slate-900/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <p className="text-gray-400 text-lg">Feel free to reach out for opportunities or collaborations</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-950/50 border border-amber-500/20 rounded-2xl p-8 shadow-xl">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all">
                  <div className="bg-amber-500/10 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a href="mailto:manasayerva199@gmail.com" className="text-gray-300 hover:text-amber-500 transition-colors text-lg">
                      manasayerva199@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all">
                  <div className="bg-amber-500/10 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-gray-300 text-lg">India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-amber-500/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-gray-400">
              &copy; 2024 Y. Manasa. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Built with passion for technology and innovation
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
