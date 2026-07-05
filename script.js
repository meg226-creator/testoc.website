async function sendMessage(){

const input=document.getElementById("message");

const message=input.value;

if(message==="") return;

const chat=document.getElementById("chat");

chat.innerHTML+=`<div class="user"><b>You:</b> ${message}</div>`;

input.value="";

const response=await fetch("/chat",{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

message

})

});

const data=await response.json();

chat.innerHTML+=`<div class="ai"><b>Moon AI:</b> ${data.reply}</div>`;

chat.scrollTop=chat.scrollHeight;

}