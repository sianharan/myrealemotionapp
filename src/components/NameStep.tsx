import { useState } from 'react'

interface Props {
  onNext: (name: string) => void
}

// 1단계: 학생 이름 입력
export default function NameStep({ onNext }: Props) {
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed) onNext(trimmed)
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="big-emoji">🌈</div>
      <h1>안녕! 너의 이름이 뭐야?</h1>
      <p className="subtitle">이름을 알려주면 시작할 수 있어요</p>
      <input
        className="name-input"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="이름을 적어주세요"
        autoFocus
        maxLength={20}
      />
      <button className="primary-btn" type="submit" disabled={!name.trim()}>
        시작하기 →
      </button>
    </form>
  )
}
