// 1. Two Sum - Given an array of integers and a target sum, return the indices of the two numbers that add up to the target in O(N) time.
//
// arrHash.get()
// arrHash.has()
// arrHash.set()

function twoSum(arr, target) {
  const arrHash = new Map();

  for (let i = 0; i < arr.length; i++) {
    arrHash.set(arr[i], i);
    let currentValue = arr[i];
    let reqValue = target - currentValue;

    // first checking if the current value is the required value
    if (arrHash.has(reqValue)) {
      return {
        a: arrHash.get(reqValue),
        b: i,
      };
    }
  }
  console.log("Could not find two numbers which add up to the target value");
  return;
}

let arr1 = [9, 4, 5, 1, 23, 4, 77, 5, 24];
let target = 82;

const result = twoSum(arr1, target);
console.log(result);
