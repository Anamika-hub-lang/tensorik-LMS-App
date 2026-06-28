import coursesData from './courses.json';
import categoriesData from './categories.json';
import profileData from './profile.json';
import lessonsData from './lessons.json';
import {
  Category,
  Course,
  CourseDetail,
  EnrolledCourse,
  Instructor,
  LearningActivity,
  ScheduleItem,
  UserProfile,
  Lesson,
  NoteContent,
} from '../types';

export const courses: Course[] = coursesData as Course[];
export const categories: Category[] = categoriesData as Category[];
export const profile: UserProfile = profileData as UserProfile;

export const enrolledCourses: EnrolledCourse[] =
  lessonsData.enrolledCourses as EnrolledCourse[];

export const schedule: ScheduleItem[] = lessonsData.schedule as ScheduleItem[];

export const learningActivity: LearningActivity =
  lessonsData.learningActivity as LearningActivity;

export const continueLearning = lessonsData.continueLearning;

export const recommendedCourseIds: string[] = lessonsData.recommendedCourses;

export const instructors: Instructor[] = lessonsData.instructors as Instructor[];

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getCourseDetail(id: string): CourseDetail | undefined {
  const course = getCourseById(id);
  if (!course) return undefined;

  const detail = (lessonsData.courseDetails as Record<string, Partial<CourseDetail>>)[id];
  if (!detail) {
    return {
      ...course,
      about: course.description,
      overallProgress: course.progress ?? 0,
      status: course.isEnrolled ? 'In Progress' : 'Not Started',
      curriculum: [],
      includes: ['Full Lifetime Access', 'Certificate of Completion'],
    };
  }

  return { ...course, ...detail } as CourseDetail;
}

export interface LessonDetail extends Lesson {
  notes: NoteContent;
  resourcesCount: number;
  courseProgress: number;
  lessonsCompleted: number;
  totalLessons: number;
  nextLesson: {
    id: string;
    title: string;
    duration: string;
    type: string;
    thumbnail: string;
  };
}

export function getLessonById(id: string): LessonDetail | undefined {
  const lesson = (lessonsData.lessons as Array<Record<string, unknown>>).find(
    (l) => l.id === id
  );
  return lesson as LessonDetail | undefined;
}

export function getInstructorById(id: string): Instructor | undefined {
  return instructors.find((i) => i.id === id);
}

export function getCoursesByCategory(categoryId: string): Course[] {
  if (categoryId === 'all') return courses;
  return courses.filter((c) => c.category === categoryId);
}

export function getRecommendedCourses(): Course[] {
  return recommendedCourseIds
    .map((id) => getCourseById(id))
    .filter((c): c is Course => c !== undefined);
}
