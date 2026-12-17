# DSA-2

My Data Structures & Algorithms practice repo. Each problem is solved in both **Python** and **TypeScript**, so the same logic can be compared across the two languages.

The README has two parts:

- [Algorithms and Concepts](#algorithms-and-concepts): the building blocks, such as sorting algorithms.
- [DSA Questions](#dsa-questions): problems solved using them.

Click any entry to expand or collapse it. Each entry holds its notes, complexity and the commands to run it.

## Structure

```
DSA-2/
└── Sorting/
    ├── 1. Selection_sort.py
    ├── 1. Selection_sort.ts
    ├── 2. Bubble_sort.py
    └── 2. Bubble_sort.ts
```

Files are grouped by topic and numbered in the order they were solved.

## Algorithms and Concepts

### Sorting

| # | Algorithm | Python | TypeScript | Time | Space |
|---|-----------|--------|------------|------|-------|
| 1 | Selection Sort | [py](<Sorting/1. Selection_sort.py>) | [ts](<Sorting/1. Selection_sort.ts>) | O(n²) | O(1) |
| 2 | Bubble Sort | [py](<Sorting/2. Bubble_sort.py>) | [ts](<Sorting/2. Bubble_sort.ts>) | O(n²) | O(1) |

<details>
<summary><b>1. Selection Sort</b></summary>

Find the smallest element in the unsorted part of the array and swap it into the front. Repeat for every position except the last one, which is already in place by then.

**How it works**

- **Outer loop** `i` goes from `0` to `n - 2` and marks the position being filled.
- **Inner loop** `j` scans `i + 1` to `n - 1` to find the index of the minimum.
- **Swap** the minimum with the element at `i`.

**Example** with `[13, 46, 24, 52, 20, 9]`:

| Pass | Minimum found | Array after swap |
|------|---------------|------------------|
| 1 | 9 | `[9, 46, 24, 52, 20, 13]` |
| 2 | 13 | `[9, 13, 24, 52, 20, 46]` |
| 3 | 20 | `[9, 13, 20, 52, 24, 46]` |
| 4 | 24 | `[9, 13, 20, 24, 52, 46]` |
| 5 | 46 | `[9, 13, 20, 24, 46, 52]` |

**Complexity**

- **Time:** O(n²) in best, average and worst case, since the inner scan always runs in full.
- **Space:** O(1), it sorts in place.
- **Stable:** No. The swap can move an element past an equal one.

**Code:** [Python](<Sorting/1. Selection_sort.py>) · [TypeScript](<Sorting/1. Selection_sort.ts>)

**Running the code**

The file names contain a space, so keep the quotes.

Python (3.x):

```powershell
py "Sorting/1. Selection_sort.py"
```

TypeScript (Node.js 23.6+ runs `.ts` files directly):

```powershell
node "Sorting/1. Selection_sort.ts"
```

On older Node versions, use `npx tsx "Sorting/1. Selection_sort.ts"` instead.

Both print the sorted array (Node adds spaces inside the brackets):

```
[9, 13, 20, 24, 46, 52]
```

</details>

<details>
<summary><b>2. Bubble Sort</b></summary>

Compare each pair of neighbours and swap them if they are in the wrong order. After every pass the largest remaining element has "bubbled" to the end. Stop as soon as a pass makes no swap, because the array is sorted by then.

**How it works**

- **Outer loop** `i` counts the passes, at most `n` of them.
- **Inner loop** `j` walks the array from the start and compares `arr[j]` with `arr[j + 1]`.
- **Swap** the pair if `arr[j] > arr[j + 1]`, and set the `did_swap` flag.
- **Early exit:** if a pass finishes with `did_swap` still `0`, break out of the outer loop.

**Example** with `[3, 46, 24, 52, 20, 9]`:

| Pass | Swaps | Array after pass |
|------|-------|------------------|
| 1 | 3 | `[3, 24, 46, 20, 9, 52]` |
| 2 | 2 | `[3, 24, 20, 9, 46, 52]` |
| 3 | 2 | `[3, 20, 9, 24, 46, 52]` |
| 4 | 1 | `[3, 9, 20, 24, 46, 52]` |
| 5 | 0 | `[3, 9, 20, 24, 46, 52]`, no swap so the loop stops |

**Complexity**

- **Time:** O(n²) in the average and worst case. O(n) in the best case, when the array is already sorted and the first pass makes no swap.
- **Space:** O(1), it sorts in place.
- **Stable:** Yes. Only neighbours are swapped, and only when the left one is strictly greater, so equal elements keep their order.

**Code:** [Python](<Sorting/2. Bubble_sort.py>) · [TypeScript](<Sorting/2. Bubble_sort.ts>)

**Running the code**

The file names contain a space, so keep the quotes.

Python (3.x):

```powershell
py "Sorting/2. Bubble_sort.py"
```

TypeScript (Node.js 23.6+ runs `.ts` files directly):

```powershell
node "Sorting/2. Bubble_sort.ts"
```

On older Node versions, use `npx tsx "Sorting/2. Bubble_sort.ts"` instead.

Both print the sorted array (Node adds spaces inside the brackets):

```
[3, 9, 20, 24, 46, 52]
```

</details>

## DSA Questions

No questions added yet. Each solved question will get its own collapsible entry here, with the approach, complexity and the commands to run it.
