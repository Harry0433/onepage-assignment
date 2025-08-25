// Function that concatenates text using the += operator
function addText() {
    var message = "Hello, ";               // Initial string
    message += "this is added using +=!";  // Add more text using += operator

    // Display the result in the paragraph with id="output"
    document.getElementById("output").innerHTML = message;
}
