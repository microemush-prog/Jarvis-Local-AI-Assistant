# Jarvis Android Project

This folder contains an Android Studio project that wraps the Jarvis web application in a WebView, allowing it to be run as a native Android app.

## Prerequisites

- [Android Studio](https://developer.android.com/studio) installed.
- A build system for the root web project (e.g., Vite, Create React App). The current setup does not include one, but it is required to bundle the TypeScript/React code.

## Setup and Build Steps

The core web application is written in React and TypeScript (`.tsx`). It must be compiled/bundled into static HTML, JavaScript, and CSS files before it can be used in the Android app.

### 1. Build the Web App

From the root directory of this project, you need to run a build command. If you were using a tool like Vite, this would typically be:

```bash
npm install
npm run build
```

This command should generate a `dist` (or `build`) folder containing `index.html` and other static assets.

### 2. Copy Assets to the Android Project

Once the web app is built, copy the entire contents of the `dist` (or `build`) folder into the `android/app/src/main/assets/` directory.

**Overwrite the existing placeholder files in the `assets` directory.**

Your `android/app/src/main/assets/` directory should look something like this after copying:

```
assets/
├── index.html
├── index.js  (or similar bundled JS file)
└── ... (any other assets like CSS, images, etc.)
```

### 3. Open in Android Studio

Open the `android` folder as a project in Android Studio.

### 4. Run the App

Android Studio will sync the Gradle project. Once it's done, you can build and run the app on an emulator or a physical Android device. The app will launch and load your web application from the local assets.

## How it Works

- `MainActivity.kt`: The main entry point of the Android app. It creates a `WebView`.
- `WebView`: A component that renders web pages. We configure it to load `file:///android_asset/index.html`.
- `AndroidManifest.xml`: Declares necessary permissions, such as `INTERNET` (for web searches) and `RECORD_AUDIO` (for voice commands).
- `assets/`: This special directory holds the static files of your web app.