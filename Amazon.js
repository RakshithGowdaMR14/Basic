
function sendOTP()
{

const inp=document.getElementById("mob").value;
    document.getElementById("displaytext").innerText=inp;

const number=document.getElementById("mob").value;
if(!number){
    alert("Please Enter Email or Mobile Number");
    return;
}
genOTP=Math.floor(1000+Math.random()*9000).toString();
alert("Amazon: "+genOTP+" is your sign-in OTP.For your security, don't share it. Amazon will never contact you to ask for this OTP")

document.getElementById("email-section").classList.add("hidden");
document.getElementById("otp-section").classList.remove("hidden");
}

function verifyOTP() {

    const userOTP = document.getElementById("otp").value;

    if (userOTP === genOTP) {
        document.getElementById("err").style.color="green";
        document.getElementById("err").innerText="Login successfull redirecting......";

        setTimeout(() => {
            window.location.href = "https://www.amazon.in/?tag=msndeskabkin-21&ref=nav_ya_signin&adgrpid=1329311168025487&hvadid=83082214468070&hvnetw=o&hvqmt=e&hvbmt=be&hvdev=c&hvlocint=&hvlocphy=116072&hvtargid=kwd-83082829756950:loc-90&hydadcr=5650_2377261&mcid=6233a7c588f136ff9af0c63d9f6745bc&&";
        }, 200);
    }
    else {
        document.getElementById("err").style.color="red";
        document.getElementById("err").innerText="Invalid OTP. Please check your code and try again.";
    }
}