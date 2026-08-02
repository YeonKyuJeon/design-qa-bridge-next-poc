# design-qa-bridge PoC

design-qa-bridge 익스텐션과 `design-qa-loader`를 실제 Next.js 16 + Tailwind 4 환경에서
검증하는 PoC.

## 구성

- Next.js 16.2 (App Router, Turbopack)
- Tailwind CSS 4
- `design-qa-loader` — 로컬 링크(`../design-qa-bridge/loader`)

## 실행

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## 주입 확인

```bash
curl -s http://localhost:3000 | grep -o 'data-source="[^"]*" data-component="[^"]*"'
```

컴포넌트별로 이렇게 나오면 정상이다.

| 컴포넌트 | 패턴 | 확인 대상 |
|---|---|---|
| `Home` | 일반 함수 | 기본 케이스 |
| `Card` | 화살표 함수 | `const X = () => …` 이름 추출 |
| `Stat` | `memo()` 래핑 | 래핑된 컴포넌트 이름 추출 |
| `Button` | 일반 함수 + 조건부 className | Tailwind 클래스 병합과 무관함 |

커스텀 태그(`<Card>`, `<Button>`)에는 속성이 붙지 않고 내부 호스트 요소에만 붙는다.

## 이 PoC로 발견한 것

**Turbopack은 로더가 소스맵을 함께 반환하면 변환 결과를 통째로 버린다.**
객체·문자열·plain JSON 모두 동일했고, 소스맵을 빼자 24개가 정상 주입됐다.
로더에서 소스맵 전달을 제거하고 회귀 테스트로 고정했다
(`design-qa-bridge/tests/loader.test.ts`의 "loader — 콜백 계약").

## 로컬 링크 관련 주의

`turbopack.root`를 상위 디렉토리로 올려 두었다. 로더가 프로젝트 루트 밖
(`../design-qa-bridge/loader`)에 링크돼 있어서 필요한 설정이다.
npm 배포본(`pnpm add -D design-qa-loader`)을 쓰면 이 설정은 필요 없다.

## Preview 타겟 지정

익스텐션은 URL 패턴이 아니라 **페이지가 스스로 밝힌 메타 태그**로 대상 PR을 정한다.

```html
<meta name="design-qa:repo" content="owner/name" />
<meta name="design-qa:pr" content="1234" />
```

`app/layout.tsx`의 `metadata.other`가 환경변수를 읽어 넣는다:

```bash
# .env.local (실제 파이프라인에서는 CI가 주입)
NEXT_PUBLIC_DQA_REPO=owner/name
NEXT_PUBLIC_DQA_PR=1234
```

확인:

```bash
curl -s http://localhost:3000 | grep 'design-qa:'
```

메타 태그가 없으면 익스텐션은 "대상 아님"으로 표시하고 아무 동작도 하지 않는다.
