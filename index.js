let  otp;

function fun() {
    let num1 = Math.floor(Math.random() * 100000)
    otp = "" + num1;
    console.log(otp);
    alert(`This is your otp: ${otp}`)
}

function fun1() {
    let userGivenOtp = document.querySelector("#otpvalue").value
    if (userGivenOtp == otp) {
        document.querySelector("form").action = "https://www.bmw.in"
        document.querySelector("#status").type = "submit"
    }
    else {
        document.querySelector("#result").innerHTML = "Invalid OTP"
        document.querySelector("#result").style.color = "red"
    }
}