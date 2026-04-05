function validateForm(){
let m = document.getElementById("mobile").value;
let e = document.getElementById("email").value;

if(m.length != 10 || isNaN(m)){
alert("Enter valid 10 digit mobile");
return false;
}

if(!e.includes("@")){
alert("Enter valid email");
return false;
}

alert("Submitted successfully");
return true;
}
