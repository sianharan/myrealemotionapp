# 오늘의 마음 🌈 (학생 정서 모니터링 앱)

초등학생이 자신의 이름을 적고, 현재 감정을 고르고, 그 감정을 그림으로 표현해서 제출하는 웹 앱입니다.
제출하면 그림은 **Firebase Storage**에 JPG로, 이름·감정·그림 주소는 **Firestore**에 저장됩니다.

Vite + React + TypeScript + Firebase 로 만들었습니다.

## 화면 흐름

1. **이름 입력** → 2. **감정 선택**(행복/평온/불안/슬픔/화남/피곤) → 3. **그림 그리기** → 제출 → 완료 화면

## 폴더 구조

```
src/
  firebase.ts                # Firebase 초기화 (Firestore / Storage)
  emotions.ts                # 감정 선택지 정의
  App.tsx                    # 단계 관리 + 제출(업로드/저장) 로직
  App.css                    # 파스텔 디자인 스타일
  components/
    NameStep.tsx             # 1단계: 이름 입력
    EmotionStep.tsx          # 2단계: 감정 선택
    DrawingStep.tsx          # 3단계: 그림 그리기(캔버스)
    DoneStep.tsx             # 완료 화면
```

## 1. 패키지 설치

```bash
npm install          # 기본 의존성
npm install firebase # Firebase SDK (이미 설치되어 있다면 생략)
```

## 2. 환경변수(.env.local) 설정

`.env.local.example` 을 복사해서 `.env.local` 을 만들고, Firebase Console에서 받은 값을 채워주세요.

```bash
cp .env.local.example .env.local   # Windows PowerShell: copy .env.local.example .env.local
```

`.env.local` 내용:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=000000000000
VITE_FIREBASE_APP_ID=1:000000000000:web:xxxxxxxxxxxx
```

> 값은 **Firebase Console → ⚙️ 프로젝트 설정 → 내 앱 → SDK 설정 및 구성**에서 확인할 수 있습니다.
> Vite는 `VITE_` 접두사가 붙은 변수만 클라이언트에 노출하므로 접두사를 꼭 유지하세요.
> `.env.local` 은 `.gitignore` 에 포함되어 깃에 올라가지 않습니다.

## 3. 실행

```bash
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
```

## 4. Firebase Console 추가 설정

이미 Firestore와 Storage는 활성화되어 있다고 하셨으니, 아래만 확인하면 됩니다.

### (1) Firestore 보안 규칙

이 앱은 로그인(Authentication) 없이 누구나 글을 쓰므로, 학습/테스트용으로 아래처럼 쓰기를 허용합니다.
**운영 환경에서는 반드시 인증을 붙이거나 규칙을 더 엄격하게 바꾸세요.**

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /emotions/{docId} {
      allow create: if true;     // 학생 제출 허용
      allow read, update, delete: if false; // 교사용 콘솔/관리도구에서만
    }
  }
}
```

### (2) Storage 보안 규칙

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /drawings/{fileName} {
      allow write: if request.resource.size < 5 * 1024 * 1024
                   && request.resource.contentType == 'image/jpeg';
      allow read: if true;       // getDownloadURL 로 그림을 다시 볼 수 있도록
    }
  }
}
```

### (3) CORS (보통 불필요)

`uploadBytes` 는 Firebase SDK가 처리하므로 별도 CORS 설정 없이 동작합니다.
직접 `fetch` 등으로 Storage URL을 호출할 때만 CORS 설정이 필요합니다.

## 저장되는 데이터

**Firestore `emotions` 컬렉션 문서 예시:**

```json
{
  "name": "민서",
  "emotionId": "happy",
  "emotionLabel": "행복",
  "imageUrl": "https://firebasestorage.googleapis.com/...",
  "imagePath": "drawings/2026-05-29...-uuid.jpg",
  "createdAt": "<서버 타임스탬프>"
}
```

**Storage:** `drawings/` 폴더 아래에 JPG 이미지가 저장됩니다.
