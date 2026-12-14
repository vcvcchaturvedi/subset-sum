# subset-sum
Ultra fast subset sum solver

Behold the ultra fast heuristic for Subset Sum problem.
  1. The index.js file has following algorithm:
Create a 2d array where first row is the entire input array sorted ascending, and the remaining array is n-1 by n (n is the size of the asc sorted input array) all other rows are sums of i and j row and column elements from the input array, means if array is [1,2,3,5] then the 2d array is:

pairs = [

1 2 3 4

0 3 4 5 // row that adds each topmost element to 1 leaving 1 cell

0 0 5 6 //row that adds each topmost element to 2 leaving 2 cells

0 0 0 7 //row that adds each topmost element to 3 leaving 3 cells

]

Next it starts with right and bottom most element (7) as initial sum and adds chosen elements as 4 and 3 from column and row order. It then skips 2 element to left and right in table and moves to pairs' 2nd row and 2nd column that is pairs[1][1] which is 3, this is because entire 4th row is already accounted for and from 3rd row we can take 5 or 6 but 5 belongs to 3 which we already accounted in chosen and 6 is accounted for by 4. So we add 7+3=10 as new sum, if this sum is lower than the target we will move further left and top in the array. Also at every step we will also consider if remaining sum is in original array (row 0) as sometimes because of odd and even issue the array recursion doesn't reach 1st row.

If the sum at any point is greater or moving left and top doesn't give a solution for current last element (in this example 7), we will move upwards in the row of the last element if there is possibility (example we will take sum=6) and proceed as per step 2, otherwise we will move one column to left and take it's last non zero element and proceed again as per step 2.

For the initial step I am taking the target as (totalSum-target) if (totalSum-target) is lesser than target and then excluding the elements from input array of the resulting subset found to give the remaining subset which would be the final answer. For example if I have input = [1,2,4,7,11] and target = [15], so totalSum (sum of all elements of input) = 25 and totalSum-target = 10 which is lesser than target so I will take newTarget = 10 and find equaivalent subset = [1,2,7] and then remove these from input to get final subset as [4,11].
  
  2. The index-final.js file is AI modified version file of index.js

  The index.js works extremely fast on hard smaller instances but fails with maxheapmemory/takes time on larger instances. The index-final.js file works fast on large instances but takes time on smaller instances.


