import { NavigatorScreenParams } from '@react-navigation/native';

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  level: 'Beginner' | 'Intermediate' | 'Expert';
  image: string;
  badge?: string;
  duration: string;
  languages: string[];
  instructorId: string;
  progress?: number;
  isEnrolled?: boolean;
  isBestSeller?: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  moduleNumber: number;
  moduleTitle: string;
  title: string;
  duration: string;
  type: string;
  isCompleted: boolean;
  videoThumbnail: string;
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  lessons: CurriculumLesson[];
}

export interface CurriculumLesson {
  id: string;
  title: string;
  duration: string;
  isCompleted: boolean;
}

export interface CourseDetail extends Course {
  about: string;
  overallProgress: number;
  status: 'In Progress' | 'Not Started' | 'Completed';
  curriculum: CurriculumModule[];
  includes: string[];
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  students: string;
  courses: number;
}

export interface EnrolledCourse {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  progress: number;
  type: 'featured' | 'standard' | 'compact' | 'resume';
  lessonsCompleted?: number;
  totalLessons?: number;
  resumeLesson?: string;
}

export interface LearningActivity {
  hoursSpent: number;
  lessonsFinished: number;
  certificates: number;
  avgQuizScore: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  category: string;
  isCompleted: boolean;
  isActive: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  title: string;
  email: string;
  avatar: string;
  completedCourses: number;
  certificates: number;
  streak: number;
  dailyGoalMinutes: number;
  dailyGoalProgress: number;
  weeklyGoalProgress: number;
  points: number;
}

export interface NoteContent {
  paragraphs: string[];
  highlights: { term: string; text: string }[];
  keyTakeaway: string;
  implementationSteps: string[];
  bestPractice: string;
  commonMistake: string;
}

export type RootStackParamList = {
  Splash: undefined;
  Auth: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  CourseDetails: { courseId: string };
  Enroll: { courseId: string };
  EnrollmentSuccess: { courseId: string };
  Lesson: { courseId: string; lessonId: string };
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Courses: undefined;
  MyLearning: undefined;
  Profile: undefined;
};

export type LessonTab = 'Overview' | 'Notes' | 'Resources' | 'Discussion';
