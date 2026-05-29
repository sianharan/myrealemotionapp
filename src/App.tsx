import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage'
import { db, storage } from './firebase'
import { EMOTIONS } from './emotions'
import NameStep from './components/NameStep'
import EmotionStep from './components/EmotionStep'
import DrawingStep from './components/DrawingStep'
import DoneStep from './components/DoneStep'
import './App.css'

type Step = 'name' | 'emotion' | 'draw' | 'done'

export default function App() {
  const [step, setStep] = useState<Step>('name')
  const [name, setName] = useState('')
  const [emotionId, setEmotionId] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // 제출: 그림을 Storage 에 JPG 로 올리고, 정보를 Firestore 에 저장
  const handleSubmit = async (imageBlob: Blob) => {
    setSubmitting(true)
    setError('')
    try {
      // 파일명에 쓸 안전한 타임스탬프 (콜론 등 제거)
      const stamp = new Date().toISOString().replace(/[:.]/g, '-')
      const path = `drawings/${stamp}-${crypto.randomUUID()}.jpg`

      // 1) 그림을 Cloud Storage 에 JPG 로 업로드
      const fileRef = storageRef(storage, path)
      await uploadBytes(fileRef, imageBlob, { contentType: 'image/jpeg' })
      const imageUrl = await getDownloadURL(fileRef)

      // 2) 이름 / 감정 / 그림 주소를 Firestore 에 저장
      const emotion = EMOTIONS.find((e) => e.id === emotionId)
      await addDoc(collection(db, 'emotions'), {
        name,
        emotionId,
        emotionLabel: emotion?.label ?? '',
        imageUrl,
        imagePath: path,
        createdAt: serverTimestamp(),
      })

      setStep('done')
    } catch (err) {
      console.error(err)
      setError('저장에 실패했어요. 잠시 후 다시 시도해 주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  const restart = () => {
    setName('')
    setEmotionId(null)
    setError('')
    setStep('name')
  }

  return (
    <div className="app">
      {step === 'name' && (
        <NameStep
          onNext={(n) => {
            setName(n)
            setStep('emotion')
          }}
        />
      )}

      {step === 'emotion' && (
        <EmotionStep
          name={name}
          selected={emotionId}
          onSelect={setEmotionId}
          onNext={() => setStep('draw')}
          onBack={() => setStep('name')}
        />
      )}

      {step === 'draw' && (
        <DrawingStep
          name={name}
          submitting={submitting}
          onBack={() => setStep('emotion')}
          onSubmit={handleSubmit}
        />
      )}

      {step === 'done' && <DoneStep name={name} onRestart={restart} />}

      {error && <p className="error-toast">{error}</p>}
    </div>
  )
}
