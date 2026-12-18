function Insertion_sort(nums: number[]) {
  let n = nums.length;
  for (let i = 0; i < n; i++) {
    let j = i + 1;
    while (nums[j] < nums[j - 1] && j > 0) {
      [nums[j], nums[j - 1]] = [nums[j - 1], nums[j]];
      j--;
    }
  }
  return nums;
}

let arr = Insertion_sort([14, 9, 15, 12, 6, 8, 13]);

console.log(Insertion_sort(arr));
