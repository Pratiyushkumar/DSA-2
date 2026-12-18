def Insertion_sort(nums):
    n = len(nums)
    for i in range(n-1):
        j = i+1
        while(nums[j] < nums[j-1] and j > 0):
            [nums[j], nums[j-1]]=[nums[j-1], nums[j]]
            j = j-1
    return nums

arr = [14,9,15,12,6,8,13]

print(Insertion_sort(arr))