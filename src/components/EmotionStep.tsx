import { EMOTIONS } from '../emotions'

interface Props {
  name: string
  selected: string | null
  onSelect: (id: string) => void
  onNext: () => void
  onBack: () => void
}

// 2단계: 감정 선택
export default function EmotionStep({ name, selected, onSelect, onNext, onBack }: Props) {
  return (
    <div className="card">
      <h1>{name}야, 지금 기분이 어때?</h1>
      <p className="subtitle">지금 너의 마음을 골라봐</p>

      <div className="emotion-grid">
        {EMOTIONS.map((emotion) => (
          <button
            key={emotion.id}
            type="button"
            className={`emotion-card ${selected === emotion.id ? 'selected' : ''}`}
            style={{ backgroundColor: emotion.color }}
            onClick={() => onSelect(emotion.id)}
          >
            <span className="emotion-emoji">{emotion.emoji}</span>
            <span className="emotion-label">{emotion.label}</span>
          </button>
        ))}
      </div>

      <div className="button-row">
        <button className="ghost-btn" type="button" onClick={onBack}>
          ← 뒤로
        </button>
        <button className="primary-btn" type="button" onClick={onNext} disabled={!selected}>
          다음 →
        </button>
      </div>
    </div>
  )
}
