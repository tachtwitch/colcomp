'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface Course {
  id: string;
  course_code: string;
  title: string;
  credit_value: number;
  offered_in_term: string | null;
  prerequisites: string[];
}

export default function CoursesPage() {
  const { data: courses, mutate } = useSWR<Course[]>(
    'http://localhost:3000/api/courses',
    fetcher
  );

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    course_code: '',
    title: '',
    credit_value: 3,
    offered_in_term: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'}/courses`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            credit_value: Number(formData.credit_value),
            prerequisites: [],
          }),
        }
      );
      if (res.ok) {
        mutate();
        setShowForm(false);
        setFormData({ course_code: '', title: '', credit_value: 3, offered_in_term: '' });
      }
    } catch (error) {
      console.error('Failed to create course:', error);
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
                Courses
              </h1>
              <p className="text-netflix-lightGray">Browse and manage course offerings</p>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-primary"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>{showForm ? 'Cancel' : 'Add Course'}</span>
            </button>
          </div>
        </div>

        {/* Add Course Form */}
        {showForm && (
          <div className="mb-8 animate-slide-up">
            <div className="card-dark max-w-2xl">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <span className="w-1 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 mr-3 rounded-full"></span>
                  Create New Course
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-netflix-lightGray mb-2">Course Code</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., CS101"
                        value={formData.course_code}
                        onChange={(e) => setFormData({ ...formData, course_code: e.target.value })}
                        className="input-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-netflix-lightGray mb-2">Credit Value</label>
                      <input
                        type="number"
                        required
                        min="1"
                        max="6"
                        value={formData.credit_value}
                        onChange={(e) => setFormData({ ...formData, credit_value: Number(e.target.value) })}
                        className="input-dark"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-netflix-lightGray mb-2">Course Title</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter the full course title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="input-dark"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-netflix-lightGray mb-2">Offered In Term</label>
                    <select
                      value={formData.offered_in_term}
                      onChange={(e) => setFormData({ ...formData, offered_in_term: e.target.value })}
                      className="select-dark"
                    >
                      <option value="">First Semester (Harmattan)</option>
                      <option value="Fall">Second Semester (Rain)</option>
                      <option value="Summer">Summer (Extension)</option>
                    </select>
                  </div>
                  <div className="pt-4">
                    <button type="submit" className="w-full btn-primary">
                      Create Course
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Courses Grid */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {courses && courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course, index) => (
                <div 
                  key={course.id} 
                  className="card-dark group cursor-pointer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <div>
                          <span className="text-sm font-bold text-netflix-red bg-gradient-to-r from-blue-600 to-cyan-500/20 px-3 py-1 rounded-md">
                            {course.course_code}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 bg-amber-500/20 text-amber-400 px-3 py-1.5 rounded-md">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-semibold">{course.credit_value}</span>
                        <span className="text-xs">cr</span>
                      </div>
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-netflix-red transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    
                    {/* Term info */}
                    {course.offered_in_term && (
                      <div className="flex items-center text-sm text-netflix-lightGray mb-4">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Offered: <span className="text-white ml-1">{course.offered_in_term}</span>
                      </div>
                    )}
                    
                    {/* Prerequisites */}
                    {course.prerequisites.length > 0 && (
                      <div className="mb-4 pt-4 border-t border-white/10">
                        <div className="flex items-center text-xs text-netflix-lightGray mb-2">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Prerequisites:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {course.prerequisites.map((prereq, idx) => (
                            <span key={idx} className="text-xs bg-white/10 text-white px-2 py-1 rounded">
                              {prereq}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Actions */}
                    <div className="flex space-x-2 pt-4 border-t border-white/10">
                      <a 
                        href={`/courses/${course.id}`}
                        className="flex-1 text-center px-4 py-2.5 rounded-md text-sm font-medium bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:bg-gradient-to-r from-blue-600 to-cyan-500Dark transition-colors"
                      >
                        View Details
                      </a>
                      <a 
                        href={`/courses/${course.id}/edit`}
                        className="flex-1 text-center px-4 py-2.5 rounded-md text-sm font-medium bg-white/10 text-white hover:bg-white/20 transition-colors"
                      >
                        Edit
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No courses yet</h3>
              <p className="text-netflix-lightGray mb-6 max-w-md mx-auto">
                Get started by adding your first course. Define course codes, titles, credit values, and prerequisites.
              </p>
              <button onClick={() => setShowForm(true)} className="btn-primary mx-auto">
                Add Course
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
