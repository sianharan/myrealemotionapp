interface Props {
  name: string
  onRestart: () => void
}

// 완료 화면
export default function DoneStep({ name, onRestart }: Props) {
  return (
    <div className="card">
      <div className="big-emoji">🎉</div>
      <h1>{name}야, 고마워!</h1>
      <p className="subtitle">너의 마음을 잘 받았어.</p>
      <button className="primary-btn" type="button" onClick={onRestart}>
        다시 하기
      </button>
    </div>
  )
}
