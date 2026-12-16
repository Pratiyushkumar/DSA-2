function selection_sort(arr: number[]): number[] {
  let arr_len = arr.length;
  for (let i = 0; i < arr_len - 1; i++) {
    let max_index = i;
    for (let j = i + 1; j < arr_len; j++) {
      if (arr[j] < arr[max_index]) {
        max_index = j;
      }
    }
    [arr[i], arr[max_index]] = [arr[max_index], arr[i]];
  }
  return arr;
}

let arr = [13, 46, 24, 52, 20, 9];
console.log(selection_sort(arr));
