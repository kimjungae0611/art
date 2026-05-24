# 아이들과 함께 쓰는 이미지 화풍 변환 웹앱 매뉴얼

작성일: 2026-05-24

이 문서는 선생님이 나중에 다시 이 프로그램을 실행하거나, 다른 학교/수업에서 사용할 때 그대로 따라 할 수 있도록 정리한 초보자용 매뉴얼입니다.

이 프로그램은 아이들이 직접 ChatGPT에 접속하지 않아도, 선생님이 준비한 웹사이트에서 그림을 올리고 10가지 화풍 중 하나를 골라 이미지를 변환할 수 있게 만든 수업용 웹앱입니다.

## 1. 이 프로그램이 하는 일

아이들은 웹사이트에 접속해서 아래 순서로 활동합니다.

```text
1. 자기 그림을 업로드
2. 10가지 화풍 중 하나 선택
3. 한국어 화풍 설명 읽기
4. “설명을 읽었어요” 체크
5. 변환 버튼 클릭
6. 변환 중 상태바 확인
7. 완성된 이미지 다운로드
```

이 프로그램의 핵심은 아이들이 OpenAI나 ChatGPT에 직접 접속하지 않는다는 점입니다.

아이들은 선생님이 알려준 주소로만 접속하고, 실제 이미지 변환은 선생님이 발급받은 OpenAI API 키를 사용해 서버가 대신 처리합니다.

## 2. 전체 구조 이해하기

이 프로그램은 두 가지 방식으로 사용할 수 있습니다.

### 방식 1: 선생님 노트북을 서버로 사용

학교에서 선생님 노트북을 켜고 프로그램을 실행한 뒤, 학생들이 같은 와이파이에서 선생님 노트북 주소로 접속합니다.

```text
학생 태블릿/핸드폰
→ 학교 와이파이
→ 선생님 노트북
→ OpenAI API
→ 변환된 이미지 표시
```

학생 접속 주소 예:

```text
http://192.168.0.23:3000
```

이 방식은 선생님 노트북에서 cmd 창이 계속 켜져 있어야 합니다.

### 방식 2: 인터넷 주소로 접속

프로그램을 Vercel에 배포하면 학생들이 인터넷 주소로 접속할 수 있습니다.

```text
학생 태블릿/핸드폰
→ Vercel 인터넷 주소
→ OpenAI API
→ 변환된 이미지 표시
```

학생 접속 주소 예:

```text
https://프로젝트이름.vercel.app
```

이 방식은 선생님 노트북을 켜둘 필요가 없습니다.

## 3. 비용 이해하기

웹사이트 자체는 무료로 시작할 수 있습니다.

하지만 이미지를 변환할 때는 OpenAI 이미지 API 비용이 발생합니다.

대략적인 기준:

```text
Medium 품질 이미지 1장: 약 50원대
30명 × 3장: 약 4,500~5,000원 정도
```

처음에는 아래 설정을 추천합니다.

```env
IMAGE_QUALITY=medium
```

비용을 더 줄이고 싶으면:

```env
IMAGE_QUALITY=low
```

로 바꿀 수 있습니다.

## 4. OpenAI API 키 준비

OpenAI 이미지 API를 사용하려면 API 키가 필요합니다.

API 키 발급 사이트:

```text
https://platform.openai.com/api-keys
```

결제 설정 사이트:

```text
https://platform.openai.com/settings/organization/billing/overview
```

주의할 점:

```text
API 키는 비밀번호처럼 중요합니다.
아이들에게 보여주면 안 됩니다.
이 채팅창에 붙여넣으면 안 됩니다.
GitHub에 올리면 안 됩니다.
화면 공유 중 노출되지 않게 조심합니다.
```

API 키는 보통 이렇게 생겼습니다.

```text
sk-...
```

## 5. 결제 설정 주의점

처음 결제할 때 `Initial credit purchase`에 `$5`를 넣으면 처음 5달러만 충전한다는 뜻입니다.

중요한 것은 `Auto recharge`입니다.

`Auto recharge`가 켜져 있으면 잔액이 줄어들 때 자동으로 추가 결제가 될 수 있습니다.

처음 테스트할 때 추천 설정:

```text
Initial credit purchase: $5
Auto recharge: OFF
```

5달러만 사용하고 싶다면 자동 충전은 꺼두는 것이 좋습니다.

## 6. 프로젝트 폴더 위치

현재 프로그램 폴더는 아래 위치입니다.

```text
C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
```

cmd에서 이 폴더로 이동할 때는 아래 명령을 사용합니다.

```cmd
cd /d C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
```

## 7. API 키를 넣는 파일

선생님 노트북에서 실행할 때 API 키는 `.env.local` 파일에 넣습니다.

파일 위치:

```text
C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2\.env.local
```

내용 예:

```env
OPENAI_API_KEY=sk-여기에_선생님_API키
IMAGE_MODEL=gpt-image-1.5
IMAGE_QUALITY=medium
```

주의:

```text
.env.local 파일은 프로젝트 폴더 안에 있어야 합니다.
상위 폴더에 있으면 프로그램이 읽지 못할 수 있습니다.
API 키 앞뒤에 따옴표를 넣지 않아도 됩니다.
```

## 8. GitHub에 올릴 때 API 키가 올라가지 않게 하기

프로젝트에는 `.gitignore` 파일이 있습니다.

그 안에 아래 항목이 들어 있습니다.

```text
.env
.env.local
.env.*.local
```

이 설정 때문에 `.env.local` 파일은 GitHub에 올라가지 않습니다.

그래도 GitHub Desktop에서 올리기 전에 반드시 확인하세요.

```text
커밋 파일 목록에 .env.local 이 보이면 안 됩니다.
```

만약 `.env.local`이 보이면 커밋하지 말고 중단해야 합니다.

혹시라도 API 키가 GitHub에 올라간 적이 있다면:

```text
1. OpenAI Platform에서 해당 키 삭제
2. 새 API 키 발급
3. .env.local에 새 키 입력
```

순서로 처리합니다.

## 9. 선생님 노트북에서 실행하기

### 1단계: cmd 열기

Windows 검색창에서 `cmd`를 검색해 실행합니다.

### 2단계: 프로젝트 폴더로 이동

```cmd
cd /d C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
```

### 3단계: 처음 한 번 설치

아직 설치한 적이 없다면:

```cmd
npm install
```

이 작업은 시간이 조금 걸릴 수 있습니다.

### 4단계: 수업용 서버 실행

```cmd
npm run dev:class
```

성공하면 cmd 창에 보통 이런 주소가 보입니다.

```text
Local:   http://localhost:3000
Network: http://192.168.x.x:3000
```

cmd 창은 닫으면 안 됩니다.

cmd 창이 닫히면 선생님 노트북 서버도 꺼집니다.

## 10. 선생님 PC에서 먼저 확인하기

브라우저에서 아래 주소를 엽니다.

```text
http://localhost:3000
```

사이트가 열리면 정상입니다.

만약 연결할 수 없다고 나오면:

```text
cmd 창이 켜져 있는지 확인
npm run dev:class가 실행 중인지 확인
3000번이 아닌 다른 포트로 실행됐는지 확인
```

cmd에 `localhost:3001`처럼 나오면 브라우저도 `3001`로 접속해야 합니다.

## 11. 학생들이 선생님 노트북에 접속하는 방법

학생들은 선생님 PC의 IP 주소로 접속합니다.

### 1단계: 선생님 PC IP 주소 확인

cmd를 하나 더 열고:

```cmd
ipconfig
```

`IPv4 주소`를 찾습니다.

예:

```text
IPv4 주소 . . . . . . . . . . : 192.168.0.23
```

### 2단계: 학생들에게 주소 알려주기

위 IP가 `192.168.0.23`이면 학생 접속 주소는:

```text
http://192.168.0.23:3000
```

입니다.

중요:

```text
https:// 가 아닙니다.
반드시 http:// 입니다.
```

핸드폰이나 태블릿이 안전하지 않은 연결이라고 할 때는 주소 앞이 `https://`로 바뀌었는지 확인하세요.

잘못된 주소:

```text
https://192.168.0.23:3000
```

올바른 주소:

```text
http://192.168.0.23:3000
```

## 12. 학생 접속이 안 될 때 확인할 것

학생 기기에서 접속이 안 되면 아래를 확인합니다.

```text
1. 선생님 노트북과 학생 기기가 같은 와이파이인지
2. 학생 기기가 LTE/5G가 아니라 와이파이인지
3. 주소가 http:// 로 시작하는지
4. 선생님 cmd 창이 켜져 있는지
5. Windows 방화벽에서 허용했는지
6. 학교 와이파이가 기기 간 접속을 막고 있는지
```

학교 와이파이는 보안 때문에 학생 기기와 선생님 노트북의 직접 연결을 막아둘 수 있습니다.

이 경우에는 인터넷 배포 주소를 사용하면 됩니다.

## 13. 인터넷 주소로 접속하는 방법

선생님 노트북 방식이 안 될 때를 대비해 Vercel 배포 방식도 준비했습니다.

Vercel에 배포하면 학생들은 이런 주소로 접속합니다.

```text
https://프로젝트이름.vercel.app
```

이 방식은 선생님 노트북에서 cmd를 켜둘 필요가 없습니다.

비교:

```text
Vercel 주소 사용
→ cmd 필요 없음
→ 선생님 노트북이 꺼져 있어도 됨

선생님 PC IP 주소 사용
→ cmd 필요
→ 선생님 노트북이 켜져 있어야 함
```

## 14. Vercel 배포 순서

### 1단계: GitHub에 코드 올리기

GitHub Desktop을 쓰면 쉽습니다.

```text
1. GitHub Desktop 실행
2. Add local repository 선택
3. 프로젝트 폴더 선택
4. Publish repository 클릭
```

프로젝트 폴더:

```text
C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
```

올리기 전에 `.env.local`이 커밋 목록에 없는지 확인합니다.

### 2단계: Vercel에서 가져오기

```text
1. https://vercel.com 접속
2. GitHub 계정으로 로그인
3. Add New → Project
4. GitHub 저장소 선택
5. Framework Preset이 Next.js인지 확인
```

### 3단계: Vercel 환경변수 입력

Vercel에는 `.env.local` 파일을 올리지 않습니다.

대신 Vercel 화면의 Environment Variables에 직접 넣습니다.

넣을 값:

```text
OPENAI_API_KEY
IMAGE_MODEL
IMAGE_QUALITY
```

예:

```text
OPENAI_API_KEY = sk-선생님_API키
IMAGE_MODEL = gpt-image-1.5
IMAGE_QUALITY = medium
```

### 4단계: Deploy 클릭

배포가 끝나면 Vercel이 인터넷 주소를 만들어 줍니다.

예:

```text
https://kids-art-style.vercel.app
```

## 15. Vercel 배포가 잘 되었는지 확인하기

배포 주소 뒤에 `/api/health`를 붙여 접속합니다.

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

중요한 부분:

```text
openaiKeyReady: true
```

`false`가 나오면 Vercel에 `OPENAI_API_KEY`가 제대로 들어가지 않은 것입니다.

## 16. 수업 당일 추천 순서

학교에 도착하면 아래 순서로 확인합니다.

### 1순위: 인터넷 주소 확인

학생 기기 하나에서 Vercel 주소를 열어봅니다.

```text
https://Vercel주소
```

그림 변환과 다운로드까지 되면 이 주소를 칠판에 적고 수업을 진행합니다.

### 2순위: 선생님 노트북 서버 확인

인터넷 주소가 학교에서 막히면 선생님 노트북 서버를 켭니다.

```cmd
cd /d C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
npm run dev:class
```

IP 주소를 확인한 뒤 학생들에게 알려줍니다.

```text
http://선생님PC-IP주소:3000
```

## 17. 아이들에게 안내할 말

수업 시작 전에 이렇게 안내하면 좋습니다.

```text
오늘은 내가 그린 그림을 여러 화가의 느낌으로 바꾸어 볼 거예요.
먼저 그림을 올리고, 화풍 설명을 읽은 다음 체크하세요.
변환 버튼을 누르면 시간이 조금 걸릴 수 있으니 새로고침하지 말고 기다리세요.
완성되면 다운로드 버튼을 눌러 저장하세요.
```

변환 중에는 상태바가 보입니다.

아이들에게 강조할 점:

```text
변환 중 새로고침하지 않기
버튼을 여러 번 누르지 않기
완성된 뒤 다운로드하기
친구 사진이나 개인정보가 들어간 이미지는 올리지 않기
```

## 18. 현재 들어 있는 10가지 화풍

아이들이 선택할 수 있는 화풍은 아래 10가지입니다.

```text
반 고흐 느낌
모네 느낌
뭉크 느낌
르누아르 느낌
고갱 느낌
쇠라 느낌
칸딘스키 느낌
클림트 느낌
달리 느낌
피카소 느낌
```

각 화풍은 아이들이 읽기 쉬운 한국어 설명을 먼저 보여준 뒤, 실제 이미지 변환에는 더 자세한 내부 프롬프트를 사용합니다.

## 19. 만든 파일들

주요 파일은 아래와 같습니다.

```text
app/page.tsx
학생이 보는 화면

app/styles.css
화면 디자인과 태블릿 반응형 스타일

app/api/transform/route.ts
OpenAI 이미지 변환 API 연결

app/api/health/route.ts
Vercel 환경변수 확인용 주소

lib/artists.ts
10가지 화풍 설명과 프롬프트

.env.local
선생님 PC에만 있는 API 키 파일

.env.example
API 키 파일 예시

README.md
기본 실행 안내

DEPLOY.md
인터넷 배포 안내

CLASSROOM_CHECKLIST.md
수업 당일 체크리스트

vercel.json
Vercel 배포 설정

ARTWORK_SOURCES.md
화가 대표 작품 이미지 출처와 다운로드 안내

assets/artworks/download-artworks.ps1
대표 작품 이미지를 자동으로 저장하는 PowerShell 스크립트

VIDEO_RENDERING.md
명화 이미지를 10초씩 보여주는 MP4 영상 만들기 안내

scripts/make-artwork-video-assets.mjs
영상에 사용할 1920x1080 프레임을 만드는 스크립트

scripts/render-artwork-video.ps1
프레임을 MP4 영상으로 합치는 스크립트
```

## 19-1. 화가 대표 작품 이미지 저장하기

학생들에게 원래 화가의 작품을 소개하려면 아래 스크립트를 실행합니다.

```powershell
cd C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2\assets\artworks
powershell -ExecutionPolicy Bypass -File .\download-artworks.ps1
```

실행하면 `assets/artworks` 폴더에 대표 작품 이미지가 저장됩니다.

피카소 작품은 저작권 보호 기간이 남아 있을 수 있어 자동 다운로드 목록에 넣지 않았습니다. 수업에서는 링크를 열어 보여주는 방식을 추천합니다.

## 20. 자주 생기는 문제와 해결

### localhost에 접속이 안 될 때

원인:

```text
cmd에서 서버가 실행 중이 아님
포트가 3000이 아님
cmd 창을 닫았음
```

해결:

```cmd
cd /d C:\Users\손민준\Documents\Codex\2026-05-23\10-1-api-api-2
npm run dev:class
```

cmd에 나온 `Local:` 주소를 그대로 브라우저에 입력합니다.

### 학생 기기에서 안 열릴 때

원인:

```text
같은 와이파이가 아님
http가 아니라 https로 접속함
학교 와이파이가 기기 간 접속을 막음
Windows 방화벽이 막음
```

해결:

```text
같은 와이파이 확인
http://선생님PC-IP주소:3000 으로 접속
방화벽 허용
안 되면 Vercel 인터넷 주소 사용
```

### 이미지 변환이 안 될 때

원인:

```text
API 키가 잘못됨
.env.local 위치가 잘못됨
OpenAI 결제 설정이 안 됨
이미지 파일이 너무 큼
지원하지 않는 파일 형식임
```

해결:

```text
.env.local 위치 확인
OPENAI_API_KEY 확인
OpenAI Billing 확인
PNG, JPG, WebP 파일 사용
10MB 이하 이미지 사용
```

### Vercel에서 변환이 안 될 때

먼저 아래 주소를 확인합니다.

```text
https://Vercel주소/api/health
```

`openaiKeyReady`가 `false`이면 Vercel 환경변수에 API 키가 없는 것입니다.

Vercel Project Settings → Environment Variables에서 `OPENAI_API_KEY`를 추가합니다.

## 21. 수업 전 최종 체크리스트

수업 전날 또는 수업 시작 전에 아래를 확인합니다.

```text
OpenAI 결제 잔액 확인
API 키가 살아 있는지 확인
Vercel 주소 접속 확인
Vercel에서 이미지 변환 테스트
선생님 노트북 로컬 실행 테스트
학생 기기 한 대로 접속 테스트
그림 업로드 테스트
화풍 선택 테스트
변환 중 상태바 확인
다운로드 확인
```

## 22. 가장 중요한 주의사항

```text
API 키는 절대 공개하지 않습니다.
.env.local 파일은 GitHub에 올리지 않습니다.
학생들에게는 주소만 알려줍니다.
변환 중에는 새로고침하지 않게 안내합니다.
수업 전에는 반드시 실제 이미지 변환까지 테스트합니다.
학교망에서 안 되면 Vercel 주소를 사용합니다.
Vercel 주소가 막히면 선생님 노트북 서버를 사용합니다.
```

## 23. 한 줄 요약

이 프로그램은 하나의 코드로 두 가지 방식 모두 사용할 수 있습니다.

```text
인터넷 접속: https://Vercel주소
교실 내부 접속: http://선생님PC-IP주소:3000
```

수업 당일에는 둘 중 잘 되는 주소 하나만 칠판에 적고 진행하면 됩니다.
