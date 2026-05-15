import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Student {
  id: string;
  name: string;
  email: string;
  password: string;
  course: string;
  enrollmentDate: string;
  gpa: number;
  status: 'Active' | 'Inactive';
  // Karate-specific fields
  beltRank: string;
  beltColor: string;
  nextBeltTest: string;
  classesAttended: number;
  tournamentWins: number;
  attendanceRate: number;
  hoursTrained: number;
  katasLearned: number;
  tournaments: number;
  // Fees
  totalFees: number;
  feesPaid: number;
  feesRemaining: number;
  lastPaymentDate: string;
}

interface AuthContextType {
  currentUser: { email: string; role: 'student' | 'admin' } | null;
  students: Student[];
  login: (email: string, password: string, role: 'student' | 'admin') => boolean;
  logout: () => void;
  register: (student: Omit<Student, 'id'>) => boolean;
  updateStudent: (id: string, updates: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  addStudent: (student: Omit<Student, 'id'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<{ email: string; role: 'student' | 'admin' } | null>(null);
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        name: 'John Doe',
        email: 'john@student.com',
        password: 'password123',
        course: 'Computer Science',
        enrollmentDate: '2024-01-15',
        gpa: 3.8,
        status: 'Active' as const,
        beltRank: 'Yellow Belt',
        beltColor: '#EAB308',
        nextBeltTest: '2025-04-15',
        classesAttended: 48,
        tournamentWins: 3,
        attendanceRate: 92,
        hoursTrained: 72,
        katasLearned: 5,
        tournaments: 2,
        totalFees: 5000,
        feesPaid: 3500,
        feesRemaining: 1500,
        lastPaymentDate: '2025-02-01'
      },
      {
        id: '2',
        name: 'Jane Smith',
        email: 'jane@student.com',
        password: 'password123',
        course: 'Business Administration',
        enrollmentDate: '2024-02-20',
        gpa: 3.6,
        status: 'Active' as const,
        beltRank: 'Orange Belt',
        beltColor: '#F97316',
        nextBeltTest: '2025-05-20',
        classesAttended: 35,
        tournamentWins: 1,
        attendanceRate: 85,
        hoursTrained: 52,
        katasLearned: 3,
        tournaments: 1,
        totalFees: 5000,
        feesPaid: 5000,
        feesRemaining: 0,
        lastPaymentDate: '2025-01-15'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
  }, []);

  const login = (email: string, password: string, role: 'student' | 'admin'): boolean => {
    if (role === 'admin') {
      // Admin credentials
      if (email === 'admin@portal.com' && password === 'admin123') {
        const user = { email, role };
        setCurrentUser(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        return true;
      }
    } else {
      // Student credentials
      const student = students.find(s => s.email === email && s.password === password);
      if (student) {
        const user = { email, role };
        setCurrentUser(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const register = (studentData: Omit<Student, 'id'>): boolean => {
    const exists = students.some(s => s.email === studentData.email);
    if (exists) {
      return false;
    }
    const newStudent: Student = {
      ...studentData,
      id: Date.now().toString()
    };
    setStudents([...students, newStudent]);
    return true;
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const addStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...studentData,
      id: Date.now().toString()
    };
    setStudents([...students, newStudent]);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      students,
      login,
      logout,
      register,
      updateStudent,
      deleteStudent,
      addStudent
    }}>
      {children}
    </AuthContext.Provider>
  );
};