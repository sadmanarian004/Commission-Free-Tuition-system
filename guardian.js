import { db, auth } from "./firebase-config.js";
import {
  collection, getDocs, addDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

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

// SEARCH TUTORS
window.searchTutors = async function() {
  const subject = document.getElementById("search-subject").value.toLowerCase();
  const location = document.getElementById("search-location").value.toLowerCase();

  const snapshot = await getDocs(collection(db, "tutors"));
  let html = "";

  snapshot.forEach(doc => {
    const t = doc.data();
    const tSubject = (t.subject || "").toLowerCase();
    const tLocation = (t.location || "").toLowerCase();

    const matchSubject = !subject || tSubject.includes(subject);
    const matchLocation = !location || tLocation.includes(location);

    if (matchSubject && matchLocation) {
      html += `
        <div class="result-card">
          <div class="result-header">
            <h3>👤 ${t.name || "Unknown"}</h3>
            <span class="badge ${t.verified ? 'verified' : 'unverified'}">
              ${t.verified ? "✅ Verified" : "Not Verified"}
            </span>
          </div>
          <p>📚 <strong>Subjects:</strong> ${t.subject || "N/A"}</p>
          <p>📍 <strong>Location:</strong> ${t.location || "N/A"}</p>
          <p>🎓 <strong>Education:</strong> ${t.education || "N/A"}</p>
          <p>⏳ <strong>Experience:</strong> ${t.experience || "N/A"}</p>
          <p>💰 <strong>Salary:</strong> ${t.salary || "N/A"}</p>
          <p>📞 <strong>Contact:</strong> ${t.number || "Not provided"}</p>
        </div>
      `;
    }
  });

  document.getElementById("tutor-results").innerHTML = html || "<p>No tutors found.</p>";
};

// POST REQUIREMENT
window.postRequirement = async function() {
  const subject = document.getElementById("req-subject").value.trim();
  const location = document.getElementById("req-location").value.trim();
  const classLevel = document.getElementById("req-class").value.trim();
  const salary = document.getElementById("req-salary").value.trim();
  const details = document.getElementById("req-details").value.trim();

  if (!subject || !location || !classLevel) {
    alert("Please fill subject, location and class level.");
    return;
  }

  const btn = document.querySelector("#tab-post button");
  btn.disabled = true;
  btn.innerText = "Posting...";

  try {
    await addDoc(collection(db, "requirements"), {
      subject, location, class: classLevel, salary, details,
      postedAt: serverTimestamp(),
      postedBy: auth.currentUser ? auth.currentUser.uid : "anonymous"
    });

    alert("Requirement posted successfully!");
    ["req-subject","req-location","req-class","req-salary","req-details"]
      .forEach(id => document.getElementById(id).value = "");
  } catch (error) {
    alert("Failed to post: " + error.message);
  }

  btn.disabled = false;
  btn.innerText = "Post Requirement";
};

// Load tutors on page load
window.addEventListener("load", () => searchTutors());