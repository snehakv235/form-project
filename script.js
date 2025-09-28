let main=document.querySelector(".containers")
let FullName=document.querySelector("#name")
let Email=document.querySelector("#email")
let number=document.querySelector("#Phone-number")
let Password=document.querySelector("#password")
let Confirm=document.querySelector("#Confirm-password")
let button=document.querySelector(".button")
let Error=document.querySelector("#error")
let divs=document.querySelector(".success")
let confirmName=document.querySelector("#confirmName")
let confirmEmail=document.querySelector("#confirmEmail")
let confirmNum=document.querySelector("#confirmNum")
let final=document.querySelector(".final")
let edit=document.querySelector(".changes")
let notify=document.querySelector("#notify")
let thankMessage=document.querySelector("#thank")
let nameError=document.querySelector("#NameError")
let emailError=document.querySelector("#EmailError")
let phoneError=document.querySelector("#PhoneError")
let passwordError=document.querySelector("#PasswordError")
let confirmError=document.querySelector("#ConfirmError")



function validateName(){
if(FullName.value.length>0&&FullName.value.length<5)

{
  //if fullname values length less than 5
nameError.textContent='name must have more than 5 characters ';
return false;

}
nameError.textContent="";
return true;
}
 
  
  function validateEmail(){
    let pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!pattern.test(Email.value)){
      emailError.textContent="Enter a valid email address";
      return false;
    }
    emailError.textContent="";
    return true;
  }

  function validatePhone(){
    if(number.value=="123456789"||number.value.length<10){
  phoneError.textContent='invalid phone number'
  return false;

  }
  phoneError.textContent="";
  return true;


  }

  function validatePassword(){
  if(
    Password.value=='password'||Password.value=='PASSWORD'||Password.value==FullName.value||Password.value.length <8
  ){
    passwordError.textContent="password is not strong"
    return false;

  }
  passwordError.textContent="";
  return true;
  }


 function validateConfirm(){
 if(Confirm.value!==Password.value){
    confirmError.textContent="Password missmatch.Make sure both fields match";
    return false;//password validation
 }
 confirmError.textContent="";
 return true;


  }


  //live validation

FullName.addEventListener("change",validateName);
Email.addEventListener("change",validateEmail);
number.addEventListener("change",validatePhone);
Password.addEventListener("change",validatePassword);
Confirm.addEventListener("change",validateConfirm);


main.addEventListener("submit",(e)=>{
  e.preventDefault();
  let valid=validateName&&validateEmail&&validatePhone&&validatePassword&&validateConfirm;
  if(!valid){
    return;//if anything is invalid stops here do nothing
  }
  main.style.display="none"
  divs.style.display="block"
  confirmName.textContent=FullName.value;
  confirmEmail.textContent=Email.value;
  confirmNum.textContent=number.value;
})


 final.addEventListener("click",()=>{

  alert("form submitted successfully!🥳")
  edit.style.display="none"
  final.style.display="none"
  notify.textContent="Your details :"
  thankMessage.style.display="block"

 })
 edit.addEventListener("click",()=>{
  main.style.display="block"
  divs.style.display="none"
 })