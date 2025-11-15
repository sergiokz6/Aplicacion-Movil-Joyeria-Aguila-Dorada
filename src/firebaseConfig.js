import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAdFDuVt9vtIEJBcSOcD9BAXdKYTidLX7E',
  authDomain: 'joyeria-aguila-dorada.firebaseapp.com',
  projectId: 'joyeria-aguila-dorada',
  storageBucket: 'joyeria-aguila-dorada.firebasestorage.app',
  messagingSenderId: '33883804581',
  appId: '1:33883804581:web:fdd301bb1f6c0e12914e4c',
};

let app;
let auth;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} else {
  app = getApp();
  auth = getAuth(app);
}

const db = getFirestore(app);

export { auth, db };
