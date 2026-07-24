document.getElementById('buttonid').addEventListener('click', function (e) {
    e.preventDefault()
    const mobileNumber = 12345678
    const passWord = 1234
    const mobileNumberValue = document.getElementById('mobile-number').value;
    const mobileNumberValueConvert = parseInt(mobileNumberValue);
    const passWordValue = document.getElementById('passwordid').value;
    const passWordValueConvert = parseInt(passWordValue);
    console.log(mobileNumberValueConvert, passWordValueConvert);
    if (mobileNumberValueConvert === mobileNumber && passWordValueConvert === passWord) {
        window.location.href = "./home.html"
    }
    else {
        alert("Invalid Credentioal")
    }
})