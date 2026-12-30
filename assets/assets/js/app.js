import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));

let mode="login";
const tabs=document.querySelectorAll(".tab");
const nameLabel=document.getElementById("nameLabel");
const submit=document.getElementById("authSubmit");
const message=document.getElementById("authMessage");
tabs.forEach(tab=>tab.addEventListener("click",()=>{
  mode=tab.dataset.tab; tabs.forEach(t=>t.classList.toggle("active",t===tab));
  nameLabel.classList.toggle("hidden",mode!=="register");
  submit.innerHTML=mode==="login"?"Masuk ke akun <b>→</b>":"Buat akun <b>→</b>";
  document.getElementById("password").autocomplete=mode==="login"?"current-password":"new-password";
  message.textContent="";
}));

let auth=null, db=null, firebaseReady=false;
try {
  if (!firebaseConfig.apiKey.startsWith("GANTI_") && !firebaseConfig.projectId.startsWith("GANTI_")) {
    const app=initializeApp(firebaseConfig); auth=getAuth(app); db=getFirestore(app); firebaseReady=true;
  }
} catch(e) { console.error("Firebase belum siap:",e); }

document.getElementById("authForm").addEventListener("submit",async e=>{
  e.preventDefault(); message.textContent="";
  if(!firebaseReady){message.textContent="Firebase belum dikonfigurasi. Isi assets/js/firebase-config.js terlebih dahulu.";return;}
  const email=document.getElementById("email").value.trim();
  const password=document.getElementById("password").value;
  const displayName=document.getElementById("displayName").value.trim();
  submit.disabled=true; submit.textContent="Memproses...";
  try{
    if(mode==="register"){
      if(!displayName) throw new Error("Masukkan nama lengkap.");
      const credential=await createUserWithEmailAndPassword(auth,email,password);
      await updateProfile(credential.user,{displayName});
      await setDoc(doc(db,"users",credential.user.uid),{displayName,email,role:"customer",createdAt:serverTimestamp()});
      message.style.color="#16865b"; message.textContent="Akun berhasil dibuat. Fitur dashboard pesanan akan diaktifkan pada tahap berikutnya.";
    }else{
      await signInWithEmailAndPassword(auth,email,password);
      message.style.color="#16865b"; message.textContent="Berhasil masuk. Dashboard pelanggan sedang disiapkan.";
    }
  }catch(err){message.style.color="#d34d4d";message.textContent=err.message||"Terjadi kesalahan.";}
  finally{submit.disabled=false;submit.innerHTML=mode==="login"?"Masuk ke akun <b>→</b>":"Buat akun <b>→</b>";}
});
