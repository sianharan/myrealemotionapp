// 감정 선택지 정의 (이모지 + 색상)
export interface Emotion {
  id: string
  label: string
  emoji: string
  color: string
}

export const EMOTIONS: Emotion[] = [
  { id: 'happy', label: '행복', emoji: '😄', color: '#FFE5A3' },
  { id: 'calm', label: '평온', emoji: '😌', color: '#C8E6C9' },
  { id: 'anxious', label: '불안', emoji: '😟', color: '#D1C4E9' },
  { id: 'sad', label: '슬픔', emoji: '😢', color: '#B3E5FC' },
  { id: 'angry', label: '화남', emoji: '😡', color: '#FFCDD2' },
  { id: 'tired', label: '피곤', emoji: '😴', color: '#E0E0E0' },
]
