import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { courses, enrolledCourses as staticEnrolled } from '../data';
import { Course, EnrolledCourse } from '../types';

const STORAGE_KEY = '@lumina_enrolled_courses';

interface EnrollmentContextValue {
  enrolledIds: string[];
  isEnrolled: (courseId: string) => boolean;
  enrollCourse: (courseId: string) => Promise<void>;
  getDynamicEnrolledCourses: () => EnrolledCourse[];
  isReady: boolean;
}

const EnrollmentContext = createContext<EnrollmentContextValue | null>(null);

function getInitialEnrolledIds(): string[] {
  return courses.filter((c) => c.isEnrolled).map((c) => c.id);
}

export function EnrollmentProvider({ children }: { children: React.ReactNode }) {
  const [enrolledIds, setEnrolledIds] = useState<string[]>(getInitialEnrolledIds());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) {
          const parsed = JSON.parse(stored) as string[];
          setEnrolledIds((prev) => Array.from(new Set([...prev, ...parsed])));
        }
      })
      .finally(() => setIsReady(true));
  }, []);

  const persist = useCallback(async (ids: string[]) => {
    const dynamicOnly = ids.filter(
      (id) => !courses.find((c) => c.id === id && c.isEnrolled)
    );
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dynamicOnly));
  }, []);

  const isEnrolled = useCallback(
    (courseId: string) => enrolledIds.includes(courseId),
    [enrolledIds]
  );

  const enrollCourse = useCallback(
    async (courseId: string) => {
      setEnrolledIds((prev) => {
        if (prev.includes(courseId)) return prev;
        const next = [...prev, courseId];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const getDynamicEnrolledCourses = useCallback((): EnrolledCourse[] => {
    const staticIds = new Set(staticEnrolled.map((c) => c.id));
    const result: EnrolledCourse[] = [];
    for (const id of enrolledIds) {
      if (staticIds.has(id)) continue;
      const course = courses.find((c) => c.id === id);
      if (!course) continue;
      result.push({
        id: course.id,
        title: course.title,
        description: course.description,
        category: course.categoryLabel,
        image: course.image,
        progress: 0,
        type: 'standard',
      });
    }
    return result;
  }, [enrolledIds]);

  const value = useMemo(
    () => ({
      enrolledIds,
      isEnrolled,
      enrollCourse,
      getDynamicEnrolledCourses,
      isReady,
    }),
    [enrolledIds, isEnrolled, enrollCourse, getDynamicEnrolledCourses, isReady]
  );

  return (
    <EnrollmentContext.Provider value={value}>{children}</EnrollmentContext.Provider>
  );
}

export function useEnrollment() {
  const context = useContext(EnrollmentContext);
  if (!context) {
    throw new Error('useEnrollment must be used within EnrollmentProvider');
  }
  return context;
}
