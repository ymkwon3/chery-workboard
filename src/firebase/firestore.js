import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  getDoc,
} from 'firebase/firestore'
import { db } from './config'

const CARDS_COLLECTION = 'cards'
const COLUMNS_COLLECTION = 'columns'

// 컬럼 구독
export function subscribeToColumns(callback) {
  return onSnapshot(collection(db, COLUMNS_COLLECTION), (snapshot) => {
    const columns = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => a.order - b.order)
    callback(columns)
  })
}

// 카드 구독
export function subscribeToCards(callback) {
  return onSnapshot(collection(db, CARDS_COLLECTION), (snapshot) => {
    const cards = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => (a.createdAt?.seconds ?? 0) - (b.createdAt?.seconds ?? 0))
    callback(cards)
  })
}

// 컬럼 추가
export async function addColumn(title, order) {
  return addDoc(collection(db, COLUMNS_COLLECTION), { title, order, createdAt: serverTimestamp() })
}

// 컬럼 수정
export async function updateColumn(columnId, data) {
  return updateDoc(doc(db, COLUMNS_COLLECTION, columnId), data)
}

// 컬럼 삭제
export async function deleteColumn(columnId) {
  return deleteDoc(doc(db, COLUMNS_COLLECTION, columnId))
}

// 카드 추가
export async function addCard(columnId, cardData) {
  return addDoc(collection(db, CARDS_COLLECTION), {
    ...cardData,
    columnId,
    createdAt: serverTimestamp(),
  })
}

// 카드 수정
export async function updateCard(cardId, data) {
  return updateDoc(doc(db, CARDS_COLLECTION, cardId), data)
}

// 카드 삭제
export async function deleteCard(cardId) {
  return deleteDoc(doc(db, CARDS_COLLECTION, cardId))
}

// 아카이브
export async function archiveCard(cardId) {
  const ref = doc(db, CARDS_COLLECTION, cardId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return
  await addDoc(collection(db, 'archived_cards'), {
    ...snap.data(),
    archivedAt: serverTimestamp(),
  })
  await deleteDoc(ref)
}

// 아카이브 복원
export async function restoreCard(archivedCardId) {
  const ref = doc(db, 'archived_cards', archivedCardId)
  const snap = await getDoc(ref)
  if (!snap.exists()) return
  const { archivedAt, ...cardData } = snap.data()
  await addDoc(collection(db, CARDS_COLLECTION), cardData)
  await deleteDoc(ref)
}

// 아카이브 구독
export function subscribeToArchivedCards(callback) {
  return onSnapshot(collection(db, 'archived_cards'), (snapshot) => {
    const cards = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => (b.archivedAt?.seconds ?? 0) - (a.archivedAt?.seconds ?? 0))
    callback(cards)
  })
}
