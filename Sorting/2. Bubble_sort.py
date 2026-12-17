def Bubble_sort(arr):
    n = len(arr)
    for i in range(n-1,-1,-1):
        did_swap = 0
        for j in range(n-1):
            if arr[j] > arr[j+1]:
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]]
                did_swap = 1
        if did_swap == 0:
            break
    return arr

arr = [3, 46, 24, 52, 20, 9]

print(Bubble_sort(arr))