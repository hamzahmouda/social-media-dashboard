function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    window.location.href = "index.html";
}

function showSection(section, el) {

    document.querySelectorAll(".sidebar button")
        .forEach(b => b.classList.remove("active"));

    if (el) el.classList.add("active");

    document.getElementById("addSection").classList.add("hidden");
    document.getElementById("videoSection").classList.add("hidden");
    document.getElementById("statsSection")?.classList.add("hidden");

    if (section === "add")
        document.getElementById("addSection").classList.remove("hidden");

    if (section === "videos") {
        document.getElementById("videoSection").classList.remove("hidden");
        loadVideos();
    }

    if (section === "stats") {
        document.getElementById("statsSection")?.classList.remove("hidden");
        loadVideos();
    }
}

// ✅ INIT
window.onload = function () {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    const email = localStorage.getItem("email");
    document.getElementById("userEmail").innerText = email;

    loadLists();
};