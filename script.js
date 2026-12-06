const EMAIL="nexiumlb@gmail.com", WHATSAPP="9613399627";
const $=s=>document.querySelector(s);
$(".menu").addEventListener("click",e=>{const o=$("nav ul").classList.toggle("open");e.target.setAttribute("aria-expanded",o)});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>$("nav ul").classList.remove("open")));
function msg(){const f=new FormData($("#inquiry"));return["New project inquiry for NEXIUM","","Name: "+f.get("name"),"Business: "+f.get("business"),"Email: "+f.get("email"),"Phone: "+f.get("phone"),"Service: "+f.get("service"),"Budget: "+f.get("budget"),"","Project:",f.get("details")].join("\n")}
$("#inquiry").addEventListener("submit",e=>{e.preventDefault();
location.href="mailto:"+EMAIL+"?subject="+encodeURIComponent("Project inquiry — "+$("#name").value)+"&body="+encodeURIComponent(msg())});
$("#wa").addEventListener("click",()=>{if(!$("#inquiry").reportValidity())return;
window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(msg()),"_blank","noopener")});
$("#mail-link").href="mailto:"+EMAIL;$("#wa-link").href="https://wa.me/"+WHATSAPP;
$("#cta-wa").href="https://wa.me/"+WHATSAPP;
