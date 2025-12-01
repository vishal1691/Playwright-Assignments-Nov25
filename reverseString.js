function reverseString(str) {
    // Convert the string into an array of characters
    let charArray = str.split('')
    let rev = ''

    // Iterate backwards through characters to build reversed string

    for(let i = charArray.length-1; i >= 0; i--){
          rev = rev + str.charAt(i)
    }
    console.log(rev)

    if (str===rev){
        console.log("Strings are same")
    }else{
        console.log("Strings are not same")
    }
}

reverseString("malayalam")