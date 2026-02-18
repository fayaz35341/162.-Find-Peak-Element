class Solution:
    def findPeakElement(self, nums: List[int]) -> int:
        n=len(nums)
        l=0
        h=n-1 
        if n==1:
            return 0
        while( h>l):
            mid=((l+h)//2)
            if (nums[mid]>nums[mid+1]) :
                h=mid
            else:
                l=mid+1
        return l
