# 우리 그림 화풍 바꾸기

아이들이 그림을 올리고 10가지 화풍 설명을 읽은 뒤, 선택한 화풍으로 이미지를 변환해 다운로드하는 수업용 웹앱입니다.

처음부터 끝까지 따라 하는 자세한 선생님용 매뉴얼은 [TEACHER_MANUAL.md](./TEACHER_MANUAL.md)를 보세요.

## 1. API 키 준비

OpenAI Platform에서 발급받은 API 키를 이 채팅이나 학생에게 공유하지 마세요.

프로젝트 폴더에 `.env.local` 파일을 만들고 아래처럼 넣습니다.

```env
OPENAI_API_KEY=sk-여기에_발급받은_API키
IMAGE_MODEL=gpt-image-1.5
IMAGE_QUALITY=medium
```

처음에는 `IMAGE_QUALITY=medium`을 추천합니다. 비용을 더 낮추고 싶으면 `low`로 바꿀 수 있습니다.

## 2. 선생님 PC에서 실행하기

처음 한 번만 설치합니다.

```bash
npm install
```

수업용으로 실행합니다.

```bash
npm run dev:class
```

선생님 PC에서는 아래 주소로 확인합니다.

```text
http://localhost:3000
```

학생들은 같은 와이파이에서 선생님 PC의 IP 주소로 접속합니다.

```text
http://선생님PC-IP주소:3000
```

예:

```text
http://192.168.0.23:3000
```

## 3. Vercel에 배포하기

자세한 인터넷 배포 방법은 [DEPLOY.md](./DEPLOY.md)를 보세요.

1. 이 프로젝트를 GitHub 저장소에 올립니다.
2. Vercel에서 GitHub 저장소를 Import 합니다.
3. Vercel 프로젝트 설정의 Environment Variables에 아래 값을 추가합니다.

```text
OPENAI_API_KEY
IMAGE_MODEL
IMAGE_QUALITY
```

4. 배포가 끝나면 Vercel 주소를 학생들에게 공유합니다.

예:

```text
https://프로젝트이름.vercel.app
```

## 4. 수업 전 확인

수업 당일용 간단 순서는 [CLASSROOM_CHECKLIST.md](./CLASSROOM_CHECKLIST.md)를 보세요.

수업 전에는 사이트가 열리는지만 보지 말고, 실제 그림 변환까지 한 번 해보세요.

확인할 것:

- 그림 업로드가 되는지
- 화풍 설명을 읽고 체크할 수 있는지
- 변환 버튼이 작동하는지
- 결과 이미지가 보이는지
- 다운로드가 되는지

로컬 서버가 안 되면 Vercel 주소를 쓰고, Vercel 주소가 막히면 로컬 서버 방식을 쓰면 됩니다.

배포 후 환경변수 확인 주소:

```text
https://Vercel주소/api/health
```

## 5. 화풍 목록

- 반 고흐 느낌
- 모네 느낌
- 뭉크 느낌
- 르누아르 느낌
- 고갱 느낌
- 쇠라 느낌
- 칸딘스키 느낌
- 클림트 느낌
- 달리 느낌
- 피카소 느낌
