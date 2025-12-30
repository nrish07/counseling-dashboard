import { useParams } from 'react-router-dom';
import { 
  GraduationCap, 
  Calendar, 
  CheckCircle2, 
  Clock,
  BookOpen,
  Trophy,
  Target,
  Sparkles,
  Mail,
  Phone,
  ExternalLink,
  FileText
} from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { 
  getGradeLabel, 
  getGradeTheme,
  formatDate,
  formatRelativeDate,
  getApplicationProgress,
  generateInitials,
  getAvatarColor
} from '../utils/helpers';

export function ParentPortal() {
  const { id } = useParams<{ id: string }>();
  const { students } = useStore();
  
  const student = students.find(s => s.id === id);
  
  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-snow to-pearl flex items-center justify-center p-8">
        <div className="text-center">
          <GraduationCap className="w-16 h-16 text-stone mx-auto mb-4" />
          <h1 className="font-display text-2xl font-bold text-ink mb-2">Student Not Found</h1>
          <p className="text-slate">This portal link may have expired or is invalid.</p>
        </div>
      </div>
    );
  }
  
  const initials = generateInitials(student.firstName, student.lastName);
  const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
  const appProgress = getApplicationProgress(student);
  
  // Get recent communications that involved parents
  const parentNames = student.parents.map(p => p.name);
  const recentParentComms = student.communications
    .filter(comm => comm.participants.some(p => parentNames.includes(p)))
    .slice(0, 5);
  
  // Get unresolved action items
  const actionItems = student.missingItems.filter(item => !item.resolved);
  
  // Calculate completion stats
  const completedGoals = student.yearProgress.reduce((acc, year) => {
    return acc + 
      year.academicGoals.filter(g => g.completed).length +
      year.activityGoals.filter(g => g.completed).length +
      year.summerGoals.filter(g => g.completed).length +
      year.testingGoals.filter(g => g.completed).length;
  }, 0);
  
  const totalGoals = student.yearProgress.reduce((acc, year) => {
    return acc + 
      year.academicGoals.length +
      year.activityGoals.length +
      year.summerGoals.length +
      year.testingGoals.length;
  }, 0);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-snow to-pearl">
      {/* Header */}
      <header className="bg-white border-b border-pearl">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber to-coral flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-ink">Alia College Counseling</h1>
              <p className="text-sm text-stone">Parent Progress Portal</p>
            </div>
          </div>
        </div>
      </header>
      
      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Student Header */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className={`w-16 h-16 rounded-2xl ${avatarColor} flex items-center justify-center text-white font-bold text-2xl`}>
              {initials}
            </div>
            <div className="flex-1">
              <h2 className="font-display text-2xl font-bold text-ink mb-1">
                {student.firstName} {student.lastName}
              </h2>
              <p className="text-slate">
                {getGradeLabel(student.gradeLevel)} at {student.school}
              </p>
              <p className="text-sm text-sage font-medium mt-1">
                {getGradeTheme(student.gradeLevel)} Year
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-stone">Last Updated</p>
              <p className="text-sm font-medium text-ink">{formatDate(student.updatedAt)}</p>
            </div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-soft p-4 text-center">
            <p className="text-3xl font-bold text-ink mb-1">
              {student.gpa || '—'}
            </p>
            <p className="text-xs text-stone">GPA (Unweighted)</p>
          </div>
          <div className="bg-white rounded-xl shadow-soft p-4 text-center">
            <p className="text-3xl font-bold text-ink mb-1">
              {student.testScores.find(t => t.testType === 'SAT')?.totalScore || '—'}
            </p>
            <p className="text-xs text-stone">SAT Score</p>
          </div>
          <div className="bg-white rounded-xl shadow-soft p-4 text-center">
            <p className="text-3xl font-bold text-ink mb-1">
              {student.activities.length}
            </p>
            <p className="text-xs text-stone">Activities</p>
          </div>
          <div className="bg-white rounded-xl shadow-soft p-4 text-center">
            <p className="text-3xl font-bold text-ink mb-1">
              {appProgress.percentage}%
            </p>
            <p className="text-xs text-stone">Apps Complete</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* The Hook */}
            {student.hook && (
              <div className="bg-gradient-to-br from-amber/10 to-coral/10 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-amber" />
                  <h3 className="font-display font-semibold text-ink">The Story We're Building</h3>
                </div>
                <p className="text-ink leading-relaxed">{student.hook}</p>
              </div>
            )}
            
            {/* Current Focus */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-sage" />
                </div>
                <h3 className="font-display font-semibold text-ink">Current Focus Areas</h3>
              </div>
              
              {student.yearProgress.length > 0 ? (
                <div className="space-y-3">
                  {student.yearProgress
                    .filter(y => y.grade === student.gradeLevel)
                    .flatMap(year => [
                      ...year.academicGoals.map(g => ({ ...g, type: 'Academic' })),
                      ...year.activityGoals.map(g => ({ ...g, type: 'Activities' })),
                      ...year.testingGoals.map(g => ({ ...g, type: 'Testing' })),
                    ])
                    .map((goal, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-pearl/50 rounded-xl">
                        {goal.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-sage shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-stone shrink-0" />
                        )}
                        <div className="flex-1">
                          <p className={`text-sm ${goal.completed ? 'text-slate line-through' : 'text-ink'}`}>
                            {goal.goal}
                          </p>
                          <span className="text-xs text-stone">{goal.type}</span>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-slate">Goals are being developed</p>
              )}
              
              {/* Progress bar */}
              {totalGoals > 0 && (
                <div className="mt-4 pt-4 border-t border-pearl">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-stone">Overall Progress</span>
                    <span className="font-medium text-ink">{completedGoals}/{totalGoals} goals</span>
                  </div>
                  <div className="h-2 bg-pearl rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-sage rounded-full transition-all duration-500"
                      style={{ width: `${(completedGoals / totalGoals) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Application Status (for Juniors/Seniors) */}
            {student.gradeLevel >= 11 && student.colleges.length > 0 && (
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-coral" />
                  </div>
                  <h3 className="font-display font-semibold text-ink">College Applications</h3>
                </div>
                
                <div className="space-y-3">
                  {student.colleges.map(college => (
                    <div key={college.id} className="flex items-center justify-between p-3 border border-pearl rounded-xl">
                      <div>
                        <p className="font-medium text-ink">{college.name}</p>
                        <p className="text-xs text-stone">
                          {college.applicationType} • Deadline: {formatDate(college.deadline)}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        college.applicationStatus === 'submitted' ? 'bg-sage/10 text-sage' :
                        college.applicationStatus === 'accepted' ? 'bg-sage text-white' :
                        college.applicationStatus === 'in-progress' ? 'bg-amber/10 text-amber-dark' :
                        college.applicationStatus === 'rejected' ? 'bg-coral/10 text-coral' :
                        'bg-pearl text-slate'
                      }`}>
                        {college.applicationStatus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Recent Communications */}
            {recentParentComms.length > 0 && (
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-lavender/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-lavender" />
                  </div>
                  <h3 className="font-display font-semibold text-ink">Recent Updates</h3>
                </div>
                
                <div className="space-y-4">
                  {recentParentComms.map(comm => (
                    <div key={comm.id} className="border-l-2 border-sage pl-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-ink text-sm">{comm.subject}</span>
                        <span className="text-xs text-stone">• {formatRelativeDate(comm.date)}</span>
                      </div>
                      <p className="text-sm text-slate">{comm.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Next Steps */}
            {actionItems.length > 0 && (
              <div className="bg-white rounded-2xl shadow-soft p-5">
                <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber" />
                  Action Items
                </h3>
                <div className="space-y-3">
                  {actionItems.slice(0, 5).map(item => (
                    <div key={item.id} className="p-3 bg-pearl/50 rounded-xl">
                      <p className="text-sm text-ink">{item.item}</p>
                      {item.dueDate && (
                        <p className="text-xs text-stone mt-1">
                          Due: {formatDate(item.dueDate)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Upcoming Meeting */}
            {student.nextMeeting && (
              <div className="bg-white rounded-2xl shadow-soft p-5">
                <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-sage" />
                  Next Meeting
                </h3>
                <p className="text-lg font-medium text-ink">
                  {formatDate(student.nextMeeting)}
                </p>
              </div>
            )}
            
            {/* Achievements */}
            {(student.resume?.awards?.length ?? 0) > 0 && (
              <div className="bg-white rounded-2xl shadow-soft p-5">
                <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber" />
                  Recent Achievements
                </h3>
                <ul className="space-y-2">
                  {student.resume?.awards?.slice(0, 3).map((award, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate">
                      <span className="text-amber">★</span>
                      {award}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {/* Contact */}
            <div className="bg-gradient-to-br from-midnight to-ink rounded-2xl p-5 text-white">
              <h3 className="font-display font-semibold mb-4">Questions?</h3>
              <p className="text-sm text-cloud mb-4">
                Feel free to reach out if you have any questions about {student.firstName}'s progress.
              </p>
              <div className="space-y-2">
                <a href="mailto:counselor@example.com" className="flex items-center gap-2 text-sm text-cloud hover:text-white">
                  <Mail className="w-4 h-4" />
                  counselor@example.com
                </a>
                <a href="tel:5550000000" className="flex items-center gap-2 text-sm text-cloud hover:text-white">
                  <Phone className="w-4 h-4" />
                  (555) 000-0000
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-pearl text-center">
          <div className="flex items-center justify-center gap-2 text-stone mb-2">
            <GraduationCap className="w-5 h-5" />
            <span className="font-display font-semibold">The Alia Blueprint</span>
          </div>
          <p className="text-sm text-stone">
            Building a clear path to college success, one step at a time.
          </p>
        </footer>
      </main>
    </div>
  );
}

