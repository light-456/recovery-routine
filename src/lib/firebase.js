import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
// lite 판은 요청이 실패하면 바로 알려 준다. 기본 판은 인터넷이 끊기면 다시 이어질 때까지 기다려서 에러를 보여 줄 수 없다.
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite'

const env = import.meta.env

// 배포 화면에 붙여 넣다가 딸려 온 공백과 따옴표를 없앤다
const clean = (value) => value?.trim().replace(/^["']|["',]+$/g, '')

const app = initializeApp({
  apiKey: clean(env.VITE_FIREBASE_API_KEY),
  authDomain: clean(env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: clean(env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: clean(env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: clean(env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: clean(env.VITE_FIREBASE_APP_ID),
})

export const auth = getAuth(app)
export const db = getFirestore(app)

// 시험할 때는 진짜 데이터 대신 내 컴퓨터의 가짜 Firebase를 쓴다
if (env.VITE_USE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}
