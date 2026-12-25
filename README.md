# 과외비 달력

과외한 날을 달력에서 누르면 하루 60,000원씩 더해 월별, 연간 과외비를 계산해 주는 웹페이지예요.

## 기능

- 날짜를 누르면 체크, 다시 누르면 취소
- 월별 횟수와 금액, 1년 합계
- 맨 아래 방명록: 누구나 읽고 쓸 수 있음 (최근 글 50개 표시)
- PC와 휴대폰 화면 모두 지원

## 저장 방식

과외 기록은 접속한 브라우저 안(localStorage)에만 저장돼요. 다른 기기와 연동되지 않고, 브라우저의 사이트 데이터를 지우면 기록도 사라져요.

## 실행

[Node.js](https://nodejs.org) 22.12 이상이 필요해요.

1. `npm install`
2. `.env.example`을 `.env.local`로 복사하고 Supabase 주소와 anon 키 입력
3. 새 Supabase 프로젝트라면 SQL Editor에서 `supabase/guestbook.sql`을 한 번 실행
4. `npm run dev` 실행 후 http://localhost:5173 열기

`index.html`을 더블클릭해서 열면 달력만 작동하고 방명록은 작동하지 않아요.

## 배포 (Vercel)

프로젝트 설정의 Environment Variables에 `VITE_SUPABASE_URL`과 `VITE_SUPABASE_ANON_KEY`를 등록한 뒤 배포하세요.

## 금액 바꾸기

`index.html`에서 `const FEE=60000;`의 숫자를 바꾸면 돼요. 이미 체크한 날은 체크할 때의 금액을 유지해요.
