import { useState } from 'react'
import { deleteCard, archiveCard } from '../firebase/firestore'
import CardModal from './CardModal'

const PRIORITY_COLOR = {
  높음: '#ef4444',
  중간: '#f59e0b',
  낮음: '#22c55e',
}

export default function Card({ card }) {
  const [editing, setEditing] = useState(false)

  async function handleDelete(e) {
    e.stopPropagation()
    if (confirm(`"${card.title}" 카드를 삭제할까요?`)) {
      await deleteCard(card.id)
    }
  }

  async function handleArchive(e) {
    e.stopPropagation()
    await archiveCard(card.id)
  }

  function handleDragStart(e) {
    e.dataTransfer.setData('cardId', card.id)
  }

  return (
    <>
      <div
        className="card"
        draggable
        onDragStart={handleDragStart}
        onClick={() => setEditing(true)}
      >
        <div className="card-header">
          <span
            className="priority-dot"
            style={{ background: PRIORITY_COLOR[card.priority] }}
            title={card.priority}
          />
          <div className="card-actions">
            <button className="card-archive" onClick={handleArchive} title="아카이브">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="2" width="14" height="3" rx="1"/>
                <path d="M2 5v7a1 1 0 001 1h10a1 1 0 001-1V5"/>
                <path d="M6 9h4"/>
              </svg>
            </button>
            <button className="card-delete" onClick={handleDelete} title="삭제">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 4h10M6 4V3h4v1M5 4v8a1 1 0 001 1h4a1 1 0 001-1V4"/>
              </svg>
            </button>
          </div>
        </div>
        <p className="card-title">{card.title}</p>
        {card.description && <p className="card-desc">{card.description}</p>}
        <div className="card-meta">
          {card.assignee && <span className="card-assignee">{card.assignee}</span>}
          {card.startDate && <span className="card-start">{card.startDate}</span>}
          {card.dueDate && <span className="card-due">{card.dueDate}</span>}
        </div>
        {card.tags?.length > 0 && (
          <div className="card-tags">
            {card.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      {editing && <CardModal card={card} onClose={() => setEditing(false)} />}
    </>
  )
}
