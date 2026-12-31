import {
  createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut,
} from 'firebase/auth'
import { auth } from './firebase.js'

export const watchUser = (onChange) => onAuthStateChanged(auth, onChange)
export const logIn = (email, password) => signInWithEmailAndPassword(auth, email, password)
export const signUp = (email, password) => createUserWithEmailAndPassword(auth, email, password)
export const logOut = () => signOut(auth)

const WRONG = '이메일이나 비밀번호가 맞지 않습니다.' // 어느 쪽이 틀렸는지는 알려 주지 않는다

const MESSAGES = {
  'auth/invalid-credential': WRONG,
  'auth/user-not-found': WRONG,
  'auth/wrong-password': WRONG,
  'auth/email-already-in-use': '이미 가입한 이메일입니다. 로그인해 주세요.',
  'auth/invalid-email': '이메일 주소를 다시 확인해 주세요.',
  'auth/weak-password': '비밀번호를 더 길게 정해 주세요.',
  'auth/password-does-not-meet-requirements': '비밀번호를 더 길고 복잡하게 정해 주세요.',
  'auth/too-many-requests': '여러 번 실패해 잠시 막혔습니다. 조금 뒤에 다시 시도해 주세요.',
  'auth/network-request-failed': '인터넷 연결을 확인하고 다시 시도해 주세요.',
}

export const authErrorMessage = (error) => MESSAGES[error.code] ?? '요청에 실패했습니다. 잠시 뒤 다시 시도해 주세요.'
