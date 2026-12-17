function Bubble_sort(arr: number[]) {
  let n = arr.length;
  for (let i = n - 1; i >= 0; i--) {
    let didSwap = 0;
    for (let j = 0; j < n; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        didSwap = 1;
      }
    }
    if (didSwap === 0) {
      break;
    }
  }

  return arr;
}

let arr = [3, 46, 24, 52, 20, 9];

console.log(Bubble_sort(arr));
