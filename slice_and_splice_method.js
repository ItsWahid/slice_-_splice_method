/**
 * const arr = ["A", "B", "C", "D"];
const removed = arr.splice(2, 1, arr[0]);
arr[0] = removed[0]
console.log(arr);
console.log(removed); */

const updatedCrew = ["A", "B", "C", "D"];
const fromIndex = 0; // A
const toIndex = 2;   // C
updatedCrew[fromIndex] =
  updatedCrew.splice(toIndex, 1, updatedCrew[fromIndex])[0];
  console.log(updatedCrew);