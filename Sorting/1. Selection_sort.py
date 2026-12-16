def selection_sort(arr):
    arr_len = len(arr)
    for i in range(arr_len-1):
        max_index = i
        for j in range(i+1, arr_len):
            if arr[j] < arr[max_index]:
                max_index = j
        [arr[max_index], arr[i]] = [arr[i], arr[max_index]]
    return arr

arr = [13,46,24,52,20,9]
print(selection_sort(arr))