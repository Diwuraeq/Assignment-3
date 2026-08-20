function add() {
    var a = Number(document.getElementById("first").value);
    var b = Number(document.getElementById("second").value);

    document.getElementById("result").innerHTML = a + b;
}
function sub() {
    var a = Number(document.getElementById("first").value);
    var b = Number(document.getElementById("second").value);

    document.getElementById("result").innerHTML = a - b;
}
function mul() {
    var a = Number(document.getElementById("first").value);
    var b = Number(document.getElementById("second").value);

    document.getElementById("result").innerHTML = a * b;
}
function div() {
    var a = Number(document.getElementById("first").value);
    var b = Number(document.getElementById("second").value);

    if (b == 0) {
        document.getElementById("result").innerHTML = "Cannot divide by zero";
    } else {
        document.getElementById("result").innerHTML = a / b;
    }
}
function checkGreater() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    if (a > b) {
        document.getElementById("answer").innerHTML = "First number is greater";
    } else {
        document.getElementById("answer").innerHTML = "First number is not greater";
    }}
function checkLess() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);

    if (a < b) {
        document.getElementById("answer").innerHTML = "First number is less";
    } else {
        document.getElementById("answer").innerHTML = "First number is not less";
    }}
function checkGreaterEqual() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    if (a >= b) {
        document.getElementById("answer").innerHTML = "First number is greater or equal";
    } else {
        document.getElementById("answer").innerHTML = "First number is less";
    }
}
function checkLessEqual() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    if (a <= b) {
        document.getElementById("answer").innerHTML = "First number is less or equal";
    } else {
        document.getElementById("answer").innerHTML = "First number is greater";
    }
}
function checkEqual() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    
    if (a == b) {
        document.getElementById("answer").innerHTML = "The numbers are equal";
    } else {
        document.getElementById("answer").innerHTML = "The numbers are not equal";
    }}
function checkNotEqual() {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);

    if (a != b) {
        document.getElementById("answer").innerHTML = "The numbers are not equal";
    } else {
        document.getElementById("answer").innerHTML = "The numbers are equal";
    }
}