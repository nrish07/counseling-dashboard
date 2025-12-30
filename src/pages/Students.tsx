import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Filter, Grid3X3, List } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { StudentCard } from '../components/StudentCard';
import { GradeLevel, StudentStatus } from '../types';
import { getGradeLabel, getStatusLabel } from '../utils/helpers';

export function Students() {
  const { students, filterOptions, setFilterOptions, getFilteredStudents } = useStore();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const filteredStudents = getFilteredStudents();
  
  const grades: GradeLevel[] = [9, 10, 11, 12];
  const statuses: StudentStatus[] = ['on-track', 'needs-attention', 'urgent', 'completed'];
  
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink mb-2">Students</h1>
          <p className="text-slate">
            {filteredStudents.length} of {students.length} students
          </p>
        </div>
        <Link
          to="/students/new"
          className="flex items-center gap-2 px-5 py-3 bg-sage hover:bg-sage-dark text-white rounded-xl font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Student
        </Link>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-soft p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone" />
            <input
              type="text"
              placeholder="Search by name or school..."
              value={filterOptions.searchTerm || ''}
              onChange={(e) => setFilterOptions({ ...filterOptions, searchTerm: e.target.value })}
              className="w-full pl-12 pr-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
            />
          </div>
          
          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-colors ${
              showFilters || filterOptions.grade || filterOptions.status
                ? 'bg-sage text-white'
                : 'bg-pearl text-slate hover:bg-pearl/70'
            }`}
          >
            <Filter className="w-5 h-5" />
            Filters
            {(filterOptions.grade || filterOptions.status) && (
              <span className="w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                {(filterOptions.grade ? 1 : 0) + (filterOptions.status ? 1 : 0)}
              </span>
            )}
          </button>
          
          {/* View Mode */}
          <div className="flex bg-pearl rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-white shadow-sm text-ink' : 'text-stone'
              }`}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-white shadow-sm text-ink' : 'text-stone'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Expanded Filters */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-pearl flex flex-wrap gap-4 animate-fade-in">
            {/* Grade Filter */}
            <div>
              <label className="block text-xs font-medium text-slate mb-2 uppercase tracking-wider">
                Grade Level
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterOptions({ ...filterOptions, grade: undefined })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    !filterOptions.grade ? 'bg-ink text-white' : 'bg-pearl text-slate hover:bg-pearl/70'
                  }`}
                >
                  All
                </button>
                {grades.map(grade => (
                  <button
                    key={grade}
                    onClick={() => setFilterOptions({ ...filterOptions, grade })}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filterOptions.grade === grade ? 'bg-ink text-white' : 'bg-pearl text-slate hover:bg-pearl/70'
                    }`}
                  >
                    {getGradeLabel(grade)}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Status Filter */}
            <div>
              <label className="block text-xs font-medium text-slate mb-2 uppercase tracking-wider">
                Status
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterOptions({ ...filterOptions, status: undefined })}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    !filterOptions.status ? 'bg-ink text-white' : 'bg-pearl text-slate hover:bg-pearl/70'
                  }`}
                >
                  All
                </button>
                {statuses.map(status => (
                  <button
                    key={status}
                    onClick={() => setFilterOptions({ ...filterOptions, status })}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filterOptions.status === status ? 'bg-ink text-white' : 'bg-pearl text-slate hover:bg-pearl/70'
                    }`}
                  >
                    {getStatusLabel(status)}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Clear Filters */}
            {(filterOptions.grade || filterOptions.status || filterOptions.searchTerm) && (
              <button
                onClick={() => setFilterOptions({})}
                className="self-end text-sm text-coral hover:text-coral/80 font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Students List */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-soft p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-pearl mx-auto mb-4 flex items-center justify-center">
            <Search className="w-8 h-8 text-stone" />
          </div>
          <h3 className="font-display font-semibold text-ink text-lg mb-2">No students found</h3>
          <p className="text-slate mb-6">Try adjusting your filters or search term</p>
          <button
            onClick={() => setFilterOptions({})}
            className="px-6 py-2 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-colors"
          >
            Clear filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredStudents.map((student, index) => (
            <div 
              key={student.id} 
              className={`animate-fade-in stagger-${Math.min(index + 1, 5)}`}
              style={{ opacity: 0 }}
            >
              <StudentCard student={student} />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pearl">
                <th className="text-left px-6 py-4 text-xs font-medium text-slate uppercase tracking-wider">Student</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-slate uppercase tracking-wider">Grade</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-slate uppercase tracking-wider">School</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-slate uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-slate uppercase tracking-wider">GPA</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-slate uppercase tracking-wider">Last Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pearl">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-pearl/30 transition-colors">
                  <td className="px-6 py-4">
                    <Link to={`/students/${student.id}`} className="font-medium text-ink hover:text-sage">
                      {student.firstName} {student.lastName}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-slate">{getGradeLabel(student.gradeLevel)}</td>
                  <td className="px-6 py-4 text-slate">{student.school}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      student.status === 'on-track' ? 'bg-sage/10 text-sage' :
                      student.status === 'needs-attention' ? 'bg-amber/10 text-amber-dark' :
                      student.status === 'urgent' ? 'bg-coral/10 text-coral' :
                      'bg-slate/10 text-slate'
                    }`}>
                      {getStatusLabel(student.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate">{student.gpa || '—'}</td>
                  <td className="px-6 py-4 text-slate text-sm">
                    {student.lastTouchpoint ? new Date(student.lastTouchpoint).toLocaleDateString() : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

