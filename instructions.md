**Objective:** Write a simple coding exercise to recap the concept of `for...of` loops using JavaScript.

## Exercise: Sum of Array Values

Create an array of numbers and use a `for...of` loop to calculate the sum of its values.

### Steps

1. Create an array named `numbers` containing several numeric values.

2. Create a variable named `sum` and initialize it to `0`.

3. Use a `for...of` loop to iterate through the `numbers` array.

4. Inside the loop, add the current value of each iteration to the `sum`.

5. After the loop has finished, log the `sum` to the console.

### Example Output

Output 1:
```
Array: [1, 2, 3, 4, 5]
Sum: 15
```

<details>
<summary>Full Code</summary>

```javascript
const numbers = [1, 2, 3, 4, 5];
let sum = 0;

for (const number of numbers) {
  sum += number;
}

console.log(`Array: ${numbers}`);
console.log(`Sum: ${sum}`);
```

</details>