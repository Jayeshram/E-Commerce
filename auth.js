function login(){
  let username=document.getElementById("username").value.trim();
  let password=document.getElementById("password").value.trim();
  let error=document.getElementById("error");
  if(username==="admin"&&password==="1234"){
    localStorage.setItem("loggedIn",true);
    window.location.href="index.html";
  }else{error.innerText="Invalid credentials";}
}
