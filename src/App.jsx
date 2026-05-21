import { useState } from 'react'
import Board from './components/Board'
import ArchiveDrawer from './components/ArchiveDrawer'
import './App.css'

export default function App() {
  const [filter, setFilter] = useState({ assignee: '', priority: '', keyword: '' })
  const [showArchive, setShowArchive] = useState(false)

  function handleFilterChange(e) {
    setFilter((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function clearFilters() {
    setFilter({ assignee: '', priority: '', keyword: '' })
  }

  const hasFilter = filter.assignee || filter.priority || filter.keyword

  return (
    <div className="app">
      <header className="app-header">
        <h1>Chery Workboard</h1>
        <div className="filters">
          <input
            name="keyword"
            placeholder="검색..."
            value={filter.keyword}
            onChange={handleFilterChange}
          />
          <input
            name="assignee"
            placeholder="담당자"
            value={filter.assignee}
            onChange={handleFilterChange}
          />
          <select name="priority" value={filter.priority} onChange={handleFilterChange}>
            <option value="">우선순위 전체</option>
            <option value="높음">높음</option>
            <option value="중간">중간</option>
            <option value="낮음">낮음</option>
          </select>
          {hasFilter && (
            <button onClick={clearFilters} className="clear-filter-btn">
              필터 초기화
            </button>
          )}
        </div>
        <button className="archive-btn" onClick={() => setShowArchive(true)}>
          아카이브
        </button>
      </header>
      <main>
        <Board filter={filter} />
      </main>
      {showArchive && <ArchiveDrawer onClose={() => setShowArchive(false)} />}
    </div>
  )
}
