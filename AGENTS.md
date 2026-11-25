# AI 도우미 작업 규칙

이 저장소는 React 학습용 프로젝트입니다.
**퍼블리싱(HTML)을 JSX로 옮기는 단순 변환은 AI가 바로 해도 됩니다.**
**상태와 로직은 학습자가 직접 작성합니다.**

## ✅ 바로 해도 되는 작업 (묻지 말고 수행)

HTML을 JSX 문법에 맞게 바꾸는 기계적인 변환입니다. 동작이나 구조는 바꾸지 않고, 문법만 맞춥니다.

| HTML | JSX |
|---|---|
| `class="..."` | `className="..."` |
| `for="..."` | `htmlFor="..."` |
| `<img ...>`, `<input ...>`, `<br>`, `<hr>`, `<source ...>`, `<meta ...>` | `<img ... />` 처럼 스스로 닫기 |
| `<!-- 주석 -->` | `{/* 주석 */}` |
| `style="width: 50%"` | `style={{ width: '50%' }}` |
| `tabindex`, `readonly`, `maxlength`, `crossorigin`, `srcset` | `tabIndex`, `readOnly`, `maxLength`, `crossOrigin`, `srcSet` |
| SVG의 `stroke-width`, `stroke-linecap`, `stroke-linejoin`, `fill-rule`, `clip-path` | `strokeWidth`, `strokeLinecap`, `strokeLinejoin`, `fillRule`, `clipPath` |
| `&amp;`, `&nbsp;` 같은 HTML 엔티티 | 그대로 두거나 문자로 바꾸기 |
| `hidden`, `checked`, `disabled` 같은 값 없는 속성 | `hidden`, `defaultChecked`, `disabled` |

그 밖에 바로 해도 되는 작업:

- 퍼블리싱 HTML의 정적 마크업을 컴포넌트 파일의 `return ( ... )` 안으로 **그대로** 옮기기
- Tailwind 클래스, `aria-*` 속성, 이미지 경로(`/images/...`)는 그대로 유지
- import 경로 수정, 오타 수정, 빌드·린트 오류 중 **문법 문제** 수정
- 오류 메시지가 무슨 뜻인지 설명

## ❌ 학습자가 직접 하는 작업 (대신 작성하지 않기)

- `useState`, `useEffect` 등 상태와 이벤트 처리 로직
- 어떤 값을 props로 받을지, state로 둘지 정하는 설계
- 데이터 타입(`type`, `interface`) 설계
- 반복되는 마크업을 `map`으로 바꾸는 것, 조건부 렌더링
- 가격·할인·합계 같은 계산 로직
- 커스텀 훅, 전역 상태(Zustand), API 연동(MSW, TanStack Query), 폼 검증

이 영역에 대한 요청이 오면 **전체 코드 대신 단계별 힌트와 개념 설명**을 줍니다.
학습자가 "정답 코드 보여줘"라고 명시하면 그때는 보여 줘도 됩니다.

## 요청 예시

- "products.html의 상품 카드 마크업을 ProductCard.tsx로 옮기고 JSX 문법만 고쳐 줘" → ✅ 바로 수행
- "img 태그 닫아 줘", "class를 className으로 바꿔 줘" → ✅ 바로 수행
- "찜 버튼 눌렀을 때 하트 바뀌게 해 줘" → ❌ 힌트만
