import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Calendar as CalendarIcon,
  Clock,
  AlertCircle
} from 'lucide-react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  addMonths, 
  subMonths,
  isSameMonth,
  isSameDay,
  addDays,
  parseISO
} from 'date-fns';
import { useStore } from '../hooks/useStore';
import { generateInitials, getAvatarColor, getPriorityColor } from '../utils/helpers';

export function Calendar() {
  const { students } = useStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  // Get all events (meetings, deadlines, follow-ups)
  const events = useMemo(() => {
    const allEvents: Array<{
      date: string;
      type: 'meeting' | 'deadline' | 'followup';
      title: string;
      student: typeof students[0];
      priority?: string;
    }> = [];
    
    students.forEach(student => {
      // Next meeting
      if (student.nextMeeting) {
        allEvents.push({
          date: student.nextMeeting,
          type: 'meeting',
          title: `Meeting with ${student.firstName}`,
          student,
        });
      }
      
      // Deadlines from missing items
      student.missingItems
        .filter(item => !item.resolved && item.dueDate)
        .forEach(item => {
          allEvents.push({
            date: item.dueDate!,
            type: 'deadline',
            title: item.item,
            student,
            priority: item.priority,
          });
        });
      
      // Follow-ups
      student.communications
        .filter(comm => comm.followUpNeeded && comm.followUpDate)
        .forEach(comm => {
          allEvents.push({
            date: comm.followUpDate!,
            type: 'followup',
            title: `Follow up: ${comm.subject}`,
            student,
          });
        });
      
      // College deadlines
      student.colleges
        .filter(c => c.applicationStatus === 'in-progress' || c.applicationStatus === 'not-started')
        .forEach(college => {
          allEvents.push({
            date: college.deadline,
            type: 'deadline',
            title: `${college.name} ${college.applicationType} deadline`,
            student,
            priority: 'high',
          });
        });
    });
    
    return allEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [students]);
  
  // Generate calendar days
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    
    const days: Date[] = [];
    let day = startDate;
    
    while (day <= endDate) {
      days.push(day);
      day = addDays(day, 1);
    }
    
    return days;
  }, [currentMonth]);
  
  // Get events for a specific date
  const getEventsForDate = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return events.filter(e => e.date === dateStr);
  };
  
  // Get events for selected date
  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];
  
  // Upcoming events (next 7 days)
  const upcomingEvents = useMemo(() => {
    const today = new Date();
    const nextWeek = addDays(today, 7);
    
    return events.filter(e => {
      const eventDate = parseISO(e.date);
      return eventDate >= today && eventDate <= nextWeek;
    });
  }, [events]);
  
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink mb-2">Calendar</h1>
          <p className="text-slate">
            Meetings, deadlines, and follow-ups
          </p>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 bg-sage hover:bg-sage-dark text-white rounded-xl font-medium transition-colors">
          <Plus className="w-5 h-5" />
          Add Event
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-soft p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-2 hover:bg-pearl rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate" />
            </button>
            <h2 className="font-display font-semibold text-xl text-ink">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-2 hover:bg-pearl rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-slate" />
            </button>
          </div>
          
          {/* Day Headers */}
          <div className="grid grid-cols-7 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center text-xs font-medium text-stone uppercase tracking-wider py-2">
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              const dayEvents = getEventsForDate(day);
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isToday = isSameDay(day, new Date());
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              
              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(day)}
                  className={`min-h-24 p-2 rounded-xl text-left transition-colors ${
                    isSelected
                      ? 'bg-sage/10 ring-2 ring-sage'
                      : isToday
                      ? 'bg-amber/10'
                      : 'hover:bg-pearl/50'
                  } ${!isCurrentMonth ? 'opacity-40' : ''}`}
                >
                  <span className={`inline-flex w-7 h-7 items-center justify-center rounded-full text-sm font-medium ${
                    isToday ? 'bg-amber text-white' : 'text-ink'
                  }`}>
                    {format(day, 'd')}
                  </span>
                  
                  {/* Event indicators */}
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 3).map((event, i) => (
                      <div
                        key={i}
                        className={`text-xs px-1.5 py-0.5 rounded truncate ${
                          event.type === 'meeting'
                            ? 'bg-sage/20 text-sage-dark'
                            : event.type === 'deadline'
                            ? 'bg-coral/20 text-coral'
                            : 'bg-amber/20 text-amber-dark'
                        }`}
                      >
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-stone px-1.5">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Selected Date Events */}
          {selectedDate && (
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="p-5 border-b border-pearl">
                <h3 className="font-display font-semibold text-ink">
                  {format(selectedDate, 'MMMM d, yyyy')}
                </h3>
                <p className="text-xs text-stone">{selectedDateEvents.length} events</p>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {selectedDateEvents.length === 0 ? (
                  <div className="p-6 text-center">
                    <CalendarIcon className="w-10 h-10 text-stone mx-auto mb-2" />
                    <p className="text-sm text-slate">No events on this day</p>
                  </div>
                ) : (
                  <div className="divide-y divide-pearl">
                    {selectedDateEvents.map((event, i) => {
                      const initials = generateInitials(event.student.firstName, event.student.lastName);
                      const avatarColor = getAvatarColor(`${event.student.firstName}${event.student.lastName}`);
                      
                      return (
                        <Link
                          key={i}
                          to={`/students/${event.student.id}`}
                          className="flex items-start gap-3 p-4 hover:bg-pearl/30 transition-colors"
                        >
                          <div className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center text-white font-semibold text-xs shrink-0`}>
                            {initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`w-2 h-2 rounded-full ${
                                event.type === 'meeting' ? 'bg-sage' :
                                event.type === 'deadline' ? 'bg-coral' : 'bg-amber'
                              }`} />
                              <span className="text-xs text-stone capitalize">{event.type}</span>
                              {event.priority && (
                                <span className={`px-1.5 py-0.5 rounded text-xs ${getPriorityColor(event.priority as any)}`}>
                                  {event.priority}
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-medium text-ink truncate">{event.title}</p>
                            <p className="text-xs text-stone">{event.student.firstName} {event.student.lastName}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Upcoming Events */}
          <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
            <div className="p-5 border-b border-pearl">
              <h3 className="font-display font-semibold text-ink">Upcoming This Week</h3>
              <p className="text-xs text-stone">{upcomingEvents.length} events</p>
            </div>
            <div className="max-h-96 overflow-y-auto divide-y divide-pearl">
              {upcomingEvents.length === 0 ? (
                <div className="p-6 text-center">
                  <Clock className="w-10 h-10 text-stone mx-auto mb-2" />
                  <p className="text-sm text-slate">No upcoming events this week</p>
                </div>
              ) : (
                upcomingEvents.map((event, i) => (
                  <Link
                    key={i}
                    to={`/students/${event.student.id}`}
                    className="flex items-start gap-3 p-4 hover:bg-pearl/30 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      event.type === 'meeting' ? 'bg-sage/10' :
                      event.type === 'deadline' ? 'bg-coral/10' : 'bg-amber/10'
                    }`}>
                      {event.type === 'meeting' ? (
                        <CalendarIcon className={`w-5 h-5 ${
                          event.type === 'meeting' ? 'text-sage' : 'text-slate'
                        }`} />
                      ) : event.type === 'deadline' ? (
                        <AlertCircle className="w-5 h-5 text-coral" />
                      ) : (
                        <Clock className="w-5 h-5 text-amber" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink truncate">{event.title}</p>
                      <p className="text-xs text-stone">
                        {event.student.firstName} {event.student.lastName}
                      </p>
                      <p className="text-xs text-sage font-medium mt-1">
                        {format(parseISO(event.date), 'EEE, MMM d')}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
          
          {/* Legend */}
          <div className="bg-white rounded-2xl shadow-soft p-5">
            <h3 className="font-display font-semibold text-ink mb-3">Legend</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-sage" />
                <span className="text-sm text-slate">Meetings</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-coral" />
                <span className="text-sm text-slate">Deadlines</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber" />
                <span className="text-sm text-slate">Follow-ups</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

