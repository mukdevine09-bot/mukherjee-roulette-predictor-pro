# Android APK build

This package includes a responsive offline-first dashboard in `www/`. The APK binary is not included because this build environment does not have the Android SDK/Gradle toolchain.

## Build an installable APK
1. Install Android Studio on a computer and create a new **Empty Views Activity** project (Kotlin).
2. Set application name to `Mukherjee Roulette AI Pro` and package ID to `com.mukherjee.rouletteai`.
3. Copy the contents of this package's `www/` folder into `app/src/main/assets/`.
4. In the Activity, use an Android WebView with JavaScript enabled and load `file:///android_asset/index.html`.
5. Build > Build Bundle(s) / APK(s) > Build APK(s). For release distribution, generate a signed APK.

The app is a tracker and statistical summary tool, not a reliable next-spin predictor. Roulette outcomes are random.


## Mobile dashboard update
The dashboard now uses a portrait-first layout with a FON group analyzer. FON group mappings must be entered from verified lesson notes; unclear whiteboard values are not hardcoded.
