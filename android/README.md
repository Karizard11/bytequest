# ByteQuest 13.5.0 for Android

## Updating from 10.0.1 through 13.4.0

Install the new APK over the previous ByteQuest app. Keep your current app installed. The package name and release signing key are unchanged. You can also export a backup from Settings before updating.

## Learning before a question

Guided questions open on Learn. Read the explanation, inspect the example and tap Try it when ready. Python lesson 4 lets you swap two instructions and compare output. Lesson 9 introduces syntax repair after you have written working programs. JavaScript starts with a clickable page. Python introduces functions in lesson 45 and JavaScript covers named functions in lesson 33. Completed review labs are available from the original lesson. In Rust lesson 6 you can change the passenger count and inspect the fixed limit. Return to Learn to revisit these demonstrations while keeping your work in Activity. Exploring examples is ungraded. Requesting a full answer marks the attempt as guided.

The Rust lab supports a learning subset. Its rover exercise supplies loaded, checks different loads and also changes the capacity to see whether your calculation uses the constant. Some examples later in the course demonstrate full Rust features outside that subset.

## Understanding a solution

In Courses, open Python and choose lesson 6, Choose descriptive names. Use any name to store the integer 3. The next task supplies that variable with different values. Write a calculation that works across all three groups. The results show which examples passed. Readability suggestions are optional. Try another name or calculation when replaying.

Guided Python and JavaScript practice runs in local workers. Other courses can use a related coding task from the same module. Project repairs marked Guided repair use structural checks and do not compile the source. They can require the supplied names and operations. Back up your progress before updating. Previously earned marks stay intact. Replaced exercises start a separate draft so an older fragment is not loaded into a new program.

## Phone controls

- Use Adventure, Island, Arcade, Library and Projects along the bottom of the screen. On wide landscape screens the main controls sit on the left.
- During lessons and activities the bottom bar changes to match the task. Tap Menu to switch areas. Back first closes an open menu, then returns from a lesson editor to the task. Lesson tools opens notes, practice and related activities.

- On Island, choose Mission for the current task, Map for the town and Explore for chapters, sailing, challenges, creative mode and other destinations. You can tap each chapter step. Build and Reward explain the requirements before you spend resources or advance a shift.
- In a workshop, switch between Code & results and Example & tests. Use Done on the symbol row to leave the editor. In lessons use the bottom bar to move between instructions, work and feedback.
- In Courses, tap a topic to view its courses, then tap the topic heading to return to the grid. You can also filter or search. Tap More for learning paths, practice and other tools. Use the chapter picker for each group of ten lessons. The additional activities sit under Projects & extra practice.
- In Projects, use the range picker, Previous and Next to move between groups of four projects. Filter by difficulty, district or search term. Tap More for capstones, Sandbox, Dispatch and Portfolio.

## Play on a phone

Copy ByteQuest-Android.apk to an Android device and tap the file in the Downloads or Files app. Choose Install and then Open. This is a locally signed APK for direct installation. It has no Play Store listing. If your device prevents direct installation, the standalone ByteQuest.html in the full game collection also runs offline in a current browser.

The APK targets Android 15 and declares Android 9 as its minimum. Use a current Android System WebView. A phone that can install the APK may still have an outdated browser component or insufficient RAM for the larger scientific labs.

Open Island and tap Build Harbor. Finish the first puzzle, then open the coding workshop. Tap a line to type. The scrolling shortcut row includes indentation, quotes, brackets and other programming symbols. Run checks tests the code on the phone. Android Back closes a dialog or returns to the last area. From the first screen it backgrounds the app.

The app bundles the web edition, including 117 courses including the project tracks, the island, the Arcade and all 14 sandbox starters. It does not include the Windows Unreal city stage. The app does not request internet access. The first run of a large Python library can take extra time and memory.

Code shortcuts appear while typing. Use Done to dismiss them. Settings includes a code keyboard preference and a local playtest log with CSV export and a copyable preview.

## Progress

Your phone starts with its own local progress. Settings → Export save writes a JSON backup to a location you choose. Keep a backup before clearing application data or uninstalling. Settings → Import save reads a ByteQuest JSON backup or a copy of the Windows Adventure.sav. Review the summary before replacing the phone's progress. Devices do not sync automatically.

Auto Backup includes the WebView default profile’s Local Storage and IndexedDB directories. Restore depends on Android backup settings, available quota and WebView storage layout. Keep a separate JSON export. Haptics use the private game port and respect both Reduce motion and the Haptic feedback switch.

## Google Play app bundle

The direct APK stays on API 35 with all labs bundled. The Gradle project targets API 36 and uses [Play Asset Delivery](https://developer.android.com/guide/playcore/asset-delivery/integrate-java). Use JDK 17, SDK Platform 36, Gradle 8.11.1 and the Android SDK path in `ANDROID_HOME`. From the repository root after `npm run build`, or from the extracted Android source folder containing `android/`, run

```sh
python3 android/gradle/prepare.py
gradle -p android/gradle :app:bundleRelease
```

Run the preparation step again after each web or shell rebuild. It stages the base page, shared manifest rules, resources and Java source. The core lab installs with the game. Science, solar, ml, studio, PHP and Ruby download through Play on first use. Keep the app open and retry if a download times out. The standalone APK remains fully offline.

The release bundle under `android/gradle/app/build/outputs/bundle/release/` needs upload signing through Android Studio or a private signing configuration. Keep credentials outside the repository. Before publishing, test on-demand installs and backup restore on a device through the Play internal testing track. See [Android Auto Backup](https://developer.android.com/identity/data/autobackup).

## Rebuild the Android package

This folder belongs at work/android in the complete project. The Android source ZIP also includes the compiled game page, icon and local labs needed to repackage it. If you change the original game code, run npm ci and npm run build in work before rebuilding Android.

Use Python 3.11 or later, a JDK such as JDK 21, Android SDK Platform 35 and Android Build Tools 35.0.0. Put java, keytool and javac on PATH. Set ANDROID_HOME to the Android SDK directory, then run build.ps1 in PowerShell on Windows. For custom SDK layouts set ANDROID_JAR and ANDROID_BUILD_TOOLS explicitly.

The Windows build script creates a private release key on first use in the current user's .android/ByteQuest folder. The credential uses Windows user protection. Preserve the original key and credentials securely for future updates. No private signing material belongs in the source ZIP. Rebuilding with a different key produces a separately signed app that cannot update the installed one in place.

On other platforms, supply ANDROID_JAR, ANDROID_BUILD_TOOLS, BYTEQUEST_STORE and BYTEQUEST_PASSWORD before running python build.py. The store must contain alias bytequest. The build verifies alignment, APK signature, ZIP integrity and the embedded assets before writing the APK and its SHA-256 file into outputs.

With Chrome and Playwright for Python installed, run python teaching-check.py, python application-check.py, python phone-check.py, python screen-check.py, python touch-check.py and python ui-audit.py. They use the signed APK as their only game asset source. These tests simulate touch and viewport changes. Device installation and Android picker checks require an emulator or a phone.
