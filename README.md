# hangul.js

한글 처리를 위한 JavaScript/TypeScript 유틸리티 라이브러리

## 설치

```bash
pnpm add hangul.js
# or
npm install hangul.js
```

## 사용법

```typescript
import hangul from 'hangul.js'
// 또는 개별 함수 import
import { isHangul, initial, vowel, under, hasUnder, hasLastUnder, formatNumber } from 'hangul.js'
```

## API

### `isHangul(str, len?)`

문자열이 한글인지 검사합니다.

```typescript
isHangul('한글')      // true
isHangul('abc')       // false
isHangul('한글abc', 2) // true (앞 2글자만 검사)
```

### `initial(str)`

첫 글자의 초성을 반환합니다.

```typescript
initial('가')  // 'ㄱ'
initial('한')  // 'ㅎ'
initial('a')   // 'a' (한글이 아니면 그대로 반환)
```

### `vowel(str)`

첫 글자의 중성(모음)을 반환합니다.

```typescript
vowel('가')  // 'ㅏ'
vowel('귀')  // 'ㅟ'
```

### `under(str)`

첫 글자의 종성(받침)을 반환합니다.

```typescript
under('강')  // 'ㅇ'
under('가')  // '' (종성 없음)
```

### `hasUnder(str)`

첫 글자에 종성이 있는지 검사합니다.

```typescript
hasUnder('강')  // true
hasUnder('가')  // false
```

### `hasLastUnder(str)`

문자열의 마지막 글자에 종성이 있는지 검사합니다. 조사 처리에 유용합니다.

```typescript
hasLastUnder('한글')  // true  → '한글은'
hasLastUnder('사과')  // false → '사과는'
```

### `formatNumber(number, delimiter?)`

숫자를 한글로 변환합니다.

```typescript
formatNumber(0)            // '영'
formatNumber(12345)        // '일만이천삼백사십오'
formatNumber(12345, ' ')   // '일만 이천삼백사십오'
formatNumber(100000000)    // '일억'
formatNumber('100000000000000000000') // '일해'
formatNumber(10n ** 20n)   // '일해' (bigint 지원)
```

`Number.MAX_SAFE_INTEGER`보다 큰 수는 문자열이나 bigint로 전달하세요. 단위는 무량대수(10^68)까지 지원하고, 범위를 넘거나 0 이상의 정수가 아니면 입력을 그대로 반환합니다.

### default export

```typescript
import hangul from 'hangul.js'

hangul.is('한글')           // isHangul
hangul.initial('가')        // initial
hangul.vowel('가')          // vowel
hangul.under('강')          // under
hangul.hasUnder('강')       // hasUnder
hangul.hasLastUnder('한글') // hasLastUnder
hangul.formatNumber(123)    // formatNumber
```

## 개발

개발 도구(tsup 9, vitest 5)는 Node.js 22.18 이상이 필요합니다. 빌드된 패키지는 Node.js 18 이상에서 동작합니다.

```bash
pnpm install    # 의존성 설치
pnpm run build  # 빌드
pnpm run test   # 테스트
pnpm run typecheck # 타입 검사
pnpm run dev    # watch 모드
```

## 배포

GitHub Release를 publish하면 [Release 워크플로우](.github/workflows/release.yml)가 npm에 자동으로 배포합니다.

1. `package.json`의 `version`을 올려 master에 머지합니다 (예: `0.3.1`).
2. GitHub에서 `v0.3.1` 태그로 Release를 만들고 publish합니다.
3. 태그와 `package.json` 버전이 다르면 배포가 중단됩니다. `-`가 들어간 프리릴리스 태그(예: `v0.4.0-beta.1`)는 `next` 태그로 배포됩니다.

npm 인증은 [Trusted Publishing](https://docs.npmjs.com/trusted-publishers)을 사용하므로 토큰이 필요 없습니다. 최초 1회 npmjs.com의 패키지 Settings → Trusted Publisher에서 GitHub Actions, 저장소 `kwseok/hangul.js`, 워크플로우 파일 `release.yml`을 등록해야 합니다.

## 라이선스

MIT
