import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Edit2, 
  Mail, 
  Phone, 
  Calendar, 
  Clock,
  GraduationCap,
  Target,
  BookOpen,
  Users,
  Trophy,
  FileText,
  CheckCircle2,
  AlertCircle,
  Plus,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Building2,
  Share2,
  Copy,
  Check
} from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { 
  getGradeLabel, 
  getGradeTheme,
  getStatusColor, 
  getStatusLabel,
  formatDate,
  formatRelativeDate,
  getPriorityColor,
  getCommunicationIcon,
  generateInitials,
  getAvatarColor,
  getApplicationProgress
} from '../utils/helpers';
import { CommunicationModal } from '../components/CommunicationModal';
import { MissingItemModal } from '../components/MissingItemModal';

type TabType = 'overview' | 'academics' | 'activities' | 'applications' | 'communications';

export function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { students, toggleMissingItem } = useStore();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [expandedSections, setExpandedSections] = useState<string[]>(['progress', 'missing']);
  const [showCommunicationModal, setShowCommunicationModal] = useState(false);
  const [showMissingItemModal, setShowMissingItemModal] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  
  const student = students.find(s => s.id === id);
  
  if (!student) {
    return (
      <div className="p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-ink mb-4">Student not found</h2>
        <Link to="/students" className="text-sage hover:text-sage-dark">
          ← Back to students
        </Link>
      </div>
    );
  }
  
  const initials = generateInitials(student.firstName, student.lastName);
  const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
  const appProgress = getApplicationProgress(student);
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };
  
  const tabs: { id: TabType; label: string; count?: number }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'academics', label: 'Academics', count: student.courses.length },
    { id: 'activities', label: 'Activities', count: student.activities.length },
    { id: 'applications', label: 'Applications', count: student.colleges.length },
    { id: 'communications', label: 'Communications', count: student.communications.length },
  ];
  
  const unresolvedItems = student.missingItems.filter(item => !item.resolved);
  
  const parentPortalUrl = `${window.location.origin}/parent/${student.id}`;
  
  const copyParentLink = () => {
    navigator.clipboard.writeText(parentPortalUrl);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-snow to-pearl">
      {/* Header */}
      <div className="bg-white border-b border-pearl sticky top-0 z-10">
        <div className="px-8 py-4">
          <div className="flex items-center gap-4 mb-4">
            <button 
              onClick={() => navigate('/students')}
              className="p-2 hover:bg-pearl rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate" />
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className={`w-14 h-14 rounded-2xl ${avatarColor} flex items-center justify-center text-white font-semibold text-xl`}>
                  {initials}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="font-display text-2xl font-bold text-ink">
                      {student.firstName} {student.lastName}
                    </h1>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                      {getStatusLabel(student.status)}
                    </span>
                  </div>
                  <p className="text-slate">
                    {getGradeLabel(student.gradeLevel)} at {student.school} • 
                    <span className="text-ink ml-1 font-medium">{getGradeTheme(student.gradeLevel)} Year</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {student.email && (
                <a 
                  href={`mailto:${student.email}`}
                  className="p-2 hover:bg-pearl rounded-lg transition-colors"
                  title={student.email}
                >
                  <Mail className="w-5 h-5 text-slate" />
                </a>
              )}
              {student.phone && (
                <a 
                  href={`tel:${student.phone}`}
                  className="p-2 hover:bg-pearl rounded-lg transition-colors"
                  title={student.phone}
                >
                  <Phone className="w-5 h-5 text-slate" />
                </a>
              )}
              <div className="relative">
                <button 
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="flex items-center gap-2 px-4 py-2 bg-pearl hover:bg-pearl/70 text-slate rounded-xl font-medium transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                {showShareMenu && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-elevated p-4 z-20">
                    <h4 className="font-medium text-ink text-sm mb-2">Parent Portal Link</h4>
                    <p className="text-xs text-stone mb-3">Share this link with parents to give them view-only access to {student.firstName}'s progress.</p>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={parentPortalUrl}
                        readOnly
                        className="flex-1 px-3 py-2 bg-pearl rounded-lg text-xs text-ink truncate"
                      />
                      <button 
                        onClick={copyParentLink}
                        className="px-3 py-2 bg-sage text-white rounded-lg text-xs font-medium hover:bg-sage-dark transition-colors flex items-center gap-1"
                      >
                        {linkCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {linkCopied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <a 
                      href={parentPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center justify-center gap-1 text-xs text-sage hover:text-sage-dark"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Preview portal
                    </a>
                  </div>
                )}
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-xl font-medium transition-colors">
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="flex gap-1 -mb-px">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-sage text-sage'
                    : 'border-transparent text-slate hover:text-ink'
                }`}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-2 px-2 py-0.5 rounded-full text-xs bg-pearl">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-8">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-soft">
                  <p className="text-xs text-stone uppercase tracking-wider mb-1">GPA</p>
                  <p className="text-2xl font-bold text-ink">
                    {student.gpa || '—'}
                    {student.weightedGpa && (
                      <span className="text-sm font-normal text-stone ml-1">
                        / {student.weightedGpa} W
                      </span>
                    )}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-soft">
                  <p className="text-xs text-stone uppercase tracking-wider mb-1">Test Scores</p>
                  <p className="text-2xl font-bold text-ink">
                    {student.testScores.find(t => t.testType === 'SAT')?.totalScore || 
                     student.testScores.find(t => t.testType === 'PSAT')?.totalScore || 
                     '—'}
                  </p>
                  <p className="text-xs text-stone">
                    {student.testScores.find(t => t.testType === 'SAT') ? 'SAT' : 
                     student.testScores.find(t => t.testType === 'PSAT') ? 'PSAT' : ''}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-soft">
                  <p className="text-xs text-stone uppercase tracking-wider mb-1">Activities</p>
                  <p className="text-2xl font-bold text-ink">{student.activities.length}</p>
                  <p className="text-xs text-stone">
                    {student.activities.filter(a => a.leadershipRole).length} with leadership
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-soft">
                  <p className="text-xs text-stone uppercase tracking-wider mb-1">Applications</p>
                  <p className="text-2xl font-bold text-ink">{appProgress.percentage}%</p>
                  <p className="text-xs text-stone">{appProgress.label}</p>
                </div>
              </div>
              
              {/* Hook / Narrative */}
              {student.hook && (
                <div className="bg-gradient-to-br from-amber/10 to-coral/10 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-amber" />
                    <h3 className="font-display font-semibold text-ink">The Hook</h3>
                  </div>
                  <p className="text-ink leading-relaxed">{student.hook}</p>
                </div>
              )}
              
              {/* Strengths & Areas for Improvement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {student.strengths && student.strengths.length > 0 && (
                  <div className="bg-white rounded-xl p-5 shadow-soft">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-5 h-5 text-sage" />
                      <h3 className="font-medium text-ink">Strengths</h3>
                    </div>
                    <ul className="space-y-2">
                      {student.strengths.map((strength, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate">
                          <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {student.areasOfImprovement && student.areasOfImprovement.length > 0 && (
                  <div className="bg-white rounded-xl p-5 shadow-soft">
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="w-5 h-5 text-amber" />
                      <h3 className="font-medium text-ink">Areas to Improve</h3>
                    </div>
                    <ul className="space-y-2">
                      {student.areasOfImprovement.map((area, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate">
                          <AlertCircle className="w-4 h-4 text-amber shrink-0" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
              {/* Year Progress */}
              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <button
                  onClick={() => toggleSection('progress')}
                  className="w-full flex items-center justify-between p-5 hover:bg-pearl/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-lavender/10 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-lavender" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-display font-semibold text-ink">Year-by-Year Progress</h3>
                      <p className="text-xs text-stone">The Alia Blueprint tracking</p>
                    </div>
                  </div>
                  {expandedSections.includes('progress') 
                    ? <ChevronDown className="w-5 h-5 text-stone" />
                    : <ChevronRight className="w-5 h-5 text-stone" />
                  }
                </button>
                {expandedSections.includes('progress') && (
                  <div className="px-5 pb-5 space-y-4">
                    {student.yearProgress.map(year => (
                      <div key={year.grade} className="border border-pearl rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                            year.grade === 9 ? 'bg-info' :
                            year.grade === 10 ? 'bg-sage' :
                            year.grade === 11 ? 'bg-amber' : 'bg-coral'
                          }`}>
                            {year.grade}
                          </span>
                          <span className="font-medium text-ink">{getGradeLabel(year.grade as 9|10|11|12)}</span>
                          <span className="text-xs text-stone">— {getGradeTheme(year.grade as 9|10|11|12)}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { label: 'Academic', goals: year.academicGoals },
                            { label: 'Activities', goals: year.activityGoals },
                            { label: 'Summer', goals: year.summerGoals },
                            { label: 'Testing', goals: year.testingGoals },
                          ].filter(section => section.goals.length > 0).map(section => (
                            <div key={section.label}>
                              <p className="text-xs font-medium text-slate uppercase tracking-wider mb-2">{section.label}</p>
                              <ul className="space-y-1">
                                {section.goals.map((goal, i) => (
                                  <li key={i} className="flex items-center gap-2 text-sm">
                                    {goal.completed 
                                      ? <CheckCircle2 className="w-4 h-4 text-sage shrink-0" />
                                      : <div className="w-4 h-4 rounded-full border-2 border-stone shrink-0" />
                                    }
                                    <span className={goal.completed ? 'text-slate' : 'text-ink'}>
                                      {goal.goal}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        {year.notes && (
                          <p className="mt-3 text-sm text-stone italic border-t border-pearl pt-3">
                            {year.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Notes */}
              {student.notes && (
                <div className="bg-white rounded-2xl shadow-soft p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-5 h-5 text-slate" />
                    <h3 className="font-display font-semibold text-ink">Counselor Notes</h3>
                  </div>
                  <p className="text-slate leading-relaxed">{student.notes}</p>
                </div>
              )}
            </div>
            
            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <div className="bg-white rounded-2xl shadow-soft p-5">
                <h3 className="font-display font-semibold text-ink mb-4">Quick Info</h3>
                <div className="space-y-3">
                  {student.nextMeeting && (
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-sage" />
                      <div>
                        <p className="text-xs text-stone">Next Meeting</p>
                        <p className="text-sm font-medium text-ink">{formatDate(student.nextMeeting)}</p>
                      </div>
                    </div>
                  )}
                  {student.lastTouchpoint && (
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-slate" />
                      <div>
                        <p className="text-xs text-stone">Last Touchpoint</p>
                        <p className="text-sm font-medium text-ink">{formatRelativeDate(student.lastTouchpoint)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Family */}
              {student.parents.length > 0 && (
                <div className="bg-white rounded-2xl shadow-soft p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-semibold text-ink">Family</h3>
                    <Users className="w-5 h-5 text-stone" />
                  </div>
                  <div className="space-y-3">
                    {student.parents.map(parent => (
                      <div key={parent.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-ink text-sm">{parent.name}</p>
                          <p className="text-xs text-stone capitalize">{parent.relationship}</p>
                        </div>
                        <div className="flex gap-1">
                          <a 
                            href={`mailto:${parent.email}`}
                            className="p-1.5 hover:bg-pearl rounded-lg transition-colors"
                          >
                            <Mail className="w-4 h-4 text-slate" />
                          </a>
                          {parent.phone && (
                            <a 
                              href={`tel:${parent.phone}`}
                              className="p-1.5 hover:bg-pearl rounded-lg transition-colors"
                            >
                              <Phone className="w-4 h-4 text-slate" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Missing Items / To-Do */}
              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-pearl">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-ink">Action Items</h3>
                    {unresolvedItems.length > 0 && (
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-coral/10 text-coral">
                        {unresolvedItems.length}
                      </span>
                    )}
                  </div>
                  <button 
                    onClick={() => setShowMissingItemModal(true)}
                    className="p-1.5 hover:bg-pearl rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4 text-slate" />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {student.missingItems.length === 0 ? (
                    <div className="p-6 text-center">
                      <CheckCircle2 className="w-10 h-10 text-sage mx-auto mb-2" />
                      <p className="text-sm text-slate">No action items</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-pearl">
                      {student.missingItems.map(item => (
                        <div key={item.id} className="p-4 flex items-start gap-3">
                          <button
                            onClick={() => toggleMissingItem(student.id, item.id)}
                            className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              item.resolved
                                ? 'bg-sage border-sage'
                                : 'border-stone hover:border-sage'
                            }`}
                          >
                            {item.resolved && <CheckCircle2 className="w-3 h-3 text-white" />}
                          </button>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm ${item.resolved ? 'text-stone line-through' : 'text-ink'}`}>
                              {item.item}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                                {item.priority}
                              </span>
                              {item.dueDate && (
                                <span className="text-xs text-stone">
                                  Due: {formatDate(item.dueDate)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Recent Communications */}
              <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-pearl">
                  <h3 className="font-display font-semibold text-ink">Recent Communications</h3>
                  <button 
                    onClick={() => setShowCommunicationModal(true)}
                    className="p-1.5 hover:bg-pearl rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4 text-slate" />
                  </button>
                </div>
                <div className="max-h-60 overflow-y-auto divide-y divide-pearl">
                  {student.communications.slice(0, 5).map(comm => (
                    <div key={comm.id} className="p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{getCommunicationIcon(comm.type)}</span>
                        <span className="font-medium text-ink text-sm">{comm.subject}</span>
                      </div>
                      <p className="text-xs text-stone line-clamp-2 mb-1">{comm.summary}</p>
                      <p className="text-xs text-stone">{formatRelativeDate(comm.date)}</p>
                    </div>
                  ))}
                </div>
                {student.communications.length > 5 && (
                  <button 
                    onClick={() => setActiveTab('communications')}
                    className="w-full p-3 text-sm text-sage hover:bg-pearl/50 transition-colors"
                  >
                    View all {student.communications.length} communications
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'academics' && (
          <div className="space-y-6">
            {/* Test Scores */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber" />
                Test Scores
              </h3>
              {student.testScores.length === 0 ? (
                <p className="text-slate">No test scores recorded</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {student.testScores.map(score => (
                    <div key={score.id} className="border border-pearl rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-ink">{score.testType}</span>
                        <span className="text-xs text-stone">{formatDate(score.date)}</span>
                      </div>
                      {score.totalScore && (
                        <p className="text-2xl font-bold text-ink mb-2">{score.totalScore}</p>
                      )}
                      <div className="space-y-1">
                        {score.sectionScores.map((section, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-stone">{section.section}</span>
                            <span className="font-medium text-ink">{section.score}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Courses */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sage" />
                Courses
              </h3>
              {student.courses.length === 0 ? (
                <p className="text-slate">No courses recorded</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-pearl">
                        <th className="text-left py-3 text-xs font-medium text-slate uppercase tracking-wider">Course</th>
                        <th className="text-left py-3 text-xs font-medium text-slate uppercase tracking-wider">Level</th>
                        <th className="text-left py-3 text-xs font-medium text-slate uppercase tracking-wider">Subject</th>
                        <th className="text-left py-3 text-xs font-medium text-slate uppercase tracking-wider">Year</th>
                        <th className="text-left py-3 text-xs font-medium text-slate uppercase tracking-wider">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-pearl">
                      {student.courses.map(course => (
                        <tr key={course.id}>
                          <td className="py-3 font-medium text-ink">{course.name}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              course.level === 'AP' ? 'bg-coral/10 text-coral' :
                              course.level === 'IB' ? 'bg-lavender/10 text-lavender' :
                              course.level === 'honors' ? 'bg-sage/10 text-sage' :
                              'bg-pearl text-slate'
                            }`}>
                              {course.level}
                            </span>
                          </td>
                          <td className="py-3 text-slate">{course.subject}</td>
                          <td className="py-3 text-slate">{course.year}th</td>
                          <td className="py-3 font-medium text-ink">{course.grade}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            
            {/* Teacher Relationships */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-lavender" />
                Teacher Relationships (Recommendations)
              </h3>
              {student.teacherRelationships.length === 0 ? (
                <p className="text-slate">No teacher relationships tracked</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {student.teacherRelationships.map(teacher => (
                    <div key={teacher.id} className="border border-pearl rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-ink">{teacher.name}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          teacher.relationship === 'exceptional' ? 'bg-amber/10 text-amber-dark' :
                          teacher.relationship === 'strong' ? 'bg-sage/10 text-sage' :
                          teacher.relationship === 'developing' ? 'bg-info/10 text-info' :
                          'bg-pearl text-slate'
                        }`}>
                          {teacher.relationship}
                        </span>
                      </div>
                      <p className="text-sm text-stone mb-2">{teacher.subject} • {teacher.yearsKnown} year(s)</p>
                      <div className="flex gap-2 text-xs">
                        {teacher.recRequested && (
                          <span className={`px-2 py-1 rounded ${teacher.recReceived ? 'bg-sage/10 text-sage' : 'bg-amber/10 text-amber-dark'}`}>
                            {teacher.recReceived ? '✓ Rec received' : '⏳ Rec requested'}
                          </span>
                        )}
                      </div>
                      {teacher.notes && (
                        <p className="mt-2 text-xs text-stone italic">{teacher.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'activities' && (
          <div className="space-y-6">
            {/* Activities */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-ink mb-4">Extracurricular Activities</h3>
              {student.activities.length === 0 ? (
                <p className="text-slate">No activities recorded</p>
              ) : (
                <div className="space-y-4">
                  {student.activities.map(activity => (
                    <div key={activity.id} className="border border-pearl rounded-xl p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-ink">{activity.name}</span>
                            <span className="px-2 py-0.5 rounded-full text-xs bg-pearl text-slate">
                              {activity.category}
                            </span>
                          </div>
                          {activity.leadershipRole && (
                            <p className="text-sm text-sage font-medium">
                              {activity.leadershipRole} (Year {activity.leadershipYear})
                            </p>
                          )}
                        </div>
                        <span className="text-xs text-stone">
                          {activity.startYear}th{activity.endYear ? ` - ${activity.endYear}th` : ' - present'}
                        </span>
                      </div>
                      <p className="text-sm text-slate mb-2">{activity.description}</p>
                      <div className="flex items-center gap-4 text-xs text-stone">
                        <span>{activity.hoursPerWeek} hrs/week</span>
                        <span>{activity.weeksPerYear} weeks/year</span>
                        <span className="font-medium text-ink">
                          {activity.hoursPerWeek * activity.weeksPerYear} total hrs/year
                        </span>
                      </div>
                      {activity.achievements && activity.achievements.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-pearl">
                          <p className="text-xs font-medium text-slate uppercase tracking-wider mb-1">Achievements</p>
                          <ul className="text-sm text-ink">
                            {activity.achievements.map((a, i) => (
                              <li key={i}>• {a}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Summer Experiences */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-ink mb-4">Summer Experiences</h3>
              {student.summerExperiences.length === 0 ? (
                <p className="text-slate">No summer experiences recorded</p>
              ) : (
                <div className="space-y-4">
                  {student.summerExperiences.map(exp => (
                    <div key={exp.id} className="border border-pearl rounded-xl p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <span className="font-medium text-ink">{exp.name}</span>
                          <span className="px-2 py-0.5 rounded-full text-xs bg-pearl text-slate ml-2">
                            {exp.type}
                          </span>
                          {exp.organization && (
                            <p className="text-sm text-sage">{exp.organization}</p>
                          )}
                        </div>
                        <span className="text-xs text-stone">Summer after {exp.year}th</span>
                      </div>
                      <p className="text-sm text-slate mb-2">{exp.description}</p>
                      {exp.skills && exp.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {exp.skills.map((skill, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-full text-xs bg-info/10 text-info">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                      {exp.outcome && (
                        <p className="text-sm text-ink italic">Outcome: {exp.outcome}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'applications' && (
          <div className="space-y-6">
            {/* Application Progress */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold text-ink flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-coral" />
                  College Applications
                </h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-xl text-sm font-medium transition-colors">
                  <Plus className="w-4 h-4" />
                  Add School
                </button>
              </div>
              {student.colleges.length === 0 ? (
                <p className="text-slate">No colleges added yet</p>
              ) : (
                <div className="space-y-3">
                  {student.colleges.map(college => (
                    <div key={college.id} className="border border-pearl rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="font-medium text-ink">{college.name}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            college.applicationType === 'ED' || college.applicationType === 'ED2' 
                              ? 'bg-coral/10 text-coral'
                              : college.applicationType === 'EA' || college.applicationType === 'REA'
                              ? 'bg-amber/10 text-amber-dark'
                              : 'bg-pearl text-slate'
                          }`}>
                            {college.applicationType}
                          </span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          college.applicationStatus === 'submitted' ? 'bg-sage/10 text-sage' :
                          college.applicationStatus === 'accepted' ? 'bg-sage text-white' :
                          college.applicationStatus === 'in-progress' ? 'bg-amber/10 text-amber-dark' :
                          college.applicationStatus === 'rejected' ? 'bg-coral/10 text-coral' :
                          'bg-pearl text-slate'
                        }`}>
                          {college.applicationStatus}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-stone">
                        <span>Deadline: {formatDate(college.deadline)}</span>
                        {college.notes && <span>• {college.notes}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Essays */}
            <div className="bg-white rounded-2xl shadow-soft p-6">
              <h3 className="font-display font-semibold text-ink mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-lavender" />
                Essays
              </h3>
              {student.essays.length === 0 ? (
                <p className="text-slate">No essays tracked yet</p>
              ) : (
                <div className="space-y-3">
                  {student.essays.map(essay => (
                    <div key={essay.id} className="border border-pearl rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <span className="font-medium text-ink">{essay.prompt}</span>
                          {essay.school && (
                            <span className="text-sm text-stone ml-2">— {essay.school}</span>
                          )}
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          essay.status === 'final' ? 'bg-sage/10 text-sage' :
                          essay.status === 'revising' ? 'bg-amber/10 text-amber-dark' :
                          essay.status === 'drafting' ? 'bg-info/10 text-info' :
                          'bg-pearl text-slate'
                        }`}>
                          {essay.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-stone">
                        <span>{essay.type}</span>
                        {essay.wordCount && <span>{essay.wordCount} words</span>}
                        {essay.dueDate && <span>Due: {formatDate(essay.dueDate)}</span>}
                        {essay.lastEdited && <span>Last edited: {formatDate(essay.lastEdited)}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        
        {activeTab === 'communications' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-ink text-xl">Communication History</h3>
              <button 
                onClick={() => setShowCommunicationModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-sage hover:bg-sage-dark text-white rounded-xl text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                Log Communication
              </button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              {student.communications.length === 0 ? (
                <div className="p-12 text-center">
                  <FileText className="w-12 h-12 text-stone mx-auto mb-3" />
                  <p className="text-slate">No communications logged yet</p>
                </div>
              ) : (
                <div className="divide-y divide-pearl">
                  {student.communications.map(comm => (
                    <div key={comm.id} className="p-5 hover:bg-pearl/30 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-pearl flex items-center justify-center text-xl shrink-0">
                          {getCommunicationIcon(comm.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-ink">{comm.subject}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs ${
                              comm.direction === 'outbound' ? 'bg-sage/10 text-sage' : 'bg-info/10 text-info'
                            }`}>
                              {comm.direction}
                            </span>
                            {comm.followUpNeeded && (
                              <span className="px-2 py-0.5 rounded-full text-xs bg-amber/10 text-amber-dark">
                                Follow-up: {comm.followUpDate ? formatDate(comm.followUpDate) : 'Needed'}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate mb-2">{comm.summary}</p>
                          <div className="flex items-center gap-3 text-xs text-stone">
                            <span>{formatDate(comm.date)}</span>
                            <span>•</span>
                            <span>With: {comm.participants.join(', ')}</span>
                            {comm.tags && comm.tags.length > 0 && (
                              <>
                                <span>•</span>
                                <div className="flex gap-1">
                                  {comm.tags.map((tag, i) => (
                                    <span key={i} className="px-2 py-0.5 rounded bg-pearl">{tag}</span>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Modals */}
      {showCommunicationModal && (
        <CommunicationModal 
          studentId={student.id}
          onClose={() => setShowCommunicationModal(false)}
        />
      )}
      {showMissingItemModal && (
        <MissingItemModal
          studentId={student.id}
          onClose={() => setShowMissingItemModal(false)}
        />
      )}
    </div>
  );
}

