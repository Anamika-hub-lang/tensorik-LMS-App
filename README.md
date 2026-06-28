# Tensorik LMS App

A cross-platform **Learning Management System (LMS)** mobile app built with **React Native**, **Expo**, and **TypeScript**. Tensorik LMS delivers a polished learning experience — course discovery, enrollment, lesson playback, progress tracking, and user profile management — with a modern dark/light theme and offline-friendly local persistence.

> **Note:** This app uses static JSON mock data. There is no backend API yet; it is designed as a production-ready UI/UX foundation that can be connected to a real LMS backend later.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Navigation Flow](#navigation-flow)
- [State Management](#state-management)
- [Design System](#design-system)
- [Data Layer](#data-layer)
- [Screens](#screens)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Future Enhancements](#future-enhancements)
- [License](#license)

---

## Features

| Module | Capabilities |
|--------|-------------|
| **Authentication** | Login, Register, Forgot Password (UI flow) |
| **Dashboard** | Welcome card, continue learning, daily schedule, categories, recommendations |
| **Courses** | Search, category filters, course listing, detailed course view |
| **Enrollment** | Enroll flow with success confirmation; persisted locally |
| **Lessons** | Video player UI, notes/resources tabs, scratchpad, progress tracking |
| **My Learning** | Enrolled & completed courses, learning activity stats |
| **Profile** | User info, settings, daily goal, streak, logout |
| **Navigation** | Bottom tabs + slide-out drawer menu |
| **Theming** | Dark / Light mode with persistent preference |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [React Native](https://reactnative.dev/) 0.81 |
| Runtime | [Expo SDK 54](https://docs.expo.dev/) |
| Language | TypeScript 5.9 |
| Navigation | [@react-navigation/native](https://reactnavigation.org/) (Native Stack + Bottom Tabs) |
| Icons | [@expo/vector-icons](https://icons.expo.fyi/) (Material Community Icons) |
| Gestures | react-native-gesture-handler |
| Safe Areas | react-native-safe-area-context |
| Local Storage | @react-native-async-storage/async-storage |
| Styling | React Native StyleSheet + custom design tokens |
| Data | Static JSON mock files (no backend) |

---

## Architecture

The app follows a **layered, feature-oriented architecture** optimized for React Native mobile development.

```
┌─────────────────────────────────────────────────────────────┐
│                        App Entry (App.tsx)                   │
│  SafeAreaProvider → ThemeProvider → EnrollmentProvider       │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    Navigation Layer                          │
│  RootNavigator (Stack)                                       │
│    ├── SplashScreen                                          │
│    ├── AuthNavigator (Stack: Login / Register / Forgot)      │
│    ├── MainTabNavigator (Tabs + Drawer overlay)              │
│    ├── CourseDetailsScreen                                   │
│    ├── EnrollScreen → EnrollmentSuccessScreen                │
│    └── LessonScreen                                          │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                      Screen Layer                            │
│  Dashboard │ Courses │ MyLearning │ Profile │ Auth │ ...     │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                   Component Layer                            │
│  buttons/ │ cards/ │ common/ │ inputs/ │ loaders/           │
└──────────────────────────┬──────────────────────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
┌───────▼──────┐  ┌────────▼────────┐  ┌─────▼──────┐
│   Context    │  │   Data Layer    │  │   Theme    │
│  Enrollment  │  │  JSON + helpers │  │  Palettes  │
│  Drawer      │  │  getCourseById  │  │  Typography│
│  Theme       │  │  getLessonById  │  │  Spacing   │
└───────┬──────┘  └─────────────────┘  └────────────┘
        │
┌───────▼──────┐
│ AsyncStorage │  ← Theme mode & dynamic enrollments
└──────────────┘
```

### Architecture Principles

1. **Unidirectional data flow** — Screens read from the data layer and context; enrollment changes flow through `EnrollmentContext` and persist to AsyncStorage.
2. **Separation of concerns** — Navigation, UI components, business logic (context), and data access are in distinct folders.
3. **Theme-aware styling** — All screens use `useThemedStyles()` so dark/light mode applies consistently without prop drilling.
4. **Type-safe navigation** — Route params are defined in `src/types/index.ts` via `RootStackParamList`, `AuthStackParamList`, and `MainTabParamList`.
5. **Mock-first design** — JSON data and helper functions in `src/data/` mirror what a future REST/GraphQL API would return.

### Component Hierarchy

```
App
└── SafeAreaProvider
    └── ThemeProvider
        └── EnrollmentProvider
            └── GestureHandlerRootView
                └── RootNavigator
                    └── NavigationContainer
                        └── Stack Navigator
                            ├── Splash
                            ├── Auth (nested Stack)
                            ├── Main (Tabs + DrawerProvider + AppDrawer)
                            ├── CourseDetails
                            ├── Enroll
                            ├── EnrollmentSuccess
                            └── Lesson
```

---

## Project Structure

```
tensorik-LMS-App/
├── App.tsx                  # Root component — providers & navigator
├── index.ts                 # Expo entry point
├── app.json                 # Expo configuration
├── assets/                  # App icons, splash, favicon
├── src/
│   ├── components/
│   │   ├── buttons/         # PrimaryButton, SecondaryButton
│   │   ├── cards/           # CourseCard, LessonItem, ContinueLearningCard
│   │   ├── common/          # Avatar, Badge, ProgressBar, ScreenHeader, ThemeToggle
│   │   ├── inputs/          # TextInput, SearchBar
│   │   └── loaders/         # LoadingState
│   ├── constants/           # Layout constants (tab bar height, etc.)
│   ├── context/
│   │   └── EnrollmentContext.tsx   # Course enrollment state + AsyncStorage
│   ├── data/
│   │   ├── courses.json
│   │   ├── categories.json
│   │   ├── lessons.json
│   │   ├── profile.json
│   │   └── index.ts         # Data accessors (getCourseById, getLessonById, …)
│   ├── hooks/
│   │   ├── useAppHeader.ts
│   │   ├── useScrollBottomPadding.ts
│   │   └── useThemedStyles.ts
│   ├── navigation/
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── MainTabNavigator.tsx
│   │   ├── AppDrawer.tsx
│   │   └── DrawerContext.tsx
│   ├── screens/
│   │   ├── Splash/
│   │   ├── Auth/            # Login, Register, ForgotPassword
│   │   ├── Dashboard/
│   │   ├── Courses/         # Listing, Details, Enroll, Success
│   │   ├── Lessons/
│   │   ├── MyLearning/
│   │   └── Profile/
│   ├── theme/
│   │   ├── ThemeContext.tsx # Dark/light mode + persistence
│   │   ├── palettes.ts      # Color tokens per theme
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   ├── radius.ts
│   │   └── shadows.ts
│   ├── types/
│   │   └── index.ts         # Course, Lesson, UserProfile, navigation types
│   └── utils/
│       └── navigation.ts    # Tab navigation helpers
├── package.json
└── tsconfig.json
```

---

## Navigation Flow

```
                    ┌──────────┐
                    │  Splash  │  (3s branded loading)
                    └────┬─────┘
                         │
                    ┌────▼─────┐
                    │   Auth   │
                    │ ┌──────┐ │
                    │ │Login │◄──────┐
                    │ └──┬───┘       │
                    │ ┌──▼───────┐   │
                    │ │ Register │   │
                    │ └──────────┘   │
                    │ ┌────────────┐ │
                    │ │Forgot Pass │ │
                    │ └────────────┘ │
                    └────┬─────────┘
                         │
              ┌──────────▼──────────┐
              │    Main (Tabs)      │◄── AppDrawer (slide menu)
              │ ┌─────┬─────┬─────┐ │
              │ │Home │Crses│Learn│Profile
              │ └─────┴─────┴─────┘ │
              └──────────┬──────────┘
                         │ tap course
              ┌──────────▼──────────┐
              │   Course Details    │
              └──────────┬──────────┘
                         │ enroll
              ┌──────────▼──────────┐
              │       Enroll        │
              └──────────┬──────────┘
                         │
              ┌──────────▼──────────┐
              │ Enrollment Success  │
              └──────────┬──────────┘
                         │ start lesson
              ┌──────────▼──────────┐
              │       Lesson        │
              │ (Overview/Notes/    │
              │  Resources/Discuss) │
              └─────────────────────┘
```

---

## State Management

| State | Mechanism | Persistence |
|-------|-----------|-------------|
| Theme (dark/light) | `ThemeContext` | AsyncStorage (`@lumina_theme_mode`) |
| Course enrollments | `EnrollmentContext` | AsyncStorage (`@lumina_enrolled_courses`) |
| Drawer open/close | `DrawerContext` | In-memory only |
| Course/lesson data | Static JSON + helper functions | Bundled assets |
| Navigation | React Navigation | Session only |

### Enrollment Flow

```
User taps "Enroll" on CourseDetails
        │
        ▼
EnrollScreen → enrollCourse(courseId)
        │
        ▼
EnrollmentContext updates enrolledIds[]
        │
        ├──► AsyncStorage persists new IDs
        └──► MyLearning & Dashboard reflect enrolled courses
```

---

## Design System

The theme module provides a consistent design language:

- **Colors** — `darkPalette` / `lightPalette` with semantic tokens (`primary`, `textPrimary`, `borderSubtle`, etc.)
- **Typography** — `createTypography(colors)` generates text styles tied to the active palette
- **Spacing** — Standardized scale (`xxs` → `xxl`)
- **Radius** — Border radius tokens (`sm`, `md`, `lg`, `full`)
- **Shadows** — Elevation presets for cards and tab bar

Screens consume tokens via:

```typescript
const styles = useThemedStyles(createStyles);
// createStyles receives { colors, typography } from the active theme
```

---

## Data Layer

All content is served from JSON files in `src/data/`:

| File | Contents |
|------|----------|
| `courses.json` | Course catalog (title, price, level, category, images) |
| `categories.json` | Filter categories with icons |
| `lessons.json` | Lesson details, curriculum, instructors, schedule, enrolled courses |
| `profile.json` | Mock user profile |

Key accessor functions in `src/data/index.ts`:

- `getCourseById(id)` — Single course lookup
- `getCourseDetail(id)` — Full course with curriculum & includes
- `getLessonById(id)` — Lesson with notes, resources, next lesson
- `getCoursesByCategory(categoryId)` — Filtered listing
- `getRecommendedCourses()` — Dashboard recommendations
- `getInstructorById(id)` — Instructor profile

---

## Screens

| Screen | Description |
|--------|-------------|
| **Splash** | Branded loading with animated progress bar |
| **Login / Register / Forgot Password** | Auth UI with form validation styling |
| **Dashboard (Home)** | Welcome card, continue learning, schedule, categories, recommendations |
| **Courses** | Search bar, category chips, scrollable course grid |
| **Course Details** | Hero image, curriculum accordion, instructor info, enroll/continue CTA |
| **Enroll** | Enrollment confirmation with course summary |
| **Enrollment Success** | Success animation and navigation to lessons |
| **Lesson** | Video player placeholder, tabbed content (Overview, Notes, Resources, Discussion) |
| **My Learning** | Enrolled/completed courses, learning activity metrics |
| **Profile** | Avatar, stats, daily goal progress, settings, theme toggle, logout |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/go) app on your phone (optional, for device testing)

### Installation

```bash
# Clone the repository
git clone https://github.com/Anamika-hub-lang/tensorik-LMS-App.git
cd tensorik-LMS-App

# Install dependencies
npm install

# Start the development server
npm start
```

### Run on Device / Emulator

| Command | Action |
|---------|--------|
| `npm start` | Start Expo dev server (scan QR with Expo Go) |
| `npm run android` | Open on Android emulator/device |
| `npm run ios` | Open on iOS simulator (macOS only) |
| `npm run web` | Run in web browser |

---

## Scripts

```json
{
  "start": "expo start",
  "android": "expo start --android",
  "ios": "expo start --ios",
  "web": "expo start --web"
}
```

---

## Future Enhancements

- [ ] Connect to a real backend API (REST or GraphQL)
- [ ] User authentication with JWT / OAuth
- [ ] Video streaming integration (HLS / YouTube / Vimeo)
- [ ] Push notifications for schedule reminders
- [ ] Offline lesson downloads
- [ ] Quiz & assessment modules
- [ ] Certificate generation
- [ ] Admin panel integration

---

## License

See [LICENSE](LICENSE) for details.

---

**Repository:** [github.com/Anamika-hub-lang/tensorik-LMS-App](https://github.com/Anamika-hub-lang/tensorik-LMS-App)
