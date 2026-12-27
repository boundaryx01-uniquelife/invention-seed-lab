# 발명씨앗 Lab

불편한 것을 살펴보고, 트리즈 생각 열쇠로 해결 방법을 스스로 찾는 발명 작업방입니다.

- `/` 첫 화면: 생각 열쇠(누구나), 불편 은행(준비 중)
- `/keys` 생각 열쇠: 부딪힘 찾기 → 먼저 내 생각 1개 → 열쇠 고르기 → 열쇠로 생각하기 → 비슷한 것 찾기

로그인, 저장, AI 호출이 없습니다. 지금 보는 화면은 주소의 `#` 뒤에만 담깁니다.

## 이 저장소에 넣지 않는 것

이 저장소는 공개입니다. 대회 문제 카드, 해결 방향, 학생 정보, 비밀번호, API 키를 넣지 않습니다.

## 고칠 때

- 열쇠의 이름, 보기, 묻는 말: `data/keys.ts`
- 화면 순서와 문장: `app/keys/KeyFlow.tsx`
- 색과 크기: `app/globals.css`

## 가져다 쓴 것

- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard) (SIL OFL 1.1, `app/fonts/LICENSE.txt`)
- 그림: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT, `public/icons/LICENSE.txt`)
- 열쇠 17가지 고르기: 임혜진(2012), 초등학생의 창의성 신장을 위한 TRIZ 프로그램 개발 및 적용 효과 분석, 영재교육연구 22(2), 467-482. 쉬운 이름과 보기는 이 앱에서 새로 붙였습니다.

`antigravity_invention_seed_lab_spec_2026-06-07.md`는 예전 앱의 설계 기록이며 지금 앱과는 다릅니다.
