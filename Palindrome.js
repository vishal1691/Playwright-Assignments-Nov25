let originalWord = "apple"

let reversedWord = ""

for ( let i = originalWord.length - 1; i >=0; i--){
    reversedWord += originalWord.charAt(i)
}   
console.log(reversedWord)

if (originalWord === reversedWord){
    console.log(originalWord + " is a palindrome")
} else {
    console.log(originalWord + " is not a palindrome")
}