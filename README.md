# Be:Light 비라이트 홈페이지

포트폴리오 · 브랜드 소개 · 고객 문의를 위한 정적 홈페이지입니다. 빌드 과정 없이 HTML/CSS/JS만으로 동작합니다.

## 페이지
| 파일 | 주소 | 내용 |
|---|---|---|
| `index.html` | `/` | 홈 (히어로, 소개 요약, 대표 작업, 서비스, 문의 유도) |
| `about.html` | `/about` | 소개 (철학, 숫자, 프로세스, 클라이언트) |
| `class.html` | `/class` | 클래스 소개 (원데이 · 자격증 · 마스터 과정으로 연결) |
| `class-oneday.html` | `/class-oneday` | 원데이 클래스 |
| `class-cert.html` | `/class-cert` | 자격증 과정 |
| `class-master.html` | `/class-master` | 마스터 과정 |
| `works.html` | `/works` | 작업 목록 (카테고리 필터) |
| `contact.html` | `/contact` | 연락처 + 문의 폼 |

## 수정하는 곳
- **색감·여백:** `assets/style.css` 맨 위 `:root` 값만 바꾸면 사이트 전체에 적용됩니다.
- **사진:** `assets/images/README.md`에 적힌 파일 이름대로 사진을 넣으면 자동으로 나타납니다.

## 문의 폼 (FormSubmit, 무료 · 가입 없음)
문의 폼은 [FormSubmit](https://formsubmit.co)을 통해 **belightcandle@naver.com** 으로 바로 전송됩니다.
1. 사이트 배포 후, 문의 페이지에서 테스트 문의를 한 번 보냅니다.
2. belightcandle@naver.com 으로 FormSubmit 인증 메일이 옵니다 → **Activate Form** 버튼 클릭 (최초 1회).
3. 이후 모든 문의가 표 형태의 메일로 도착합니다. 받는 주소를 바꾸려면 `contact.html` 폼의 `action` 끝 이메일을 바꾸세요.

## 로컬 미리보기
```bash
npx serve .
```

## Vercel 배포
1. https://vercel.com 에 GitHub 계정으로 로그인
2. **Add New → Project** → 이 저장소 선택
3. Framework Preset: **Other**, 나머지 설정은 그대로 두고 **Deploy**
4. 이후 GitHub에 push할 때마다 자동으로 다시 배포됩니다.
