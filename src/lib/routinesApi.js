import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, serverTimestamp, updateDoc,
} from 'firebase/firestore/lite'
import { db } from './firebase.js'

// Firestore와 이야기하는 유일한 파일. 화면은 아래 함수만 쓴다.
const routines = collection(db, 'routines')

const fromDoc = (snapshot) => ({ id: snapshot.id, ...snapshot.data() })

// 목록: 새로 등록한 것부터
export async function fetchRoutines() {
  const { docs } = await getDocs(query(routines, orderBy('createdAt', 'desc')))
  return docs.map(fromDoc)
}

// 상세: 루틴 하나, 없으면 null
export async function fetchRoutine(id) {
  const snapshot = await getDoc(doc(routines, id))
  return snapshot.exists() ? fromDoc(snapshot) : null
}

// 등록: 새 루틴의 id. ownerId는 누가 고칠 수 있는지 정하는 표시다.
export async function createRoutine(data, ownerId) {
  const ref = await addDoc(routines, { ...data, ownerId, createdAt: serverTimestamp() })
  return ref.id
}

export const updateRoutine = (id, data) => updateDoc(doc(routines, id), data)

export const deleteRoutine = (id) => deleteDoc(doc(routines, id))
