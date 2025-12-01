function launchbrowser(browserName) {

if(browserName="chrome"){
    console.log("Launching Chrome browser...")
}
else{
    console.log("Launching default browser...")
}
}

function runTests(testType) {

switch(testType){
    case "smoke":
        console.log("Running smoke tests")
        break
    case "sanity":
        console.log("Running sanity tests")
        break
    case "regression":
        console.log("Running regression tests")
        break
    default:
        console.log("Running Default Smoke Tests")
}
}

launchbrowser("chrome")
runTests("smoke")