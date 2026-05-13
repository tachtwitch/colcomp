'use client';

import Navbar from '@/components/Navbar';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface Program {
  id: string;
  program_name: string;
  total_credits_required: number;
}

export default function ProgramsPage() {
  const { data: programs } = useSWR<Program[]>(
    `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'}/programs`,
    fetcher
  );

  const gradientColors = [
    'from-blue-600 to-cyan-600',
    'from-purple-600 to-purple-800',
    'from-amber-600 to-amber-800',
    'from-emerald-600 to-emerald-800',
    'from-pink-600 to-pink-800',
  ];

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      <Navbar />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
                Programs
              </h1>
              <p className="text-netflix-lightGray">Explore academic programs and their requirements</p>
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {programs && programs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((program, index) => (
                <div 
                  key={program.id} 
                  className="card-dark group overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Gradient Header */}
                  <div className={`h-32 bg-gradient-to-br ${gradientColors[index % gradientColors.length]} relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-xl"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-lg"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-14 h-14 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-netflix-red transition-colors">
                      {program.program_name}
                    </h3>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2 text-netflix-lightGray">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm">4 years</span>
                      </div>
                      <div className="flex items-center space-x-2 bg-amber-500/20 text-amber-400 px-3 py-1.5 rounded-md">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-semibold">{program.total_credits_required}</span>
                        <span className="text-xs">credits</span>
                      </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="mb-6">
                      <div className="flex justify-between text-xs text-netflix-lightGray mb-2">
                        <span>Program Progress</span>
                        <span>0%</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-0 bg-gradient-to-r from-netflix-red to-red-600 rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex space-x-2 pt-4 border-t border-white/10">
                      <a
                        href={`/programs/${program.id}`}
                        className="flex-1 text-center px-4 py-2.5 rounded-md text-sm font-medium bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:bg-gradient-to-r from-blue-600 to-cyan-500Dark transition-colors"
                      >
                        View Details
                      </a>
                      <a
                        href={`/programs/${program.id}/requirements`}
                        className="flex-1 text-center px-4 py-2.5 rounded-md text-sm font-medium bg-white/10 text-white hover:bg-white/20 transition-colors"
                      >
                        Requirements
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-dark py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-netflix-lightGray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No programs available</h3>
              <p className="text-netflix-lightGray">
                Degree programs define the academic pathways available to students. Programs will appear here once configured.
              </p>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="card-dark">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-1 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 mr-3 rounded-full"></span>
                About Degree Programs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <InfoCard 
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                  title="Credit Requirements"
                  description="Each program specifies the total credit hours needed for graduation"
                />
                <InfoCard 
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                  }
                  title="Course Requirements"
                  description="Required courses and electives that form the curriculum"
                />
                <InfoCard 
                  icon={
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  title="Prerequisites"
                  description="Course dependencies ensure proper academic progression"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="flex items-start space-x-4 p-5 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300">
      <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500/20 text-netflix-red flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-white">{title}</h4>
        <p className="text-netflix-lightGray text-sm mt-1">{description}</p>
      </div>
    </div>
  );
}
