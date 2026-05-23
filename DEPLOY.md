# 인터넷으로 접속하기

학교에서 선생님 노트북 서버 접속이 안 될 때를 대비해, 같은 앱을 Vercel에 올려 인터넷 주소로 사용할 수 있습니다.

## 준비물

- GitHub 계정
- Vercel 계정
- OpenAI API 키

API 키는 GitHub에 올리면 안 됩니다. Vercel의 환경변수에만 넣습니다.

## 1. GitHub에 코드 올리기

이 프로젝트 폴더를 GitHub 저장소에 올립니다.

프로젝트 폴더:

```text
C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
```

GitHub Desktop을 쓰면 가장 쉽습니다.

1. GitHub Desktop 실행
2. Add local repository 선택
3. 위 프로젝트 폴더 선택
4. Publish repository 클릭
5. 저장소는 Private으로 시작해도 됩니다

## 2. Vercel에서 프로젝트 가져오기

1. [Vercel](https://vercel.com/)에 접속합니다.
2. GitHub 계정으로 로그인합니다.
3. Add New → Project를 선택합니다.
4. GitHub에 올린 저장소를 선택합니다.
5. Framework Preset이 Next.js로 잡히는지 확인합니다.

## 3. Vercel 환경변수 넣기

Deploy 버튼을 누르기 전에 Environment Variables에 아래 3개를 넣습니다.

```text
OPENAI_API_KEY
IMAGE_MODEL
IMAGE_QUALITY
```

값은 이렇게 넣습니다.

```text
OPENAI_API_KEY = sk-발급받은_API키
IMAGE_MODEL = gpt-image-1.5
IMAGE_QUALITY = medium
```

처음에는 `IMAGE_QUALITY`를 `medium`으로 추천합니다. 비용을 더 줄이려면 `low`로 바꿀 수 있습니다.

## 4. 배포하기

Deploy를 누르면 Vercel이 인터넷 주소를 만들어 줍니다.

예:

```text
https://kids-art-style.vercel.app
```

이 주소가 학생들이 인터넷으로 접속할 주소입니다.

## 5. 배포 확인하기

배포 주소 뒤에 `/api/health`를 붙여서 확인합니다.

예:

```text
https://kids-art-style.vercel.app/api/health
```

정상이면 이런 내용이 보입니다.

```json
{
  "ok": true,
  "openaiKeyReady": true,
  "imageModel": "gpt-image-1.5",
  "imageQuality": "medium"
}
```

`openaiKeyReady`가 `false`이면 Vercel 환경변수에 `OPENAI_API_KEY`가 빠진 것입니다.

## 6. 수업 전 테스트

사이트가 열리는지만 보지 말고, 실제로 그림 하나를 변환해 보세요.

확인할 것:

- 그림 업로드
- 화풍 선택
- 설명 체크
- 변환 중 상태바
- 결과 이미지 표시
- 다운로드

## 7. 수업 당일 선택

먼저 인터넷 주소를 테스트합니다.

```text
https://Vercel주소
```

안 되면 선생님 노트북 서버 주소를 사용합니다.

```text
http://선생님PC-IP주소:3000
```

둘 중 잘 되는 방식을 칠판에 적어 학생들에게 안내하면 됩니다.
