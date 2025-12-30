import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Student, Communication, MissingItem, FilterOptions } from '../types';
import { sampleStudents } from '../data/sampleData';
import { v4 as uuidv4 } from 'uuid';

interface StoreContextType {
  students: Student[];
  selectedStudent: Student | null;
  filterOptions: FilterOptions;
  
  // Actions
  setSelectedStudent: (student: Student | null) => void;
  setFilterOptions: (options: FilterOptions) => void;
  addStudent: (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateStudent: (id: string, updates: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addCommunication: (studentId: string, communication: Omit<Communication, 'id'>) => void;
  addMissingItem: (studentId: string, item: Omit<MissingItem, 'id'>) => void;
  toggleMissingItem: (studentId: string, itemId: string) => void;
  getFilteredStudents: () => Student[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEY = 'counseling-app-students';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return sampleStudents;
      }
    }
    return sampleStudents;
  });
  
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({});
  
  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);
  
  // Keep selectedStudent in sync with students array
  useEffect(() => {
    if (selectedStudent) {
      const updated = students.find(s => s.id === selectedStudent.id);
      if (updated && JSON.stringify(updated) !== JSON.stringify(selectedStudent)) {
        setSelectedStudent(updated);
      }
    }
  }, [students, selectedStudent]);
  
  const addStudent = (studentData: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newStudent: Student = {
      ...studentData,
      id: uuidv4(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setStudents(prev => [...prev, newStudent]);
  };
  
  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents(prev => prev.map(student => 
      student.id === id 
        ? { ...student, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
        : student
    ));
  };
  
  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    if (selectedStudent?.id === id) {
      setSelectedStudent(null);
    }
  };
  
  const addCommunication = (studentId: string, communication: Omit<Communication, 'id'>) => {
    const newComm: Communication = {
      ...communication,
      id: uuidv4(),
    };
    setStudents(prev => prev.map(student => 
      student.id === studentId
        ? { 
            ...student, 
            communications: [newComm, ...student.communications],
            lastTouchpoint: communication.date,
            updatedAt: new Date().toISOString().split('T')[0]
          }
        : student
    ));
  };
  
  const addMissingItem = (studentId: string, item: Omit<MissingItem, 'id'>) => {
    const newItem: MissingItem = {
      ...item,
      id: uuidv4(),
    };
    setStudents(prev => prev.map(student => 
      student.id === studentId
        ? { 
            ...student, 
            missingItems: [...student.missingItems, newItem],
            updatedAt: new Date().toISOString().split('T')[0]
          }
        : student
    ));
  };
  
  const toggleMissingItem = (studentId: string, itemId: string) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId
        ? {
            ...student,
            missingItems: student.missingItems.map(item =>
              item.id === itemId ? { ...item, resolved: !item.resolved } : item
            ),
            updatedAt: new Date().toISOString().split('T')[0]
          }
        : student
    ));
  };
  
  const getFilteredStudents = () => {
    return students.filter(student => {
      if (filterOptions.grade && student.gradeLevel !== filterOptions.grade) {
        return false;
      }
      if (filterOptions.status && student.status !== filterOptions.status) {
        return false;
      }
      if (filterOptions.searchTerm) {
        const term = filterOptions.searchTerm.toLowerCase();
        const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
        const school = student.school.toLowerCase();
        return fullName.includes(term) || school.includes(term);
      }
      return true;
    });
  };
  
  return (
    <StoreContext.Provider value={{
      students,
      selectedStudent,
      filterOptions,
      setSelectedStudent,
      setFilterOptions,
      addStudent,
      updateStudent,
      deleteStudent,
      addCommunication,
      addMissingItem,
      toggleMissingItem,
      getFilteredStudents,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}

