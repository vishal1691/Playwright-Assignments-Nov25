let str = "welcome to my team"

let charArray = str.split(' ')

console.log(charArray)

// last word in the array
let lastWord = charArray[charArray.length-1]

console.log("Last word is: " + lastWord)

// length of the last word
let lastWordLength = lastWord.length

console.log("Length of last word is: " + lastWordLength)