// 2. Valid Anagram - Write a function to determine if two strings contain the exact same characters in the exact same frequencies.

// function anagram(str1, str2) {
//   if (str1.length !== str2.length) {
//     console.log(
//       "Length of both the strings are different therefore they can never be anagrams",
//     );
//     return;
//   }

//   const Hash1 = new Map();
//   const Hash2 = new Map();

//   // checking for repetitions in string1
//   for (let i = 0; i < str1.length; i++) {
//     if (Hash1.has(str1[i])) {
//       Hash1.set(str1[i], Hash1.get(str1[i]) + 1);
//     } else {
//       Hash1.set(str1[i], 1);
//     }
//   }

//   // checking for repetitions in string2
//   for (let i = 0; i < str2.length; i++) {
//     if (Hash2.has(str2[i])) {
//       Hash2.set(str2[i], Hash2.get(str2[i]) + 1);
//     } else {
//       Hash2.set(str2[i], 1);
//     }
//   }

//   console.log(Hash1);
//   console.log(Hash2);

//   // checking if they both are anagrams
//   for (let i = 0; i < str1.length; i++) {
//     let currentWord = str1[i];
//     if (Hash1.get(currentWord) !== Hash2.get(currentWord)) {
//       console.log("Not an ANAGRAM!!");
//       console.log(currentWord);
//       console.log(i);
//       return false;
//     }
//   }
//   console.log("Yes it is an ANAGRAM!");
//   return true;
// }

export function anagram(str1, str2) {
  if (str1.length !== str2.length) {
    console.log("Length miss-match");
    return false;
  }

  // initialized the hash map
  const frequency = new Map();

  // counting the freqency of every character in the string
  for (let i = 0; i < str1.length; i++) {
    if (frequency.has(str1[i])) {
      frequency.set(str1[i], frequency.get(str1[i]) + 1);
    } else {
      frequency.set(str1[i], 1);
    }
  }

  // checking if the another string has the letter with the same freqncy and reducing it to zero
  for (let i = 0; i < str2.length; i++) {
    if (!frequency.has(str2[i]) || frequency.get(str2[i]) === 0) {
      console.log("Not an ANAGRAM");
      return false;
    }
    frequency.set(str2[i], frequency.get(str2[i]) - 1);
  }

  console.log("Yes it in an ANAGRAM");
  return true;
}

let word1 = "anmol";
let word2 = "lomnn";

let result = anagram(word1, word2);
