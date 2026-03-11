
import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Award, 
  Briefcase, 
  ChevronRight, 
  Linkedin, 
  ExternalLink,
  Users,
  Gavel,
  Rocket,
  ArrowRight
} from 'lucide-react';

// --- Data ---
const EXPERIENCE = [
  {
    id: 'thresher',
    title: 'Thresher Contributor and Writer',
    organization: 'The Rice Thresher',
    period: 'August 2025 - Present',
    location: 'Houston, TX',
    icon: <ExternalLink className="w-5 h-5" />,
    bullets: [
      'Actively help create satirical social media posts viewed by the entire Rice University student body to comment on campus events.',
      'Contribute opinions to physical print copies of the university newspaper.'
    ]
  },
  {
    id: 'leadership',
    title: 'Head of Leadership Council',
    organization: 'Teens In Action',
    period: 'Jan 2022 - Jan 2025',
    location: 'Tampa, FL',
    icon: <Users className="w-5 h-5" />,
    bullets: [
      'Oversaw the planning and organization of charity events for unhoused youth, abandoned animals, and residents afflicted by Hurricane Milton.',
      'Aimed to raise funds for local charities tackling critical community issues.'
    ]
  },
  {
    id: 'law-intern',
    title: 'Intern',
    organization: 'Caporicci & Tinari Law, PLLC',
    period: 'Jan 2022 - Jan 2025',
    location: 'Brooksville, FL',
    icon: <Briefcase className="w-5 h-5" />,
    bullets: [
      'Shadowed court procedures and conducted paralegal research on subjects including traffic violations and property rights.',
      'Aided with various administrative tasks to support legal operations.'
    ]
  },
  {
    id: 'teencourt',
    title: 'Juror',
    organization: 'Teen Court',
    period: 'August 2021 - Jan 2025',
    location: 'Tampa, FL',
    icon: <Gavel className="w-5 h-5" />,
    bullets: [
      'Delivered sanctions in juvenile misdemeanor cases in the 13th Judicial Court.',
      'Acted as a real juror and served as a jury spokesperson, demonstrating judicial impartiality.'
    ]
  },
  {
    id: 'studentcouncil',
    title: 'Student Council',
    organization: 'Carrollwood Day School',
    period: 'August 2022 - Jan 2024',
    location: 'Tampa, FL',
    icon: <GraduationCap className="w-5 h-5" />,
    bullets: [
      'Acted as senator and vice president in 10th and 11th grade respectively.',
      'Helped raise over $1,500 for a faculty member who contracted cancer.',
      'Organized school events and represented students\' interests.'
    ]
  }
];

const SKILLS = {
  hard: ['Bilingual (English/Spanish)', 'R', 'Excel / Google Sheets', 'Coaching', 'Data Analysis'],
  soft: ['Communication', 'Critical Thinking', 'Public Speaking', 'Advocacy', 'Leadership']
};

const AWARDS = [
  'Hispanic Scholarship Fund Scholar',
  'National Merit Recognition',
  'Policy Debate National Qualifier'
];

const EXTRACURRICULARS = [
  {
    title: 'Rice Thresher',
    description: 'Contributor and social media strategist for the university newspaper, engaging the student body through satirical and informative content.'
  },
  {
    title: 'Rice Eclipse Rocketry',
    description: 'Collaborating on a two-stage model rocket project aiming for space by 2030, demonstrating technical curiosity and long-term goal setting.'
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <span className="text-xl font-bold tracking-tight text-slate-800">DL.</span>
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
          <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-blue-600 transition-colors">Skills</a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
    <div className="max-w-6xl mx-auto">
      <div className="space-y-4">
        <h2 className="text-blue-600 font-medium tracking-widest uppercase text-sm animate-fade-in">Rice University '29</h2>
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight leading-tight">
          David Lopez
        </h1>
        <p className="text-2xl md:text-3xl text-slate-500 font-light italic">Political Scientist</p>
      </div>
      
      <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-500" />
          <a href="mailto:dl155@rice.edu" className="hover:text-blue-600 transition-colors">dl155@rice.edu</a>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-blue-500" />
          <span>+1 (813) 459-6666</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span>Houston, TX</span>
        </div>
      </div>

      <div className="mt-10 animate-bounce text-slate-400">
        <div className="w-px h-12 bg-slate-200 mx-auto md:mx-0"></div>
      </div>
    </div>
  </header>
);

const About = () => (
  <section id="about" className="py-24 px-6 bg-white">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold">About Me</h2>
        <p className="text-lg text-slate-600 leading-relaxed">
          I am a dedicated Political Science student at <strong>Rice University</strong>, driven by a commitment to public service and the legal system. With a specific interest in <strong>antitrust law</strong>, I am deepening my legal knowledge through academic rigor and hands-on experience.
        </p>
        <p className="text-lg text-slate-600 leading-relaxed">
          Fluent in English and Spanish, I bring a global perspective to my pursuits. My background blends grassroots community leadership with a practical understanding of judicial processes. I am currently seeking internship or shadowing opportunities to apply my skills in advocacy and critical thinking.
        </p>
        <div className="pt-4 flex gap-8">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-slate-900">4+</span>
            <span className="text-xs uppercase tracking-wider text-slate-500">Years Leadership</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-slate-900">$8.5k+</span>
            <span className="text-xs uppercase tracking-wider text-slate-500">Funds Raised</span>
          </div>
        </div>
      </div>
      <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600 mb-4 flex items-center gap-2">
            <GraduationCap className="w-4 h-4" /> Education
          </h3>
          <div className="space-y-4">
            <div>
              <p className="font-bold">Rice University</p>
              <p className="text-sm text-slate-500">Bachelor in Political Science • Expected 2029</p>
              <p className="text-xs text-slate-400 mt-1">Relevant Coursework: Comparative Urban Politics, Econ 203</p>
            </div>
            <div>
              <p className="font-bold">Carrollwood Day School</p>
              <p className="text-sm text-slate-500">IB Diploma • 2019 - 2025</p>
              <p className="text-xs text-slate-400 mt-1">Relevant Coursework: Global Politics, Math, Chemistry, English</p>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600 mb-4 flex items-center gap-2">
            <Award className="w-4 h-4" /> Awards
          </h3>
          <ul className="space-y-2">
            {AWARDS.map((award, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                {award}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const ExperienceSection = () => {
  const [activeTab, setActiveTab] = useState(EXPERIENCE[0].id);

  return (
    <section id="experience" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">Selected Experience</h2>
            <p className="text-slate-500">Proven track record in leadership and advocacy.</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 flex flex-col gap-2">
            {EXPERIENCE.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setActiveTab(exp.id)}
                className={`text-left p-6 rounded-2xl transition-all duration-200 border ${
                  activeTab === exp.id 
                    ? 'bg-white border-blue-200 shadow-md ring-1 ring-blue-500/10 translate-x-2' 
                    : 'bg-transparent border-transparent hover:bg-slate-100 text-slate-500'
                }`}
              >
                <div className="flex items-center gap-3 mb-1">
                  <div className={`${activeTab === exp.id ? 'text-blue-600' : 'text-slate-400'}`}>
                    {exp.icon}
                  </div>
                  <span className="font-bold text-sm uppercase tracking-wider">{exp.organization}</span>
                </div>
                <p className={`text-base font-medium ${activeTab === exp.id ? 'text-slate-900' : 'text-slate-500'}`}>
                  {exp.title}
                </p>
              </button>
            ))}
          </div>

          <div className="md:w-2/3 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
            {EXPERIENCE.map((exp) => (
              exp.id === activeTab && (
                <div key={exp.id} className="animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{exp.title}</h3>
                      <p className="text-blue-600 font-medium">{exp.organization}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-800">{exp.period}</p>
                      <p className="text-xs text-slate-400 uppercase tracking-widest">{exp.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-4 group">
                        <ChevronRight className="w-5 h-5 text-blue-500 shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                        <p className="text-slate-600 leading-relaxed italic">{bullet}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => (
  <section id="skills" className="py-24 px-6 bg-white">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">Core Competencies</h2>
            <p className="text-slate-500 max-w-md">
              A versatile skill set developed through academic excellence and practical leadership roles.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Hard Skills</h4>
              <div className="flex flex-wrap gap-2">
                {SKILLS.hard.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Soft Skills</h4>
              <div className="flex flex-wrap gap-2">
                {SKILLS.soft.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-slate-50 text-slate-600 text-sm font-medium rounded-full border border-slate-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8 bg-slate-900 text-white p-10 rounded-3xl">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Rocket className="w-6 h-6 text-blue-400" /> Beyond the CV
          </h3>
          <div className="space-y-6">
            {EXTRACURRICULARS.map((item, i) => (
              <div key={i} className="border-l-2 border-blue-500 pl-6 py-2">
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CallToAction = () => (
  <section id="contact" className="py-32 px-6 bg-blue-600 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800 rounded-full blur-3xl opacity-20 -ml-48 -mb-48"></div>
    
    <div className="max-w-4xl mx-auto text-center relative z-10">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        Ready to make an impact.
      </h2>
      <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
        I am currently seeking internship or shadowing opportunities in law, public policy, or government affairs. If you're looking for a dedicated and communicative researcher with strong leadership skills, let's connect.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <a 
          href="mailto:dl155@rice.edu"
          className="px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-3 group"
        >
          Get In Touch
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); alert("CV Download link placeholder"); }}
          className="px-10 py-5 bg-blue-700 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all border border-blue-500/50"
        >
          Download CV
        </a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 bg-white border-t border-slate-100">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-slate-400 text-sm">
        © {new Date().getFullYear()} David Lopez. All rights reserved.
      </div>
      <div className="flex items-center gap-6 text-slate-400">
        <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
        <a href="mailto:dl155@rice.edu" className="hover:text-blue-600 transition-colors"><Mail className="w-5 h-5" /></a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <ExperienceSection />
      <SkillsSection />
      <CallToAction />
      <Footer />
    </div>
  );
}
