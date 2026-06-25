// 3. Contains Duplicate - Check if an array has any repeating elements, returning a boolean.

function checkBool(arr) {
  let len = arr.length;

  // checking if the array is empty
  if (len === 0) {
    console.log("Empty array..");
    return false;
  }

  // create a hash map to store all the info
  const freq = new Map();

  // checking if a certain value in the hash map has more than one repetition
  for (let i = 0; i < len; i++) {
    if (freq.has(arr[i])) {
      return false;
    }
    freq.set(arr[i], 1);
  }

  // if the code reaches here it means that there is not repitions there we can send the value as true
  return true;
}

const testArr = [1, 2, 4, 66, 3, 5, 8, 9, 6];
const result = checkBool(testArr);

if (result) {
  console.log("No Duplicate values");
} else {
  console.log("Duplicate values detected");
}
