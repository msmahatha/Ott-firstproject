# 📱 APK Build Guide — First_app

> **Package:** `com.jiohotstar.app`  
> **Framework:** Expo SDK 54 + React Native 0.81  
> **Last Updated:** March 25, 2026

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Option A — EAS Cloud Build (Recommended)](#2-option-a--eas-cloud-build-recommended)
3. [Option B — Local Gradle Build](#3-option-b--local-gradle-build)
4. [Signing for Production](#4-signing-for-production)
5. [Troubleshooting](#5-troubleshooting)

---

## 1. Prerequisites

### Common Requirements

| Tool | Version | Install |
|------|---------|---------|
| Node.js | ≥ 18 | `brew install node` |
| npm | ≥ 9 | Comes with Node.js |
| Expo CLI | Latest | `npm install -g expo-cli` |

### For EAS Cloud Build

| Tool | Install |
|------|---------|
| EAS CLI | `npm install -g eas-cli` |
| Expo Account | [Sign up at expo.dev](https://expo.dev/signup) |

### For Local Gradle Build

| Tool | Version | Notes |
|------|---------|-------|
| Java JDK | 17 | `brew install openjdk@17` |
| Android Studio | Latest | [Download](https://developer.android.com/studio) |
| Android SDK | API 36 | Install via Android Studio SDK Manager |
| NDK | 27.1.12297006 | Install via SDK Manager → SDK Tools |

---

## 2. Option A — EAS Cloud Build (Recommended)

This is the **easiest** approach. Expo builds the APK in the cloud — no Android SDK needed locally.

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

### Step 2: Log in to Expo

```bash
eas login
```

### Step 3: Build the APK

The project already has an `eas.json` configured with a `preview` profile for APK builds:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

Run the build:

```bash
cd /Users/madhusudanmahatha/First_app
eas build -p android --profile preview
```

### Step 4: Download the APK

Once the build completes (typically 10-20 minutes), you'll get a download URL in the terminal. You can also find it at:

> **https://expo.dev** → Your Project → Builds

### Quick Reference

```bash
# Full command sequence
npm install -g eas-cli
eas login
eas build -p android --profile preview

# For production AAB (for Play Store):
eas build -p android --profile production
```

---

## 3. Option B — Local Gradle Build

Build the APK directly on your machine using Gradle.

### Step 1: Install Android Studio & SDK

1. Download and install [Android Studio](https://developer.android.com/studio).
2. Open Android Studio → **Settings** → **SDK Manager**.
3. Install:
   - **SDK Platforms:** Android 14 (API 36)
   - **SDK Tools:** Android SDK Build-Tools 36.0.0, NDK 27.1.12297006, CMake

### Step 2: Set Environment Variables

Add to your `~/.zshrc`:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

Then reload:

```bash
source ~/.zshrc
```

### Step 3: Create `local.properties`

```bash
echo "sdk.dir=$HOME/Library/Android/sdk" > /Users/madhusudanmahatha/First_app/android/local.properties
```

### Step 4: Install Dependencies

```bash
cd /Users/madhusudanmahatha/First_app
npm install
```

### Step 5: Build the APK

```bash
cd android
./gradlew assembleRelease
```

### Step 6: Find the APK

The built APK will be at:

```
android/app/build/outputs/apk/release/app-release.apk
```

### Quick Reference

```bash
# Full command sequence
source ~/.zshrc
cd /Users/madhusudanmahatha/First_app
npm install
cd android
echo "sdk.dir=$HOME/Library/Android/sdk" > local.properties
./gradlew assembleRelease

# APK output path:
# android/app/build/outputs/apk/release/app-release.apk
```

---

## 4. Signing for Production

> [!CAUTION]
> The current `build.gradle` uses the **debug keystore** for release builds. This is fine for testing but **NOT for Play Store distribution**.

### Generate a Production Keystore

```bash
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore my-release-key.keystore \
  -alias my-key-alias \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

### Configure in `android/app/build.gradle`

Replace the release signing config:

```groovy
signingConfigs {
    release {
        storeFile file('my-release-key.keystore')
        storePassword 'YOUR_STORE_PASSWORD'
        keyAlias 'my-key-alias'
        keyPassword 'YOUR_KEY_PASSWORD'
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        // ... rest stays the same
    }
}
```

> [!TIP]
> Store passwords in `~/.gradle/gradle.properties` instead of hardcoding them:
> ```properties
> MYAPP_RELEASE_STORE_PASSWORD=yourpassword
> MYAPP_RELEASE_KEY_PASSWORD=yourpassword
> ```
> Then reference them as `findProperty('MYAPP_RELEASE_STORE_PASSWORD')` in the gradle file.

---

## 5. Troubleshooting

| Issue | Solution |
|-------|----------|
| `SDK location not found` | Create `android/local.properties` with `sdk.dir=/path/to/sdk` or set `ANDROID_HOME` env variable |
| `Could not determine java version` | Install JDK 17: `brew install openjdk@17` |
| `Execution failed for task ':app:bundleReleaseJsAndAssets'` | Run `npx expo export:embed` first, or ensure Metro bundler is not running |
| `Build timed out` on EAS | Retry the build — cloud builds can sometimes timeout due to queue |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Uninstall the existing app from the device first |
| `Gradle daemon out of memory` | Add `org.gradle.jvmargs=-Xmx4096m` to `android/gradle.properties` |

---

## Build Profiles Summary

| Profile | Command | Output | Use Case |
|---------|---------|--------|----------|
| Preview (APK) | `eas build -p android --profile preview` | `.apk` | Testing / direct install |
| Production (AAB) | `eas build -p android --profile production` | `.aab` | Play Store upload |
| Local Debug | `./gradlew assembleDebug` | `.apk` | Development |
| Local Release | `./gradlew assembleRelease` | `.apk` | Testing release build locally |
