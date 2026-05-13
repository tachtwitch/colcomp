'use client';

import Navbar from '@/components/Navbar';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  term_id: string;
  status: 'enrolled' | 'completed' | 'dropped';
}

export default function EnrollmentsPage() {
  const { data: enrollments } = useSWR<Enrollment[]>(
    `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}/enrollments`,
    fetcher
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="badge-success badge-netflix">
            <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Completed
          </span>
        );
      case 'dropped':
        return (
          <span className="badge-danger badge-netflix">
            <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Dropped
          </span>
        );
      default:
        return (
          <span className="badge-info badge-netflix">
            <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Enrolled
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      <Navbar />
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
                Enrollments
              </h1>
              <p className="text-netflix-lightGray">Track student course registrations and progress</p>
            </div>
            <button className="btn-primary">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Enrollment</span>
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-slide-up">
          <StatBox 
            label="Total Enrollments" 
            value={enrollments?.length || 0}
            color="from-blue-600 to-blue-800"
          />
          <StatBox 
            label="Completed" 
            value={enrollments?.filter(e => e.status === 'completed').length || 0}
            color="from-emerald-600 to-emerald-800"
          />
          <StatBox 
            label="Currently Enrolled" 
            value={enrollments?.filter(e => e.status === 'enrolled').length || 0}
            color="from-amber-600 to-amber-800"
          />
        </div>

        {/* Enrollments Table */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {enrollments && enrollments.length > 0 ? (
            <div className="table-dark">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="table-header-dark">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Course
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Term
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {enrollments.map((enrollment) => (
                      <tr key={enrollment.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white font-bold text-sm">
                              {enrollment.student_id.charAt(0).toUpperCase()}
                            </div>
                            <div className="ml-4">
                              <div className="text-white font-medium">{enrollment.student_id}</div>
                              <div className="text-xs text-netflix-lightGray">Student</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-white mr-3">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                              </svg>
                            </div>
                            <div>
                              <div className="text-white font-medium">{enrollment.course_id}</div>
                              <div className="text-xs text-netflix-lightGray">Course</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center text-sm text-netflix-lightGray">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {enrollment.term_id}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(enrollment.status)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end space-x-2">
                            <a 
                              href={`/enrollments/${enrollment.id}`}
                              className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:bg-gradient-to-r from-blue-600 to-cyan-500Dark transition-colors"
                            >
                              View
                            </a>
                            {enrollment.status === 'enrolled' && (
                              <a 
                                href={`/enrollments/${enrollment.id}/complete`}
                                className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                              >
                                Complete
                              </a>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="table-dark py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-netflix-lightGray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No enrollments found</h3>
              <p className="text-netflix-lightGray">Student course registrations will appear here</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="card-dark p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-netflix-lightGray text-sm font-medium mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
