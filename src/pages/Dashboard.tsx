import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  ArrowRight,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronDown,
  Target,
  Zap,
  CalendarPlus,
  Sparkles,
  AlertTriangle,
  BarChart3,
  Mail,
  Copy,
  Check,
  MessageSquare,
  Clock,
  Trophy,
  AlertCircle,
  FileText
} from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { 
  formatDate,
  generateInitials,
  getAvatarColor,
  getGradeLabel
} from '../utils/helpers';
import { 
  calculateWorkloadForecast, 
  getCadenceLabel, 
  getPriorityColor,
} from '../utils/workloadPredictor';
import {
  generateSessionPrep,
  getStudentsNeedingParentEmail,
  generateParentEmail
} from '../utils/aiSummaries';
import { Student } from '../types';
import { addDays, parseISO, differenceInDays, isAfter, isBefore } from 'date-fns';

export function Dashboard() {
  const { students, updateStudent, addCommunication } = useStore();
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [showAllPredictions, setShowAllPredictions] = useState(false);
  const [expandedSessions, setExpandedSessions] = useState<Set<string>>(new Set());
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [sentEmails, setSentEmails] = useState<Set<string>>(new Set());
  
  const today = new Date();
  
  // Calculate workload forecast
  const forecast = calculateWorkloadForecast(students);
  
  // Students needing sessions
  const needsSessionBooking = forecast.predictions
    .filter(p => {
      if (!p.student.nextMeeting) return true;
      const meetingDate = parseISO(p.student.nextMeeting);
      return isBefore(meetingDate, today);
    })
    .filter(p => p.priority === 'critical' || p.priority === 'high');
  
  // Upcoming sessions with prep
  const upcomingSessions = students
    .filter(student => {
      if (!student.nextMeeting) return false;
      const meetingDate = parseISO(student.nextMeeting);
      return isAfter(meetingDate, today) && isBefore(meetingDate, addDays(today, 7));
    })
    .map(student => {
      const prediction = forecast.predictions.find(p => p.student.id === student.id);
      const prep = generateSessionPrep(student);
      return {
        student,
        date: student.nextMeeting!,
        phase: prediction?.phase || 'Check-in',
        prep
      };
    })
    .sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime());
  
  // Parent emails due
  const parentEmailsDue = getStudentsNeedingParentEmail(students);
  
  // Quick tasks
  const quickTasks = students.flatMap(student => 
    student.missingItems
      .filter(item => !item.resolved && item.priority !== 'urgent')
      .slice(0, 2)
      .map(item => ({ student, item }))
  ).slice(0, 5);
  
  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  };
  
  const toggleSessionExpanded = (studentId: string) => {
    setExpandedSessions(prev => {
      const next = new Set(prev);
      if (next.has(studentId)) next.delete(studentId);
      else next.add(studentId);
      return next;
    });
  };
  
  const bookSession = (studentId: string, daysFromNow: number) => {
    const sessionDate = addDays(today, daysFromNow).toISOString().split('T')[0];
    updateStudent(studentId, { nextMeeting: sessionDate });
  };
  
  const copyEmail = (studentId: string, subject: string, body: string) => {
    const fullEmail = `Subject: ${subject}\n\n${body}`;
    navigator.clipboard.writeText(fullEmail);
    setCopiedEmail(studentId);
    setTimeout(() => setCopiedEmail(null), 2000);
  };
  
  const markEmailSent = (student: Student, subject: string, body: string) => {
    // Log as communication
    addCommunication(student.id, {
      type: 'email',
      date: today.toISOString().split('T')[0],
      subject: subject,
      summary: `Sent parent check-in email to ${student.parents[0]?.name || 'parents'}`,
      direction: 'outbound',
      participants: student.parents.map(p => p.name),
      tags: ['parent-update', 'check-in']
    });
    setSentEmails(prev => new Set(prev).add(student.id));
  };
  
  const visiblePredictions = showAllPredictions 
    ? forecast.predictions 
    : forecast.predictions.slice(0, 5);
  
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-ink mb-2">
          Today's Focus
        </h1>
        <p className="text-slate">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>
      
      {/* Workload Forecast */}
      <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-lavender" />
            <h2 className="font-display font-semibold text-ink">Meeting Forecast</h2>
          </div>
          {forecast.capacityWarning && (
            <span className="px-3 py-1 bg-coral/10 text-coral text-sm font-medium rounded-full flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              High workload
            </span>
          )}
        </div>
        
        {/* Weekly Chart */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {[
            { label: 'This Week', meetings: forecast.thisWeek, highlight: true },
            { label: 'Next Week', meetings: forecast.nextWeek, highlight: false },
            { label: 'Week 3', meetings: forecast.week3, highlight: false },
            { label: 'Week 4', meetings: forecast.week4, highlight: false },
          ].map(({ label, meetings, highlight }) => (
            <div 
              key={label}
              className={`rounded-xl p-3 text-center ${
                highlight ? 'bg-lavender/10 ring-2 ring-lavender' : 'bg-pearl/50'
              }`}
            >
              <p className="text-2xl font-bold text-ink">{meetings}</p>
              <p className="text-xs text-slate">{label}</p>
            </div>
          ))}
        </div>
        
        {/* Summary */}
        <div className="flex items-center justify-between py-2 px-3 bg-pearl/30 rounded-lg text-sm">
          <span><strong>{forecast.totalNextMonth}</strong> meetings / <strong>{forecast.totalHoursNextMonth}</strong> hours next month</span>
          <span className="text-stone">~{Math.round(forecast.totalNextMonth / 4)}/week avg</span>
        </div>
        
        {/* Per-Student Cadence */}
        <details className="mt-4">
          <summary className="cursor-pointer text-sm text-sage hover:text-sage-dark font-medium">
            View student meeting cadences
          </summary>
          <div className="mt-3 space-y-2">
            {visiblePredictions.map((prediction) => {
              const initials = generateInitials(prediction.student.firstName, prediction.student.lastName);
              const avatarColor = getAvatarColor(`${prediction.student.firstName}${prediction.student.lastName}`);
              
              return (
                <div key={prediction.student.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-pearl/30">
                  <div className={`w-7 h-7 rounded-lg ${avatarColor} flex items-center justify-center text-white font-semibold text-xs`}>
                    {initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={`/students/${prediction.student.id}`} className="font-medium text-ink hover:text-sage text-sm">
                      {prediction.student.firstName} {prediction.student.lastName}
                    </Link>
                    <span className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(prediction.priority)}`}>
                      {prediction.phase}
                    </span>
                  </div>
                  <div className="text-right text-sm">
                    <span className="font-medium text-ink">{getCadenceLabel(prediction.cadence)}</span>
                  </div>
                </div>
              );
            })}
            {forecast.predictions.length > 5 && (
              <button onClick={() => setShowAllPredictions(!showAllPredictions)} className="text-sm text-sage">
                {showAllPredictions ? 'Show less' : `+${forecast.predictions.length - 5} more`}
              </button>
            )}
          </div>
        </details>
      </div>
      
      {/* This Week's Sessions - TOP PRIORITY */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-sage" />
          <h2 className="font-display font-semibold text-ink">This Week's Sessions</h2>
          <span className="text-xs text-stone">{upcomingSessions.length} scheduled</span>
        </div>
        
        {upcomingSessions.length === 0 ? (
          <div className="bg-white rounded-xl shadow-soft p-6 text-center">
            <Calendar className="w-8 h-8 text-stone mx-auto mb-2" />
            <p className="text-slate text-sm">No sessions scheduled this week</p>
            <p className="text-xs text-stone">Book sessions from below</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {upcomingSessions.map(({ student, date, phase, prep }) => {
              const initials = generateInitials(student.firstName, student.lastName);
              const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
              const meetingDate = parseISO(date);
              const isToday = differenceInDays(meetingDate, today) === 0;
              const isTomorrow = differenceInDays(meetingDate, today) === 1;
              const isExpanded = expandedSessions.has(student.id);
              
              return (
                <div 
                  key={student.id}
                  className={`bg-white rounded-xl shadow-soft overflow-hidden ${isToday ? 'ring-2 ring-sage' : ''}`}
                >
                  {/* Session Header */}
                  <div 
                    className="p-4 cursor-pointer hover:bg-pearl/20 transition-colors"
                    onClick={() => toggleSessionExpanded(student.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${isToday ? 'bg-sage text-white' : 'bg-pearl text-ink'} flex flex-col items-center justify-center shrink-0`}>
                        <span className="text-[10px] font-medium uppercase">
                          {isToday ? 'Today' : isTomorrow ? 'Tmrw' : meetingDate.toLocaleDateString('en-US', { weekday: 'short' })}
                        </span>
                        <span className="text-lg font-bold leading-none">{meetingDate.getDate()}</span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded ${avatarColor} flex items-center justify-center text-white font-semibold text-xs`}>
                            {initials}
                          </div>
                          <span className="font-medium text-ink text-sm">{student.firstName} {student.lastName}</span>
                        </div>
                        <p className="text-xs text-slate mt-1">
                          {phase} • {prep.whatToCovertToday.length} items
                        </p>
                      </div>
                      
                      <ChevronDown className={`w-5 h-5 text-stone transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  
                  {/* Expanded Session Prep */}
                  {isExpanded && (
                    <div className="border-t border-pearl p-4 bg-pearl/20">
                      {/* Last Meeting Summary */}
                      {prep.lastMeetingSummary && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-slate uppercase tracking-wider mb-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Last Meeting ({prep.lastMeetingDate ? formatDate(prep.lastMeetingDate) : ''})
                          </p>
                          <p className="text-sm text-ink bg-white rounded-lg p-2">{prep.lastMeetingSummary}</p>
                          {prep.keyPointsFromLast.length > 0 && (
                            <ul className="mt-2 space-y-1">
                              {prep.keyPointsFromLast.map((point, i) => (
                                <li key={i} className="text-xs text-stone flex items-center gap-1">
                                  <ChevronRight className="w-3 h-3" />{point}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                      
                      {/* What to Cover */}
                      <div className="mb-4">
                        <p className="text-xs font-medium text-amber-dark uppercase tracking-wider mb-2 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Cover Today
                        </p>
                        <div className="space-y-1.5">
                          {prep.whatToCovertToday.map((item, i) => (
                            <div key={i} className="flex items-start gap-2 bg-white rounded-lg p-2">
                              <button onClick={(e) => { e.stopPropagation(); toggleTask(`prep-${student.id}-${i}`); }}>
                                {completedTasks.has(`prep-${student.id}-${i}`) ? (
                                  <CheckCircle2 className="w-4 h-4 text-sage mt-0.5" />
                                ) : (
                                  <Circle className="w-4 h-4 text-stone mt-0.5" />
                                )}
                              </button>
                              <span className={`text-sm flex-1 ${completedTasks.has(`prep-${student.id}-${i}`) ? 'text-stone line-through' : 'text-ink'}`}>
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Talking Points */}
                      {prep.talkingPoints.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-slate uppercase tracking-wider mb-2 flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            Talking Points
                          </p>
                          <ul className="space-y-1">
                            {prep.talkingPoints.map((point, i) => (
                              <li key={i} className="text-sm text-ink">{point}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* Student Wins */}
                      {prep.studentWins.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-sage uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Trophy className="w-3 h-3" />
                            Celebrate
                          </p>
                          <ul className="space-y-1">
                            {prep.studentWins.map((win, i) => (
                              <li key={i} className="text-sm text-ink flex items-center gap-1">
                                <span className="text-sage">✓</span> {win}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* Areas to Address */}
                      {prep.areasToAddress.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-coral uppercase tracking-wider mb-2 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Address
                          </p>
                          <ul className="space-y-1">
                            {prep.areasToAddress.map((area, i) => (
                              <li key={i} className="text-sm text-ink">{area}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {isToday && (
                        <Link
                          to={`/students/${student.id}`}
                          className="inline-flex items-center gap-1 px-4 py-2 bg-sage text-white text-sm font-medium rounded-lg hover:bg-sage-dark transition-colors"
                        >
                          Start Session <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Book Sessions */}
      {needsSessionBooking.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <CalendarPlus className="w-5 h-5 text-coral" />
            <h2 className="font-display font-semibold text-ink">Book Sessions</h2>
            <span className="px-2 py-0.5 bg-coral/10 text-coral text-xs font-medium rounded-full">
              {needsSessionBooking.length} needed
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {needsSessionBooking.slice(0, 6).map((prediction) => {
              const { student } = prediction;
              const initials = generateInitials(student.firstName, student.lastName);
              const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
              
              return (
                <div 
                  key={student.id}
                  className={`bg-white rounded-xl shadow-soft p-3 border-l-4 ${
                    prediction.priority === 'critical' ? 'border-coral' : 'border-amber'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${avatarColor} flex items-center justify-center text-white font-semibold text-xs`}>
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link to={`/students/${student.id}`} className="font-medium text-ink hover:text-sage text-sm">
                        {student.firstName}
                      </Link>
                      <p className="text-xs text-stone truncate">{prediction.reason}</p>
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => bookSession(student.id, 1)} className="px-2 py-1 bg-sage text-white text-xs rounded hover:bg-sage-dark">
                        Tmrw
                      </button>
                      <button onClick={() => bookSession(student.id, 7)} className="px-2 py-1 bg-pearl text-slate text-xs rounded hover:bg-pearl/70">
                        +7d
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {/* Parent Emails Due */}
      {parentEmailsDue.length > 0 && (
        <div className="bg-gradient-to-r from-rose/10 to-amber/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-5 h-5 text-rose" />
            <h2 className="font-display font-semibold text-ink">Parent Check-ins Due</h2>
            <span className="px-2 py-0.5 bg-rose/20 text-rose text-xs font-medium rounded-full">
              {parentEmailsDue.length} to send
            </span>
          </div>
          
          <div className="space-y-3">
            {parentEmailsDue.slice(0, 3).map(({ student, emailData }) => {
              const initials = generateInitials(student.firstName, student.lastName);
              const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
              const isSent = sentEmails.has(student.id);
              
              return (
                <div key={student.id} className="bg-white rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg ${avatarColor} flex items-center justify-center text-white font-semibold text-sm shrink-0`}>
                      {initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-ink text-sm">
                          {student.parents[0]?.name || 'Parents'} 
                        </span>
                        <span className="text-xs text-stone">
                          ({student.firstName}'s {student.parents[0]?.relationship || 'parent'})
                        </span>
                        {emailData.reason === 'milestone' && (
                          <span className="px-2 py-0.5 bg-amber/20 text-amber-dark text-xs rounded-full flex items-center gap-1">
                            <Trophy className="w-3 h-3" />
                            Milestone
                          </span>
                        )}
                      </div>
                      
                      <p className="text-xs text-slate mb-2">
                        {emailData.reason === 'milestone' 
                          ? emailData.milestone
                          : `${emailData.daysSinceLastContact} days since last contact`
                        }
                      </p>
                      
                      {/* Email Preview */}
                      <div className="bg-pearl/50 rounded-lg p-3 mb-3">
                        <p className="text-xs font-medium text-slate mb-1">Subject: {emailData.subject}</p>
                        <p className="text-xs text-stone line-clamp-2">{emailData.body.slice(0, 150)}...</p>
                      </div>
                      
                      {/* Actions */}
                      {isSent ? (
                        <div className="flex items-center gap-2 text-sage text-sm">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Marked as sent</span>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => copyEmail(student.id, emailData.subject, emailData.body)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-sage text-white text-xs font-medium rounded-lg hover:bg-sage-dark transition-colors"
                          >
                            {copiedEmail === student.id ? (
                              <><Check className="w-3 h-3" /> Copied!</>
                            ) : (
                              <><Copy className="w-3 h-3" /> Copy Email</>
                            )}
                          </button>
                          <button
                            onClick={() => markEmailSent(student, emailData.subject, emailData.body)}
                            className="flex items-center gap-1 px-3 py-1.5 bg-pearl text-slate text-xs font-medium rounded-lg hover:bg-pearl/70 transition-colors"
                          >
                            <CheckCircle2 className="w-3 h-3" /> Mark Sent
                          </button>
                          {student.parents[0]?.email && (
                            <a
                              href={`mailto:${student.parents[0].email}?subject=${encodeURIComponent(emailData.subject)}&body=${encodeURIComponent(emailData.body)}`}
                              className="flex items-center gap-1 px-3 py-1.5 bg-pearl text-slate text-xs font-medium rounded-lg hover:bg-pearl/70 transition-colors"
                            >
                              <Mail className="w-3 h-3" /> Open in Mail
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {/* Quick Tasks - At the Very Bottom */}
      {quickTasks.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-stone" />
            <h2 className="font-display font-semibold text-slate">Quick Tasks</h2>
            <span className="text-xs text-stone">Between sessions</span>
          </div>
          
          <div className="bg-white/50 rounded-xl shadow-soft divide-y divide-pearl">
            {quickTasks.map(({ student, item }) => (
              <div key={item.id} className="p-3 flex items-center gap-3">
                <button onClick={() => toggleTask(item.id)}>
                  {completedTasks.has(item.id) ? (
                    <CheckCircle2 className="w-4 h-4 text-sage" />
                  ) : (
                    <Circle className="w-4 h-4 text-stone" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${completedTasks.has(item.id) ? 'text-stone line-through' : 'text-ink'}`}>
                    {item.item}
                  </p>
                  <p className="text-xs text-stone">{student.firstName} {student.lastName}</p>
                </div>
                <Link to={`/students/${student.id}`} className="text-sage hover:text-sage-dark">
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
