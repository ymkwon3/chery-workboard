import { useState, useEffect } from 'react'
import { addCard, updateCard } from '../firebase/firestore'

const PRIORITIES = ['높음', '중간', '낮음']

function today() {
  return new Date().toISOString().slice(0, 10)
}

export default function CardModal({ card, columnId, onClose }) {
  const isEdit = Boolean(card)
  const [form, setForm] = useState({
    title: '',
    description: '',
    assignee: '권영민',
    startDate: today(),
    dueDate: '',
    priority: '중간',
    tags: '',
  })

  useEffect(() => {
    if (card) {
      setForm({
        title: card.title || '',
        description: card.description || '',
        assignee: card.assignee || '권영민',
        startDate: card.startDate || today(),
        dueDate: card.dueDate || '',
        priority: card.priority || '중간',
        tags: (card.tags || []).join(', '),
      })
    }
  }, [card])

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const data = {
      ...form,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    }
    if (isEdit) {
      await updateCard(card.id, data)
    } else {
      await addCard(columnId, data)
    }
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{isEdit ? '카드 수정' : '카드 추가'}</h2>
        <form onSubmit={handleSubmit}>
          <label>
            제목 *
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>
          <label>
            설명
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
          </label>
          <label>
            담당자
            <input name="assignee" value={form.assignee} onChange={handleChange} />
          </label>
          <div className="form-row">
            <label>
              시작일
              <input name="startDate" type="date" value={form.startDate} onChange={handleChange} />
            </label>
            <label>
              마감일
              <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
            </label>
          </div>
          <label>
            우선순위
            <select name="priority" value={form.priority} onChange={handleChange}>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label>
            태그 (쉼표로 구분)
            <input name="tags" value={form.tags} onChange={handleChange} placeholder="예: 버그, 긴급" />
          </label>
          <div className="modal-actions">
            <button type="button" onClick={onClose}>
              취소
            </button>
            <button type="submit">{isEdit ? '저장' : '추가'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
