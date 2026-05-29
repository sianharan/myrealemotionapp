import { useEffect, useRef, useState } from 'react'

interface Props {
  name: string
  onBack: () => void
  onSubmit: (imageBlob: Blob) => void
  submitting: boolean
}

// 그림 그리기에 사용할 파스텔 색상 팔레트
const PALETTE = ['#2b2b2b', '#FF8A9B', '#FFB870', '#FFE066', '#9BD7A0', '#7EC8E3', '#B39DDB', '#FFFFFF']

const CANVAS_SIZE = 320

// 3단계: 감정을 그림으로 표현
export default function DrawingStep({ name, onBack, onSubmit, submitting }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const [color, setColor] = useState(PALETTE[0])
  const [lineWidth, setLineWidth] = useState(8)

  // 캔버스를 흰 배경으로 초기화 (JPG 는 투명도가 없으므로 흰색으로 채움)
  const fillWhite = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  useEffect(() => {
    fillWhite()
  }, [])

  // 캔버스 좌표 계산 (마우스 / 터치 공통)
  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current!.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE,
    }
  }

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault()
    drawing.current = true
    const ctx = canvasRef.current!.getContext('2d')!
    const { x, y } = getPos(e)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return
    e.preventDefault()
    const ctx = canvasRef.current!.getContext('2d')!
    const { x, y } = getPos(e)
    ctx.strokeStyle = color
    ctx.lineWidth = lineWidth
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const end = () => {
    drawing.current = false
  }

  const handleClear = () => fillWhite()

  const handleSubmit = () => {
    canvasRef.current!.toBlob(
      (blob) => {
        if (blob) onSubmit(blob)
      },
      'image/jpeg',
      0.9,
    )
  }

  return (
    <div className="card">
      <h1>{name}야, 지금 마음을 그려볼까?</h1>
      <p className="subtitle">손가락이나 마우스로 자유롭게 그려봐</p>

      <canvas
        ref={canvasRef}
        className="draw-canvas"
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerLeave={end}
      />

      <div className="palette">
        {PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            className={`swatch ${color === c ? 'active' : ''}`}
            style={{ backgroundColor: c }}
            onClick={() => setColor(c)}
            aria-label={`색상 ${c}`}
          />
        ))}
      </div>

      <div className="brush-row">
        <span>붓 굵기</span>
        <input
          type="range"
          min={2}
          max={30}
          value={lineWidth}
          onChange={(e) => setLineWidth(Number(e.target.value))}
        />
        <button className="ghost-btn small" type="button" onClick={handleClear}>
          🧽 지우기
        </button>
      </div>

      <div className="button-row">
        <button className="ghost-btn" type="button" onClick={onBack} disabled={submitting}>
          ← 뒤로
        </button>
        <button className="primary-btn" type="button" onClick={handleSubmit} disabled={submitting}>
          {submitting ? '저장 중...' : '제출하기 💌'}
        </button>
      </div>
    </div>
  )
}
