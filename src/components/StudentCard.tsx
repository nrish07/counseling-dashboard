import { Link } from 'react-router-dom';
import { Calendar, Clock, AlertCircle, ChevronRight } from 'lucide-react';
import { Student } from '../types';
import { 
  getGradeLabel, 
  getStatusColor, 
  getStatusLabel,
  formatRelativeDate,
  generateInitials,
  getAvatarColor,
  getStudentSummary
} from '../utils/helpers';

interface StudentCardProps {
  student: Student;
  variant?: 'default' | 'compact';
}

export function StudentCard({ student, variant = 'default' }: StudentCardProps) {
  const initials = generateInitials(student.firstName, student.lastName);
  const avatarColor = getAvatarColor(`${student.firstName}${student.lastName}`);
  const urgentItems = student.missingItems.filter(item => !item.resolved && item.priority === 'urgent').length;
  
  if (variant === 'compact') {
    return (
      <Link 
        to={`/students/${student.id}`}
        className="flex items-center gap-3 p-3 rounded-xl hover:bg-pearl/50 transition-colors group"
      >
        <div className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center text-white font-semibold text-sm`}>
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-ink truncate">
            {student.firstName} {student.lastName}
          </p>
          <p className="text-xs text-stone">{getGradeLabel(student.gradeLevel)}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-stone opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
    );
  }
  
  return (
    <Link 
      to={`/students/${student.id}`}
      className="block bg-white rounded-2xl shadow-soft p-5 card-hover"
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className={`w-14 h-14 rounded-2xl ${avatarColor} flex items-center justify-center text-white font-semibold text-lg shrink-0`}>
          {initials}
        </div>
        
        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-display font-semibold text-lg text-ink">
              {student.firstName} {student.lastName}
            </h3>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
              {getStatusLabel(student.status)}
            </span>
          </div>
          
          <p className="text-sm text-slate mb-3">
            {getStudentSummary(student)}
          </p>
          
          {/* Quick stats */}
          <div className="flex items-center gap-4 text-xs text-stone">
            {student.nextMeeting && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Next: {formatRelativeDate(student.nextMeeting)}
              </span>
            )}
            {student.lastTouchpoint && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                Last contact: {formatRelativeDate(student.lastTouchpoint)}
              </span>
            )}
            {urgentItems > 0 && (
              <span className="flex items-center gap-1 text-coral">
                <AlertCircle className="w-3.5 h-3.5" />
                {urgentItems} urgent
              </span>
            )}
          </div>
        </div>
      </div>
      
      {/* Hook preview */}
      {student.hook && (
        <div className="mt-4 pt-4 border-t border-pearl">
          <p className="text-xs font-medium text-slate uppercase tracking-wider mb-1">Hook</p>
          <p className="text-sm text-ink line-clamp-2">{student.hook}</p>
        </div>
      )}
    </Link>
  );
}

