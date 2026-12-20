# Function contracts and complexity

All exercises are pure functions and do not mutate inputs. Invalid input types raise `TypeError`.

| Function | Contract | Time | Auxiliary space |
|---|---|---|---|
| reverseString | String; reverses Unicode code points | O(n) | O(n) |
| countVowels | String; English vowels only, case insensitive | O(n) | O(n) |
| sumNumbers | Dense array of finite numbers; empty = 0; nonfinite result raises RangeError | O(n) | O(1) |
| findLargestNumber | Dense array of finite numbers; empty = null | O(n) | O(1) |
| isPalindrome | String; NFC, lowercase, letters and digits only; empty normalised text = true | O(n) | O(n) |

Complexities are conventional estimates for these operations; string length is measured in code units or code points as appropriate. JavaScript numbers use floating-point arithmetic, so rounding is possible. Reversal is not grapheme-aware, and palindrome matching is not a full locale-specific case-folding or accent-insensitive comparison. The examples are educational, not production-grade text or financial processing.
