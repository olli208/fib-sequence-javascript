
const fibonacciSequence = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
const isFibonacci = (value) => fibonacciSequence.includes(value);

const fibonacci = (current) => {
  if (current === 0) return 1;

  let a = 0, b = 1;
  while (b <= 144) {
    if (b > current) return b;
    [a, b] = [b, a + b];
  }

  return 144;
};

const cellFormatter = (rowIndex, colIndex) => `${rowIndex}-${colIndex}`

const clearSubsequenceinRows = (bigArray, subSequence = fibonacciSequence, windowSize = 5) => {
  const replacement = 0
  const result = [...bigArray];

  for (let i = 0; i <= bigArray.length - subSequence.length; i++) {
    const window = bigArray.slice(i, i + subSequence.length);

    let matches = 0;
    for (let j = 0; j < window.length && matches < windowSize; j++) {
      if (window[j] === subSequence[j]) {
        matches++;
      } else {
        break;
      }
    }

    if (matches === windowSize) {
      for (let k = 0; k < windowSize; k++) {
        result[i + k] = replacement;
      }
      break;
    }
  }

  return result;
}

const clearSubsequenceInColumns = (matrix, subSequence = fibonacciSequence, replacement = 0, windowSize = 5) => {
  const numRows = matrix.length;
  const numCols = matrix[0].length;
  const result = matrix.map(row => [...row]);

  for (let col = 0; col < numCols; col++) {
    for (let row = 0; row <= numRows - subSequence.length; row++) {
      let matches = 0;
      for (let k = 0; k < subSequence.length && matches < windowSize; k++) {
        if (result[row + k][col] === subSequence[k]) {
          matches++;
        } else {
          break;
        }
      }

      if (matches === windowSize) {
        for (let k = 0; k < windowSize; k++) {
          result[row + k][col] = replacement;
        }
        break;
      }
    }
  }

  return result;
}

export { isFibonacci, fibonacci, cellFormatter, clearSubsequenceinRows, clearSubsequenceInColumns }