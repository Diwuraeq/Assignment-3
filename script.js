var number = Math.floor(Math.random() * 10) + 1;
var time = 10;
function checkGuess() {
    var guess = document.getElementById("guess").value;

    if (guess == number) {
        document.getElementById("result").innerHTML = "You got it!";
    }
    else if (guess < number) {document.getElementById("result").innerHTML = "Too low!";}
    else {document.getElementById("result").innerHTML = "Too high!";}
}
var timer = setInterval(function() {
    time = time - 1;document.getElementById("time").innerHTML = time;
    if (time == 0) {
        clearInterval(timer);document.getElementById("result").innerHTML =
        "Time is up! The number was " + number;}
}, 1000);