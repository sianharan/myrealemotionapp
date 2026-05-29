import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Firebase 웹 앱 설정값은 .env.local 에서 읽어옵니다.
// (Vite 에서는 VITE_ 접두사가 붙은 환경변수만 클라이언트에 노출됩니다.)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)

// Firestore(텍스트 데이터)와 Storage(그림 파일) 인스턴스를 내보냅니다.
export const db = getFirestore(app)
export const storage = getStorage(app)
