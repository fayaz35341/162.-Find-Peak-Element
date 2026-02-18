/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function(nums) {
    let n=nums.length
    let l=0
    let h=n-1 

    while( h>=l){
        let mid=Math.floor((l+h)/2)
        if (nums[mid]<nums[mid+1]) {
            l=mid+1
        }
        else{
            h=mid-1
        }
    }return l
    
};
