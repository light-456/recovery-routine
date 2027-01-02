// npm run test:rules 로 실행한다. 가짜 Firestore(에뮬레이터)에만 연결한다.
import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { deleteApp, initializeApp } from 'firebase/app'
import {
  addDoc, collection, connectFirestoreEmulator, deleteDoc, doc, getDoc, getFirestore, serverTimestamp, setLogLevel,
  updateDoc,
} from 'firebase/firestore/lite'
import { toRoutine } from '../src/lib/routine.js'
import { CASES } from './cases.js'

const [host, port] = (process.env.FIRESTORE_EMULATOR_HOST ?? '').split(':')
if (!port) throw new Error('npm run test:rules 로 실행해 주세요.')

setLogLevel('silent') // 거절이 정상인 시험이 많아 기록을 끈다

const apps = []
const connect = (uid) => {
  const app = initializeApp({ projectId: 'demo-recovery-routine', apiKey: 'fake' }, uid ?? 'visitor')
  apps.push(app)
  const db = getFirestore(app)
  connectFirestoreEmulator(db, host, Number(port), uid ? { mockUserToken: { sub: uid } } : {})
  return collection(db, 'routines')
}
after(() => Promise.all(apps.map(deleteApp)))

const mine = connect('owner')
const other = connect('other')
const visitor = connect()

const sample = toRoutine(CASES[0].form)
const create = (routines, data, extra) => addDoc(routines, { ...data, ownerId: 'owner', createdAt: serverTimestamp(), ...extra })
const check = (request, ok) => (ok ? request : assert.rejects(request, { code: 'permission-denied' }))

// 폼과 규칙의 기준이 같은가: 같은 예시를 등록과 수정에 모두 넣어 본다
for (const { name, form, ok } of CASES) {
  test(`규칙: ${name} → ${ok ? '저장' : '거절'}`, async () => {
    await check(create(mine, toRoutine(form)), ok)
    const { id } = await create(mine, sample)
    await check(updateDoc(doc(mine, id), toRoutine(form)), ok)
  })
}

// 폼에서는 만들 수 없지만 직접 보낼 수는 있는 값
const last = (value) => [...Array(11).fill('쉽니다.'), value]
const DIRECT = {
  '순서에 숫자': { steps: [1] },
  '순서에 참/거짓': { steps: [true] },
  '순서에 null': { steps: [null] },
  '순서에 묶음': { steps: [{ text: '쉽니다.' }] },
  '순서에 빈 글자': { steps: ['쉽니다.', ''] },
  '순서에 띄어쓰기뿐인 글': { steps: ['쉽니다.', '  '] },
  '12번째 순서가 숫자': { steps: last(1) },
  '12번째 순서가 빈 글자': { steps: last('') },
  '순서가 배열이 아님': { steps: '쉽니다.' },
  '제목이 숫자': { title: 1 },
  '시간이 글자': { minutes: '3' },
  '모르는 칸': { admin: true },
  '등록한 때를 마음대로 정함': { createdAt: new Date(0) },
}
for (const [name, extra] of Object.entries(DIRECT)) {
  test(`규칙: ${name} → 거절`, () => check(create(mine, sample, extra), false))
}

test('규칙: 보기는 누구나, 고치고 지우기는 등록한 사람만', async () => {
  const { id } = await create(mine, sample)
  assert.equal((await getDoc(doc(visitor, id))).data().title, sample.title)
  await check(create(visitor, sample), false)
  await check(create(other, sample), false) // 남의 이름으로 등록
  for (const routines of [visitor, other]) {
    await check(updateDoc(doc(routines, id), { title: '바꿈' }), false)
    await check(deleteDoc(doc(routines, id)), false)
  }
  await check(updateDoc(doc(mine, id), { ownerId: 'other' }), false)
  await deleteDoc(doc(mine, id))
  assert.equal((await getDoc(doc(mine, id))).exists(), false)
})
