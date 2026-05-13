'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import useSWR from 'swr';
import { Student } from '../../lib/type';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function StudentsPage() {
  const { data: students, mutate } = useSWR<Student[]>(
    '/api/students',
    fetcher
  );

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    matric_number: '',
    program_id: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}/students`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      );
      if (res.ok) {
        mutate();
        setShowForm(false);
        setFormData({ name: '', matric_number: '', program_id: '' });
      }
    } catch (error) {
      console.error('Failed to create student:', error);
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
                Students
              </h1>
              <p className="text-netflix-lightGray">Manage student records and enrollments</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>{showForm ? 'Cancel' : 'Add Student'}</span>
            </button>
          </div>
        </div>

        {/* Add Student Form */}
        {showForm && (
          <div className="mb-8 animate-slide-up">
            <div className="card-dark max-w-2xl">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <span className="w-1 h-8 bg-netflix-red mr-3 rounded-full"></span>
                  New Student Registration
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-netflix-lightGray mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter student's full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="input-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-netflix-lightGray mb-2">Matriculation Number</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., CS/2024/001"
                      value={formData.matric_number}
                      onChange={(e) => setFormData({ ...formData, matric_number: e.target.value })}
                      className="input-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-netflix-lightGray mb-2">Degree Program</label>
                    <select
                      value={formData.program_id}
                      onChange={(e) => setFormData({ ...formData, program_id: e.target.value })}
                      className="select-dark"
                    >
                      <option value="">Select a program</option>
                    </select>
                  </div>
                  <div className="pt-4">
                    <button type="submit" className="w-full btn-primary">
                      Create Student Record
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Students Grid/Table */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {students && students.length > 0 ? (
            <div className="table-dark">
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="table-header-dark">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Matric Number
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Credits
                      </th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-netflix-lightGray uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-glow-blue transition-all duration-300">
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="ml-4">
                              <div className="text-white font-medium">{student.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-white/10 text-white">
                            {student.matric_number}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden mr-3">
                              <div 
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                                style={{ width: `${Math.min((student.current_total_units / 150) * 100, 100)}%` }}
                              ></div>
                            </div>
                            <span className="text-white font-medium">{student.current_total_units}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end space-x-2">
                            <a 
                              href={`/dashboard/students/${student.matric_number}`} 
                              className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 shadow-md hover:shadow-glow-blue"
                            >
                              View
                            </a>
                            <a 
                              href={`/dashboard/students/${student.matric_number}/enroll`} 
                              className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium bg-white/10 text-white hover:bg-white/20 transition-colors"
                            >
                              Enroll
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="card-dark py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-netflix-lightGray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No students yet</h3>
              <p className="text-netflix-lightGray mb-6">Add your first student to get started</p>
              <button onClick={() => setShowForm(true)} className="btn-primary mx-auto">
                Add Student
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
