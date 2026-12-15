import NUMBERS from './vars/numbers'
import LARGE_NUMBERS from './vars/large-numbers'

/**
 * 숫자를 한글형식으로 바꿔준다
 *
 * `Number.MAX_SAFE_INTEGER`보다 큰 수는 정밀도가 손실되므로 문자열이나 bigint로 전달한다.
 * 지원 범위(무량대수, 10^72 미만)를 넘거나 0 이상의 정수가 아니면 입력을 그대로 문자열로 반환한다.
 */
export default function formatNumber(number: string | number | bigint, delimiter?: string): string {
  if (typeof number === 'undefined') {
    throw new TypeError("'number' is undefined")
  }
  let numStr = typeof number !== 'string' ? number.toString() : number
  if (!/^[0-9]+$/.test(numStr)) {
    return numStr
  }
  if (numStr.charAt(0) === '0') {
    const stripped = numStr.replace(/^0+/, '')
    if (stripped.length === 0) {
      return NUMBERS[0]
    }
    numStr = stripped
  }
  if (numStr.length === 1) {
    return NUMBERS[parseInt(numStr.charAt(0))]
  }
  if (numStr.length > (LARGE_NUMBERS[1].length + 1) * 4) {
    return numStr
  }
  const splitedNumbers = numStr.split('').map((a) => parseInt(a))
  const reversedNumbers = splitedNumbers.reverse()
  const groupedNumbers: number[][] = []
  for (let i = 0; i < reversedNumbers.length; i += 4) {
    groupedNumbers.push(reversedNumbers.slice(i, i + 4))
  }
  return groupedNumbers
    .map((nums, i) => {
      const hnums = nums
        .map((n, j) => {
          const hnum = n > 1 || (j === 0 && n === 1) ? NUMBERS[n] : ''
          const unit = n > 0 && j > 0 ? LARGE_NUMBERS[0][j - 1] : ''
          return hnum + unit
        })
        .reduce((a, b) => b + a)
      const lunit = i > 0 && hnums.length > 0 ? LARGE_NUMBERS[1][i - 1] : ''
      return hnums + lunit
    })
    .filter((a) => a.length > 0)
    .reduce((a, b) => b + (delimiter || '') + a)
}
