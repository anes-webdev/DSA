// Here we have some examples of  O(log n):

// O(log n)
function countDivisions(n) {
  let count = 0;

  while (n > 1) {
    console.log("Hi");
    n = Math.floor(n / 2);
    count++;
  }

  return count;
}

console.log(countDivisions(16)); // 4

// O(log n)
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
