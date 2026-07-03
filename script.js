function validateForm(){
    const name=document.getElementById("name").value
    const address=document.getElementById("Address").value
    const email=document.getElementById("email").value
    const password=document.getElementById("password").value
    const subject=document.getElementById("subject").value
    const agree=document.getElementById("agree").checked
    const nameerror=document.getElementById("name-error")
    const addresserror=document.getElementById("Address-error")
    const emailerror=document.getElementById("email-error")
    const passworderror=document.getElementById("password-error")
    const subjecterror=document.getElementById("subject-error")
    const agreeerror=document.getElementById("agree-error")
    nameerror.textContent=""
    addresserror.textContent=""
    emailerror.textContent=""
    passworderror.textContent=""
    subjecterror.textContent=""
    agreeerror.textContent=""
    let isValid=true
    if(name===""||/\d/.test(name))
    {
        nameerror.textContent="Please enter your name properly"
        isValid=false
    }
    if(address==="")
    {
        addresserror.textContent="Please Enter your Address"
        isValid=false
    }
     if(email===""||!email.includes("@"))
    {
        emailerror.textContent="Please Enter your valid Emaill"
        isValid=false
    }
 if(password===""||password.length<6)
    {
        passworderror.textContent="Enter your Password"
        isValid=false
    }
    if(subject==="")
    {
        subjecterror.textContent="Pleace Select Course"
        isValid=false
    }
   if(!agree)
    {
        addresserror.textContent="Please agree above information "
        isValid=false
    }
    return isValid

}