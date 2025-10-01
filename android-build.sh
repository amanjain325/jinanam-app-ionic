# rm -rf android/app/build
# rm -rf android/.gradle
npm run build
npx cap sync android
cd android && ./gradlew assembleDebug