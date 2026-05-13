'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import useSWR from 'swr';
import { Course, Student } from '@/app/lib/type';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface EnrollmentResult {
  success: boolean;
  message: string;
  course_id: string;
}

export default function EnrollStudentPage() {
  const {slug} = useParams();
  const router = useRouter();
  const studentId = slug as string;
  
  console.log('StudentId from slug: ', studentId); // Debug log to check slug value
  
  const { data: student } = useSWR<Student>(
    `http://localhost:3000/api/student?id=${studentId}`,
    fetcher
  );

  const { data: courses } = useSWR<Course[]>('/api/courses', fetcher);

  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState<EnrollmentResult[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState('');
  const [filterSemester, setFilterSemester] = useState('');

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

  const toggleCourse = (courseId: string) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const filteredCourses = (courses || []).filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.course_code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = filterLevel ? course.level === parseInt(filterLevel) : true;
    const matchesSemester = filterSemester ? course.offered_in_semester === filterSemester : true;
    return matchesSearch && matchesLevel && matchesSemester;
  });

  const totalUnits = selectedCourses.reduce((sum, id) => {
    const course = courses?.find((c) => c.id === id);
    return sum + (course?.credit_value || 0);
  }, 0);

  const handleEnroll = async () => {
    if (selectedCourses.length === 0) return;
    setSubmitting(true);

    const enrollmentResults: EnrollmentResult[] = [];

    for (const courseId of selectedCourses) {
      try {
        const res = await fetch(`${API_BASE}/enrollments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ student_id: studentId, course_id: courseId }),
        });
        const data = await res.json();
        enrollmentResults.push({
          success: res.ok,
          message: res.ok ? 'Enrolled successfully' : data.message || 'Enrollment failed',
          course_id: courseId,
        });
      } catch {
        enrollmentResults.push({
          success: false,
          message: 'Network error',
          course_id: courseId,
        });
      }
    }

    setResults(enrollmentResults);
    setSubmitted(true);
    setSubmitting(false);
  };

  const successCount = results.filter((r) => r.success).length;
  const failCount = results.filter((r) => !r.success).length;
  
  console.log(`Student Info: ${student}`)
  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      <Navbar />

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-netflix-lightGray mb-8 animate-fade-in">
          <a href="/students" className="hover:text-white transition-colors">Students</a>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <a href={`/students?id=${studentId}`} className="hover:text-white transition-colors">
            {student?.name || 'Student'}
          </a>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-white font-medium">Enroll</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
                Course Enrollment
              </h1>
              <p className="text-netflix-lightGray">
                Select courses to enroll{' '}
                {student && (
                  <span className="text-blue-400 font-semibold">{student.name}</span>
                )}{' '}
                in for this semester
              </p>
            </div>

            {/* Student Info Card */}
            {student && (
              <div className="card-glass px-6 py-4 flex items-center space-x-4 min-w-[260px]">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0">
                  {/*{student.name.charAt(0).toUpperCase()}*/}
                </div>
                <div>
                  <p className="text-white text-2xl font-semibold">{student.name}</p>
                  <p className="text-netflix-lightGray text-sm">{student.matric_number}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <span className="text-xs text-cyan-400 font-medium">{student.current_total_units}</span>
                    <span className="text-xs text-netflix-lightGray">/ 150 units completed</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Submission Results */}
        {submitted && (
          <div className="mb-8 animate-slide-up">
            <div className="card-glass p-6 border border-white/10 rounded-xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${successCount > 0 ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                  {successCount > 0 ? (
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Enrollment Complete</h3>
                  <p className="text-netflix-lightGray text-sm">
                    {successCount} enrolled successfully
                    {failCount > 0 && `, ${failCount} failed`}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {results.map((result) => {
                  const course = courses?.find((c) => c.id === result.course_id);
                  return (
                    <div
                      key={result.course_id}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg ${
                        result.success ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`w-2 h-2 rounded-full ${result.success ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                        <span className="text-white font-medium text-sm">{course?.course_code} — {course?.title}</span>
                      </div>
                      <span className={`text-xs font-semibold ${result.success ? 'text-emerald-400' : 'text-red-400'}`}>
                        {result.message}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => router.push(`/students/${studentId}`)}
                  className="btn-primary"
                >
                  View Student Profile
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setResults([]);
                    setSelectedCourses([]);
                  }}
                  className="btn-secondary"
                >
                  Enroll More
                </button>
              </div>
            </div>
          </div>
        )}

        {!submitted && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Course Selection — left 2/3 */}
            <div className="lg:col-span-2 space-y-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>

              {/* Filters */}
              <div className="card-glass p-4 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Search */}
                  <div className="sm:col-span-1 relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-netflix-lightGray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="input-dark pl-9 text-sm"
                    />
                  </div>

                  {/* Level filter */}
                  <select
                    value={filterLevel}
                    onChange={(e) => setFilterLevel(e.target.value)}
                    className="select-dark text-sm"
                  >
                    <option value="">All Levels</option>
                    <option value="100">100 Level</option>
                    <option value="200">200 Level</option>
                    <option value="300">300 Level</option>
                    <option value="400">400 Level</option>
                    <option value="500">500 Level</option>
                  </select>

                  {/* Semester filter */}
                  <select
                    value={filterSemester}
                    onChange={(e) => setFilterSemester(e.target.value)}
                    className="select-dark text-sm"
                  >
                    <option value="">All Semesters</option>
                    <option value="First">First Semester</option>
                    <option value="Second">Second Semester</option>
                  </select>
                </div>
              </div>

              {/* Course List */}
              {filteredCourses.length > 0 ? (
                <div className="space-y-3">
                  {filteredCourses.map((course) => {
                    const isSelected = selectedCourses.includes(course.id);
                    return (
                      <button
                        key={course.id}
                        onClick={() => toggleCourse(course.id)}
                        className={`w-full text-left rounded-xl border transition-all duration-300 p-5 group relative overflow-hidden
                          ${isSelected
                            ? 'bg-blue-600/15 border-blue-500/50 shadow-ocean-glow'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                          }`}
                      >
                        {/* Selected glow */}
                        {isSelected && (
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 pointer-events-none" />
                        )}

                        <div className="relative z-10 flex items-start justify-between gap-4">
                          <div className="flex items-start space-x-4">
                            {/* Checkbox */}
                            <div className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                              isSelected ? 'bg-gradient-to-br from-blue-500 to-cyan-500 border-transparent' : 'border-white/30'
                            }`}>
                              {isSelected && (
                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              )}
                            </div>

                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className={`text-sm font-mono font-bold ${isSelected ? 'text-cyan-400' : 'text-blue-400'}`}>
                                  {course.course_code}
                                </span>
                                <span className="badge-netflix badge-info text-[10px] px-2">{course.level} Level</span>
                                <span className="badge-netflix bg-white/10 text-white text-[10px] px-2">{course.offered_in_semester}</span>
                              </div>
                              <p className={`font-semibold transition-colors ${isSelected ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                                {course.title}
                              </p>
                              {course.prerequisites && course.prerequisites.length > 0 && (
                                <p className="text-xs text-netflix-lightGray mt-1">
                                  Prerequisite: {course.prerequisites.join(', ')}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Units badge */}
                          <div className={`flex-shrink-0 text-center px-3 py-2 rounded-lg ${
                            isSelected ? 'bg-blue-500/30' : 'bg-white/10'
                          }`}>
                            <p className={`text-lg font-black ${isSelected ? 'text-cyan-400' : 'text-white'}`}>
                              {course.credit_value}
                            </p>
                            <p className="text-xs text-netflix-lightGray">units</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="card-dark py-16 text-center rounded-xl">
                  <svg className="w-12 h-12 text-netflix-lightGray mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <p className="text-white font-semibold mb-1">No courses found</p>
                  <p className="text-netflix-lightGray text-sm">Try adjusting your filters</p>
                </div>
              )}
            </div>

            {/* Enrollment Summary — right 1/3 */}
            <div className="lg:col-span-1 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="sticky top-28 space-y-4">

                {/* Summary Card */}
                <div className="card-glass rounded-xl p-6 border border-white/10">
                  <h3 className="text-white font-bold text-lg mb-5 flex items-center space-x-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Enrollment Summary</span>
                  </h3>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <p className="text-2xl font-black text-white">{selectedCourses.length}</p>
                      <p className="text-xs text-netflix-lightGray mt-0.5">Courses</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 text-center">
                      <p className="text-2xl font-black text-gradient">{totalUnits}</p>
                      <p className="text-xs text-netflix-lightGray mt-0.5">Total Units</p>
                    </div>
                  </div>

                  {/* Unit load indicator */}
                  <div className="mb-5">
                    <div className="flex justify-between text-xs text-netflix-lightGray mb-2">
                      <span>Unit Load</span>
                      <span className={totalUnits > 24 ? 'text-red-400' : totalUnits > 18 ? 'text-amber-400' : 'text-emerald-400'}>
                        {totalUnits > 24 ? 'Overloaded' : totalUnits > 18 ? 'Heavy' : totalUnits > 0 ? 'Normal' : 'Empty'}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          totalUnits > 24
                            ? 'bg-red-500'
                            : totalUnits > 18
                            ? 'bg-amber-500'
                            : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                        }`}
                        style={{ width: `${Math.min((totalUnits / 30) * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-netflix-lightGray mt-1.5">Recommended: 15–24 units/semester</p>
                  </div>

                  {/* Selected courses list */}
                  {selectedCourses.length > 0 ? (
                    <div className="space-y-2 mb-5 max-h-52 overflow-y-auto pr-1">
                      {selectedCourses.map((id) => {
                        const course = courses?.find((c) => c.id === id);
                        if (!course) return null;
                        return (
                          <div key={id} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                            <div className="flex items-center space-x-2 min-w-0">
                              <span className="text-cyan-400 text-xs font-mono font-bold flex-shrink-0">{course.course_code}</span>
                              <span className="text-white text-xs truncate">{course.title}</span>
                            </div>
                            <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                              <span className="text-white text-xs font-semibold">{course.credit_value} units</span>
                              <button
                                onClick={(e) => { e.stopPropagation(); toggleCourse(id); }}
                                className="text-netflix-lightGray hover:text-red-400 transition-colors"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-6 mb-5">
                      <p className="text-netflix-lightGray text-sm">No courses selected</p>
                      <p className="text-netflix-lightGray/60 text-xs mt-1">Click courses on the left to add them</p>
                    </div>
                  )}

                  {/* Enroll button */}
                  <button
                    onClick={handleEnroll}
                    disabled={selectedCourses.length === 0 || submitting}
                    className={`w-full btn-primary justify-center ${
                      selectedCourses.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {submitting ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        <span>Enrolling...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Confirm Enrollment</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => router.back()}
                    className="w-full btn-ghost mt-2 justify-center text-sm"
                  >
                    Cancel
                  </button>
                </div>

                {/* Warning card if overloaded */}
                {totalUnits > 24 && (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 animate-slide-up">
                    <div className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                      </svg>
                      <div>
                        <p className="text-red-400 font-semibold text-sm">Unit Overload</p>
                        <p className="text-red-300/70 text-xs mt-0.5">
                          {totalUnits} units exceeds the 24-unit semester cap. Consider removing some courses.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}