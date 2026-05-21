import { useState, useEffect } from 'react'
import { subscribeToArchivedCards, restoreCard, deleteCard } from '../firebase/firestore'
import { deleteDoc, doc } from 'firebase/firestore'
import { db } from '../firebase/config'

const PRIORITY_COLOR = {
  높음: '#ef4444',
  중간: '#f59e0b',
  낮음: '#22c55e',
}

export default function ArchiveDrawer({ onClose }) {
  const [cards, setCards] = useState([])

  useEffect(() => {
    const unsub = subscribeToArchivedCards(setCards)
    return unsub
  }, [])

  async function handleRestore(card) {
    await restoreCard(card.id)
  }

  async function handleDelete(card) {
    if (confirm(`"${card.title}" 을 영구 삭제할까요?`)) {
      await deleteDoc(doc(db, 'archived_cards', card.id))
    }
  }

  function formatDate(ts) {
    if (!ts?.seconds) return ''
    return new Date(ts.seconds * 1000).toLocaleDateString('ko-KR')
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>아카이브 ({cards.length})</h2>
          <button className="drawer-close" onClick={onClose}>×</button>
        </div>
        {cards.length === 0 ? (
          <p className="drawer-empty">아카이브된 카드가 없습니다.</p>
        ) : (
          <div className="drawer-list">
            {cards.map((card) => (
              <div key={card.id} className="archive-card">
                <div className="archive-card-top">
                  <span
                    className="priority-dot"
                    style={{ background: PRIORITY_COLOR[card.priority] }}
                    title={card.priority}
                  />
                  <span className="archive-card-title">{card.title}</span>
                </div>
                {card.description && (
                  <p className="archive-card-desc">{card.description}</p>
                )}
                <div className="archive-card-meta">
                  {card.assignee && <span>{card.assignee}</span>}
                  <span className="archive-date">아카이브: {formatDate(card.archivedAt)}</span>
                </div>
                <div className="archive-card-actions">
                  <button onClick={() => handleRestore(card)}>복원</button>
                  <button className="danger" onClick={() => handleDelete(card)}>영구 삭제</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
