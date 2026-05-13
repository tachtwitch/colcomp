'use client';

import Navbar from '@/components/Navbar';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-hero-gradient"></div>
        
        {/* Animated background elements - Blue theme */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-4xl">
            {/* Badge - Blue theme */}
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse-glow"></span>
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Ontology-Powered</span>
            </div>
            
            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight animate-slide-up">
              Welcome to
              <span className="block text-gradient">COLCOMP</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-netflix-lightGray mb-8 max-w-2xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
              College of Computing Enrollment System — 
              An intelligent ontology-based academic planning platform
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <a href="/students" className="btn-primary group">
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Get Started</span>
              </a>
              <a href="/dashboard/courses" className="btn-secondary group">
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Browse Courses</span>
              </a>
            </div>
            
            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-white/10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <StatItem value="6,000+" label="Students" />
              <StatItem value="60+" label="Courses" />
              <StatItem value="5" label="Programs" />
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-netflix-lightGray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-20 bg-netflix-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">
            <svg className="w-8 h-8 text-blue-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Quick Actions</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              title="Register Student"
              description="Add a new student to the system"
              icon={
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              }
              href="/students"
              color="from-blue-600 to-cyan-600"
            />
            <FeatureCard
              title="Create Course"
              description="Add a new course offering"
              icon={
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              }
              href="/courses"
              color="from-indigo-600 to-blue-600"
            />
            <FeatureCard
              title="Enroll Student"
              description="Register student for a course"
              icon={
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              href="/enrollments"
              color="from-cyan-600 to-teal-600"
            />
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="relative z-10 py-20 bg-gradient-to-b from-netflix-black to-netflix-darkGray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">
            <svg className="w-8 h-8 text-cyan-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            <span>Powered By Modern Tech</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <TechCard 
              name="COLCOMP Ontology"
              description="Semantic Web"
              icon="🔷"
            />
            <TechCard 
              name="Rust + Axum"
              description="Backend"
              icon="⚙️"
            />
            <TechCard 
              name="Next.js"
              description="Frontend"
              icon="🎨"
            />
            <TechCard 
              name="GraphDB"
              description="Triplestore"
              icon="🗄️"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 bg-netflix-darkGray border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center animate-pulse-slow">
                <span className="text-xl">🎓</span>
              </div>
              <span className="text-lg font-bold text-white">COLCOMP</span>
            </div>
            <p className="text-netflix-lightGray text-sm">
              © 2026 College of Computing, Bells University of Technology
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center group">
      <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:text-gradient transition-all duration-300">{value}</div>
      <div className="text-netflix-lightGray text-sm uppercase tracking-wider">{label}</div>
    </div>
  );
}

function FeatureCard({ title, description, icon, href, color }: { 
  title: string; 
  description: string; 
  icon: React.ReactNode;
  href: string;
  color: string;
}) {
  return (
    <a 
      href={href}
      className="group relative overflow-hidden rounded-lg bg-card-gradient p-8 
                 hover:shadow-netflix-hover transition-all duration-500 hover:-translate-y-2"
    >
      {/* Gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
      
      {/* Animated background glow */}
      <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${color} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-all duration-700`}></div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-blue-400 mb-6 
                        group-hover:scale-110 group-hover:from-blue-500 group-hover:to-cyan-500 group-hover:text-white transition-all duration-500">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-netflix-lightGray">{description}</p>
        
        {/* Arrow indicator */}
        <div className="mt-6 flex items-center text-blue-400 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
          <span className="font-semibold mr-2">Explore</span>
          <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function TechCard({ name, description, icon }: { name: string; description: string; icon: string }) {
  return (
    <div className="card-glass p-6 text-center group hover:scale-105 transition-all duration-300">
      <div className="text-4xl mb-4 group-hover:animate-float">{icon}</div>
      <h4 className="text-white font-semibold mb-1 group-hover:text-blue-400 transition-colors">{name}</h4>
      <p className="text-netflix-lightGray text-sm">{description}</p>
    </div>
  );
}
