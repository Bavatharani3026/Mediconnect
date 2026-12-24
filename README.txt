npx create-expo-app@latest MediApp --template blank
cd MediApp
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context @supabase/supabase-js @react-native-async-storage/async-storage react-native-url-polyfill expo-notifications
(copy App.js and the src folder into MediApp, replacing App.js)
npx expo start   -> scan the QR code with Expo Go on your phone
