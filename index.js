// // dsa test 3

// ✅ 1. First Non-Repeating Character (Without Using Extra Array)

// Write a function that returns the first non-repeating character in a string.
// If all characters repeat, return null.

// Input: "aabbcddeff"
// Output: "c"

// 👉 Constraint:

// Use only one object (hashmap).

// Time Complexity should be O(n).

let input = "aabbcddeff";

function NRC(string) {
  let count = {};

  for (let character of string) {
    count[character] = count[character] ? count[character] + 1 : 1;
    
  }

  console.log(count);

  for (let character of string) {
    if (count[character] === 2) {
      return character;
    }
  }


  return null;
}

NRC("aabbcddeff");

// ✅ 2. Longest Consecutive Sequence (Unsorted Array)

// Find the length of the longest consecutive elements sequence in an unsorted array.

// Input: [100, 4, 200, 1, 3, 2]
// Output: 4
// Explanation: Sequence is [1,2,3,4]

// 👉 Constraint:

// Time Complexity must be O(n)

// Do NOT sort the array.

function longestConsecutive(arr) {
  let map = {};
  let longest = 0;

 
  for (let num of arr) {
    map[num] = true;
  }

  for (let num of arr) {

    if (!map[num - 1]) {

      let current = num;
      let length = 1;

      while (map[current + 1]) {
        current++;
        length++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}

console.log(longestConsecutive([100,4,200,1,3,2])); 


// ✅ 3. Find Pair With Given Sum (Return Indices, Not Values)

// Given an array and a target, return indices of the two numbers that add up to the target.

// Input: arr = [8, 7, 2, 5, 3, 1], target = 10
// Output: [0, 2]  // because 8 + 2 = 10

// 👉 Constraint:

// Cannot use nested loops.

// Only one pass allowed.


function twoSum(arr, target) {
  let map = {};

  for (let i = 0; i < arr.length; i++) {
    let need = target - arr[i];

    if (map[need] !== undefined) {
      return [map[need], i];
    }

    map[arr[i]] = i;
  }

  return null;
}

console.log(twoSum([8,7,2,5,3,1], 10)); // [0,2]




// ✅ 4. Group Anagrams Without Sorting

// Group words that are anagrams without sorting the string.

// Input: ["eat", "tea", "tan", "ate", "nat", "bat"]
// Output:
// [
//   ["eat", "tea", "ate"],
//   ["tan", "nat"],
//   ["bat"]
// ]

// 👉 Constraint:

// Do NOT use .sort() on strings.

// Use character frequency mapping instead.

function groupAnagrams(words) {
  let map = {};

  for (let word of words) {
    let count = new Array(26).fill(0);

    for (let ch of word) {
      count[ch.charCodeAt(0) - 97]++;
    }

    let key = count.join(",");

    if (!map[key]) {
      map[key] = [];
    }

    map[key].push(word);
  }

  return Object.values(map);
}

console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));
