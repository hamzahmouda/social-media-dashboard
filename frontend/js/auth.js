async function register() {
    try {
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const res = await fetch("http://127.0.0.1:8000/auth/register", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email, password})
        });

        const data = await res.json();
        alert(JSON.stringify(data));
    } catch (err) {
        console.error(err);
        alert(data.message || data.error);;
    }
}


async function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password})
    });

    const data = await res.json();

    if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("email", email);

        // ✅ REDIRECT
        window.location.href = "dashboard.html";
    } else {
        alert(data.error);
    }
}

function showUser() {
    const token = localStorage.getItem("token");

    if (token) {
        document.getElementById("userInfo").innerText = "✅ User logged in";
    }
}

window.onload = showUser;