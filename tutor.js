import { db, auth } from "./firebase-config.js";
import {
  doc, setDoc, getDoc, collection, getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// TAB SWITCHING
window.showTab = function(tabName) {
  document.querySelectorAll(".tab-content").forEach(t => t.classList.add("hidden"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tabName).classList.remove("hidden");
  event.target.classList.add("active");
};

// LOGOUT
window.logout = async function() {
  await signOut(auth);
  window.location.href = "index.html";
};

// SAVE TUTOR PROFILE
window.saveProfile = async function() {
  const name = document.getElementById("tutor-name").value.trim();
  const subject = document.getElementById("tutor-subject").value.trim();
  const location = document.getElementById("tutor-location").value.trim();
  const experience = document.getElementById("tutor-experience").value.trim();
  const salary = document.getElementById("tutor-salary").value.trim();
  const number = document.getElementById("tutor-number").value.trim();
  const education = document.getElementById("tutor-education").value.trim();
  const bio = document.getElementById("tutor-bio").value.trim();

  if (!name || !subject || !location) {
    alert("Please fill name, subject and location at minimum.");
    return;
  }

  const btn = document.querySelector("#tab-profile button");
  btn.disabled = true;
  btn.innerText = "Saving...";

  try {
    await setDoc(doc(db, "tutors", auth.currentUser.uid), {
  name, subject, location, experience, salary, education, bio, number,
  verified: false,
  uid: auth.currentUser.uid
});
    document.getElementById("profile-status").innerText = "✅ Profile saved successfully!";
    document.getElementById("tutor-number").value = p.number || "";
  } catch (error) {
    alert("Failed to save: " + error.message);
  }

  btn.disabled = false;
  btn.innerText = "Save Profile";
};

// SEARCH GUARDIAN REQUIREMENTS
window.searchRequirements = async function() {
  const subject = document.getElementById("req-search-subject").value.toLowerCase();
  const location = document.getElementById("req-search-location").value.toLowerCase();

  const snapshot = await getDocs(collection(db, "requirements"));
  let html = "";

  snapshot.forEach(doc => {
    const r = doc.data();
    const rSubject = (r.subject || "").toLowerCase();
    const rLocation = (r.location || "").toLowerCase();

    const matchSubject = !subject || rSubject.includes(subject);
    const matchLocation = !location || rLocation.includes(location);

    if (matchSubject && matchLocation) {
      const date = r.postedAt ? new Date(r.postedAt.seconds * 1000).toLocaleDateString() : "N/A";
      html += `
        <div class="result-card">
          <div class="result-header">
            <h3>📋 Tuition Needed</h3>
            <span class="date-badge">📅 ${date}</span>
          </div>
          <p>📚 <strong>Subject:</strong> ${r.subject || "N/A"}</p>
          <p>📍 <strong>Location:</strong> ${r.location || "N/A"}</p>
          <p>🏫 <strong>Class:</strong> ${r.class || "N/A"}</p>
          <p>💰 <strong>Budget:</strong> ${r.salary || "N/A"}</p>
          ${r.details ? `<p>📝 <strong>Details:</strong> ${r.details}</p>` : ""}
        </div>
      `;
    }
  });

  document.getElementById("requirement-results").innerHTML = html || "<p>No requirements found.</p>";
};

// On page load — load existing profile + requirements
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // Load existing profile if any
  const profileDoc = await getDoc(doc(db, "tutors", user.uid));
  if (profileDoc.exists()) {
    const p = profileDoc.data();
    document.getElementById("tutor-name").value = p.name || "";
    document.getElementById("tutor-subject").value = p.subject || "";
    document.getElementById("tutor-location").value = p.location || "";
    document.getElementById("tutor-experience").value = p.experience || "";
    document.getElementById("tutor-salary").value = p.salary || "";
    document.getElementById("tutor-education").value = p.education || "";
    document.getElementById("tutor-bio").value = p.bio || "";
  }

  // Load requirements
  searchRequirements();
});