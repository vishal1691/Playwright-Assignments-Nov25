var genderType = "male"

function printGender() {

    let color = "brown"

    if  (genderType.startsWith("female")) {
        var age = 30
        let color = "pink"
        console.log("Inside if block: " + color)
    }
    else {
        var age = 35
        console.log("Inside if block: " + color)
    }
    
    console.log("Age: " + age)
}

printGender()
console.log("Gender: " + genderType)