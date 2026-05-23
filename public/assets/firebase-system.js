import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const $ = id => document.getElementById(id);

let app;
let auth;
let db;
let currentUser = null;

function isFirebaseConfigured(){
  return firebaseConfig.apiKey && !firebaseConfig.apiKey.includes("PASTE_");
}

function showUser(text){
  if($("firebaseUser")) $("firebaseUser").innerHTML = text;
}

function getLocalProgress(){
  const score = Number(localStorage.score || 0);
  return Math.min(100, score);
}

function getLocalName(){
  try{
    const u = JSON.parse(localStorage.user || "null");
    return u?.name || "Learner";
  }catch(e){
    return "Learner";
  }
}

function initFirebase(){
  if(!isFirebaseConfigured()){
    showUser("Firebase config not added yet. Open <b>assets/firebase-config.js</b> and paste your Firebase web config.");
    return false;
  }

  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  onAuthStateChanged(auth, async user => {
    currentUser = user;
    if(user){
      showUser(`✅ Logged in as <b>${user.displayName || "Learner"}</b><br>${user.email || ""}`);

      const snap = await getDoc(doc(db, "users", user.uid));
      if(snap.exists()){
        const data = snap.data();
        if(data.progress !== undefined){
          localStorage.score = data.progress;
          const stat = $("statScore");
          const bar = $("progressBar");
          const text = $("progressText");
          if(stat) stat.textContent = data.progress;
          if(bar) bar.style.width = Math.min(100, data.progress) + "%";
          if(text) text.textContent = Math.min(100, data.progress) + "% completed";
        }
      }
    }else{
      showUser("Not logged in.");
    }
  });

  return true;
}

const ready = initFirebase();

if($("firebaseLogin")){
  $("firebaseLogin").onclick = async () => {
    if(!ready) return alert("Add Firebase config first.");
    await signInWithPopup(auth, new GoogleAuthProvider());
  };
}

if($("firebaseLogout")){
  $("firebaseLogout").onclick = async () => {
    if(!ready) return;
    await signOut(auth);
  };
}

if($("firebaseSaveProgress")){
  $("firebaseSaveProgress").onclick = async () => {
    if(!ready) return alert("Add Firebase config first.");
    if(!currentUser) return alert("Please login first.");

    const progress = getLocalProgress();

    await setDoc(doc(db, "users", currentUser.uid), {
      name: currentUser.displayName || getLocalName(),
      email: currentUser.email || "",
      progress,
      updatedAt: new Date().toISOString(),
      platform: "Srijon StudyHub X"
    }, { merge:true });

    alert("Progress saved to Firebase.");
  };
}

if($("firebaseCert")){
  $("firebaseCert").onclick = async () => {
    if(!ready) return alert("Add Firebase config first.");
    if(!currentUser) return alert("Please login first.");

    const progress = getLocalProgress();
    if(progress < 70){
      return alert("You need at least 70% progress/score to create a verified certificate.");
    }

    const certId = "SHX-" + new Date().getFullYear() + "-" + Math.floor(10000 + Math.random() * 90000);
    const name = document.getElementById("certName")?.value || currentUser.displayName || getLocalName();

    await setDoc(doc(db, "certificates", certId), {
      certId,
      name,
      email: currentUser.email || "",
      userId: currentUser.uid,
      progress,
      course: "Programming Fundamentals",
      issuedBy: "Srijon StudyHub X",
      creator: "Srijon Debnath",
      issuedAt: new Date().toISOString()
    });

    if($("verifyInput")) $("verifyInput").value = certId;
    if($("verifyResult")){
      $("verifyResult").innerHTML = `<span class="ok">✅ Verified certificate created!</span><br><b>ID:</b> ${certId}<br>Save this ID for verification.`;
    }
  };
}

if($("verifyCertificate")){
  $("verifyCertificate").onclick = async () => {
    if(!ready) return alert("Add Firebase config first.");

    const id = $("verifyInput")?.value.trim();
    if(!id) return alert("Enter certificate ID.");

    const snap = await getDoc(doc(db, "certificates", id));

    if(snap.exists()){
      const c = snap.data();
      $("verifyResult").innerHTML = `
        <span class="ok">✅ Certificate Verified</span><br>
        <b>Name:</b> ${c.name}<br>
        <b>Course:</b> ${c.course}<br>
        <b>Progress:</b> ${c.progress}%<br>
        <b>Issued By:</b> ${c.issuedBy}<br>
        <b>Creator:</b> ${c.creator}<br>
        <b>Certificate ID:</b> ${c.certId}
      `;
    }else{
      $("verifyResult").innerHTML = `<span class="bad">❌ Certificate not found</span>`;
    }
  };
}
