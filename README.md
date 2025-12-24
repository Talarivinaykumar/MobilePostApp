# PostFeedApp - React Native Posts Feed

A production-ready React Native mobile application that displays posts from a public API with search functionality, infinite scrolling, and local data persistence.

## Features

- **📱 Cross-platform**: Works on both Android and iOS
- **🔍 Search**: Real-time search with debouncing
- **♾️ Infinite Scrolling**: Smooth pagination for large datasets
- **💾 Local Storage**: Data persistence using AsyncStorage
- **🔄 App Lifecycle**: Proper handling of app states (foreground/background)
- **⚡ Performance**: Optimized FlatList rendering
- **🎯 Redux**: Centralized state management
- **📐 TypeScript**: Full type safety
- **🛡️ Error Handling**: Comprehensive error boundaries and user feedback

## Tech Stack

- **React Native CLI** (no Expo)
- **TypeScript**
- **Redux Toolkit** for state management
- **React Navigation** for navigation
- **AsyncStorage** for local data persistence
- **React Hooks** (functional components only)

## API

Uses the [DummyJSON Posts API](https://dummyjson.com/posts) for fetching posts data.

## Project Structure

```
src/
├── api/
│   └── postsApi.ts          # API service layer
├── app/
│   └── store.ts             # Redux store configuration
├── components/
│   ├── ErrorBoundary.tsx    # Error boundary component
│   ├── Loader.tsx           # Loading indicator
│   └── PostItem.tsx         # Post list item component
├── features/
│   └── posts/
│       ├── postsSlice.ts    # Redux slice for posts
│       └── postsTypes.ts    # TypeScript interfaces
├── navigation/
│   └── AppNavigator.tsx     # Navigation configuration
├── screens/
│   ├── HomeScreen.tsx       # Main posts feed
│   ├── PostDetailScreen.tsx # Post details view
│   └── SearchScreen.tsx     # Search functionality
└── utils/
    ├── debounce.ts          # Debounce utility
    ├── performance.ts       # Performance optimizations
    └── storage.ts           # AsyncStorage utilities
```

## Installation & Setup

### Prerequisites

- Node.js (>= 20)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Install Dependencies

```bash
cd PostFeedApp
npm install
```

### iOS Setup

```bash
cd ios && pod install && cd ..
```

### Run the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## Key Features Implementation

### 1. State Management (Redux)
- Centralized state with Redux Toolkit
- Async thunks for API calls
- Separate state for main feed and search results
- Error handling and loading states

### 2. Performance Optimizations
- FlatList with `getItemLayout` for consistent item heights
- `removeClippedSubviews` for memory efficiency
- Optimized batch rendering settings
- Memoized callbacks and components

### 3. Local Data Persistence
- AsyncStorage for caching posts
- Search results caching with expiration
- Data restoration on app restart
- Background/foreground state handling

### 4. Search Functionality
- Debounced search input (500ms delay)
- Separate search results state
- Search result caching
- Infinite scrolling for search results

### 5. Error Handling
- Error boundaries for crash prevention
- User-friendly error messages
- Retry mechanisms
- Network error handling

### 6. App Lifecycle Management
- Proper handling of app state changes
- Data restoration when app comes to foreground
- Memory cleanup on component unmount

## Screens

### 1. Home Screen
- Displays paginated list of posts
- Pull-to-refresh functionality
- Infinite scrolling
- Search button in header
- Error handling with retry option

### 2. Search Screen
- Real-time search with debouncing
- Search results with infinite scrolling
- Empty states and error handling
- Search query persistence

### 3. Post Detail Screen
- Full post content display
- Post statistics (views, likes, dislikes)
- Tags display
- Metadata information

## Performance Considerations

- **List Optimization**: Implemented `getItemLayout`, `removeClippedSubviews`, and optimal batch settings
- **Memory Management**: Proper cleanup of event listeners and subscriptions
- **Network Efficiency**: Debounced search requests and result caching
- **State Optimization**: Normalized state structure and selective re-renders

## Testing

```bash
npm test
```

## Build for Production

**Android:**
```bash
cd android && ./gradlew assembleRelease
```

**iOS:**
Build through Xcode for production release.

## Code Quality

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **Consistent naming conventions**
- **Modular architecture**

## Future Enhancements

- [ ] Offline support with sync
- [ ] Push notifications
- [ ] User authentication
- [ ] Post creation/editing
- [ ] Image caching
- [ ] Dark mode support
- [ ] Unit and integration tests

## License

This project is for demonstration purposes.