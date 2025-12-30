import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Calendar, Clock, ChevronRight } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { formatDate, formatRelativeDate, getCommunicationIcon, generateInitials, getAvatarColor } from '../utils/helpers';
import { CommunicationType, Communication, Student } from '../types';

interface CommunicationWithStudent {
  communication: Communication;
  student: Student;
}

export function Communications() {
  const { students } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<CommunicationType | 'all'>('all');
  const [filterDirection, setFilterDirection] = useState<'all' | 'inbound' | 'outbound'>('all');
  
  // Flatten all communications with student info
  const allCommunications: CommunicationWithStudent[] = useMemo(() => {
    return students
      .flatMap(student => 
        student.communications.map(comm => ({ communication: comm, student }))
      )
      .sort((a, b) => new Date(b.communication.date).getTime() - new Date(a.communication.date).getTime());
  }, [students]);
  
  // Filter communications
  const filteredCommunications = useMemo(() => {
    return allCommunications.filter(({ communication, student }) => {
      // Type filter
      if (filterType !== 'all' && communication.type !== filterType) return false;
      
      // Direction filter
      if (filterDirection !== 'all' && communication.direction !== filterDirection) return false;
      
      // Search filter
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        const studentName = `${student.firstName} ${student.lastName}`.toLowerCase();
        const subject = communication.subject.toLowerCase();
        const summary = communication.summary.toLowerCase();
        const participants = communication.participants.join(' ').toLowerCase();
        
        return studentName.includes(term) || 
               subject.includes(term) || 
               summary.includes(term) ||
               participants.includes(term);
      }
      
      return true;
    });
  }, [allCommunications, filterType, filterDirection, searchTerm]);
  
  // Group by date
  const groupedCommunications = useMemo(() => {
    const groups: Record<string, CommunicationWithStudent[]> = {};
    
    filteredCommunications.forEach(item => {
      const date = item.communication.date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(item);
    });
    
    return Object.entries(groups).sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime());
  }, [filteredCommunications]);
  
  const types: CommunicationType[] = ['email', 'phone', 'meeting', 'note', 'text'];
  
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-ink mb-2">Communications</h1>
        <p className="text-slate">
          {filteredCommunications.length} communications across {students.length} students
        </p>
      </div>
      
      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-soft p-4 mb-6">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone" />
            <input
              type="text"
              placeholder="Search by name, subject, or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-pearl rounded-xl text-ink placeholder:text-stone focus:outline-none focus:ring-2 focus:ring-sage/50"
            />
          </div>
          
          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate">Type:</span>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as CommunicationType | 'all')}
              className="px-3 py-2 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
            >
              <option value="all">All Types</option>
              {types.map(type => (
                <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>
          </div>
          
          {/* Direction Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate">Direction:</span>
            <select
              value={filterDirection}
              onChange={(e) => setFilterDirection(e.target.value as 'all' | 'inbound' | 'outbound')}
              className="px-3 py-2 bg-pearl rounded-xl text-ink focus:outline-none focus:ring-2 focus:ring-sage/50"
            >
              <option value="all">All</option>
              <option value="outbound">Outbound</option>
              <option value="inbound">Inbound</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Communications Timeline */}
      {filteredCommunications.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-soft p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-pearl mx-auto mb-4 flex items-center justify-center">
            <Search className="w-8 h-8 text-stone" />
          </div>
          <h3 className="font-display font-semibold text-ink text-lg mb-2">No communications found</h3>
          <p className="text-slate">Try adjusting your filters or search term</p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedCommunications.map(([date, items]) => (
            <div key={date}>
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="w-4 h-4 text-stone" />
                <h3 className="text-sm font-medium text-slate">{formatDate(date)}</h3>
                <div className="flex-1 h-px bg-pearl" />
              </div>
              
              <div className="space-y-3">
                {items.map(({ communication, student }) => {
                  const initials = generateInitials(student.firstName, student.lastName);
                  const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
                  
                  return (
                    <Link
                      key={communication.id}
                      to={`/students/${student.id}`}
                      className="block bg-white rounded-xl shadow-soft p-4 hover:shadow-card transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        {/* Student Avatar */}
                        <div className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center text-white font-semibold text-sm shrink-0`}>
                          {initials}
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{getCommunicationIcon(communication.type)}</span>
                            <span className="font-medium text-ink">{communication.subject}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs ${
                              communication.direction === 'outbound' 
                                ? 'bg-sage/10 text-sage' 
                                : 'bg-info/10 text-info'
                            }`}>
                              {communication.direction}
                            </span>
                            {communication.followUpNeeded && (
                              <span className="px-2 py-0.5 rounded-full text-xs bg-amber/10 text-amber-dark flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Follow-up
                              </span>
                            )}
                          </div>
                          
                          <p className="text-sm text-slate line-clamp-2 mb-2">
                            {communication.summary}
                          </p>
                          
                          <div className="flex items-center gap-3 text-xs text-stone">
                            <span className="font-medium text-ink">
                              {student.firstName} {student.lastName}
                            </span>
                            <span>•</span>
                            <span>With: {communication.participants.join(', ')}</span>
                            {communication.tags && communication.tags.length > 0 && (
                              <>
                                <span>•</span>
                                <div className="flex gap-1">
                                  {communication.tags.slice(0, 3).map((tag, i) => (
                                    <span key={i} className="px-2 py-0.5 rounded bg-pearl">{tag}</span>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                        
                        <ChevronRight className="w-5 h-5 text-stone shrink-0" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Stats Summary */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
        {types.map(type => {
          const count = allCommunications.filter(c => c.communication.type === type).length;
          return (
            <div key={type} className="bg-white rounded-xl shadow-soft p-4 text-center">
              <span className="text-2xl mb-1 block">{getCommunicationIcon(type)}</span>
              <p className="text-2xl font-bold text-ink">{count}</p>
              <p className="text-xs text-stone capitalize">{type}s</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

