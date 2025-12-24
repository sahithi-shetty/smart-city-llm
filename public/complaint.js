// Check if citizen is logged in
const citizenName = localStorage.getItem("citizenName");
if (!citizenName) {
    alert("You must be logged in to submit a complaint!");
    window.location.href = "citizen-login.html";
}

const welcomeEl = document.getElementById("welcomeText");
welcomeEl.textContent = `Welcome, ${citizenName} 👋`;

// Get current location
const locationInput = document.getElementById("location");
if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition((pos) => {
        locationInput.value = `Lat: ${pos.coords.latitude.toFixed(5)}, Lng: ${pos.coords.longitude.toFixed(5)}`;
    }, () => {
        locationInput.value = "Unable to fetch location";
    });
} else {
    locationInput.value = "Geolocation not supported";
}

// Submit complaint
document.getElementById("submitBtn").addEventListener("click", async () => {
    const message = document.getElementById("msg").value.trim();
    const fileInput = document.getElementById("fileUpload");
    const resultDiv = document.getElementById("result");
    const loader = document.getElementById("loader");

    if (!message) {
        alert("Please describe your issue.");
        return;
    }

    loader.classList.remove("hidden");
    resultDiv.style.display = "none";

    // Save complaint to localStorage
    let complaints = JSON.parse(localStorage.getItem("citizenComplaints")) || [];

    const complaint = {
        id: "SC-" + Math.floor(Math.random() * 100000),
        citizenName: citizenName,
        message: message,
        location: locationInput.value,
        file: fileInput.files.length > 0 ? fileInput.files[0].name : null,
        department: "Municipal Maintenance",
        reply: "Your complaint has been recorded and will be addressed shortly.",
        date: new Date().toLocaleString()
    };

    complaints.push(complaint);
    localStorage.setItem("citizenComplaints", JSON.stringify(complaints));

    // Display result
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        <h3><i class="fa-solid fa-circle-check"></i> Complaint Submitted</h3>
        <p><b>Ticket ID:</b> ${complaint.id}</p>
        <p><b>Citizen:</b> ${complaint.citizenName}</p>
        <p><b>Department:</b> ${complaint.department}</p>
        <p><b>Reply:</b> ${complaint.reply}</p>
        <p><b>Location:</b> ${complaint.location}</p>
        ${complaint.file ? `<p><b>File:</b> ${complaint.file}</p>` : ''}
        <p><b>Date:</b> ${complaint.date}</p>
    `;

    // Clear inputs
    document.getElementById("msg").value = "";
    fileInput.value = "";

    loader.classList.add("hidden");
});
