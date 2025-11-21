export function endingsYears(n: number) {
  const last_digit = n % 10
  const last_two_digits = n % 100

  if (last_digit === 1 && last_two_digits !== 11) {
    return 'год'
  }
  if (
    (last_digit === 2 && last_two_digits !== 12) ||
    (last_digit === 3 && last_two_digits !== 13) ||
    (last_digit === 4 && last_two_digits !== 14)
  ) {
    return 'года'
  }
  return 'лет'
}
