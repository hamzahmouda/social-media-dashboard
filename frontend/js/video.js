let CURRENT_DATA = [];
let chartInstance = null;
let pieInstance = null;


// ✅ FORMAT DURATION
function formatDuration(sec) {
    if (!sec) return "N/A";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + "m " + s + "s";
}


// ✅ UPDATE TITLES (DYNAMIC)
function updateChartTitles(listName) {

    const title1 = document.getElementById("viewsTitle");
    const title2 = document.getElementById("distributionTitle");

    if (title1)
        title1.innerText = "📊 Views for: " + listName;

    if (title2)
        title2.innerText = "📈 Distribution for: " + listName;
}


// ✅ ADD VIDEO
async function addVideo() {

    const url = document.getElementById("url").value;
    const token = localStorage.getItem("token");

    const list_id = CURRENT_LIST_ID;

    if (!list_id) {
        alert("Select a list first");
        return;
    }

    const res = await fetch(
        `http://127.0.0.1:8000/video/add?url=${url}&list_id=${list_id}`, // ✅ FIX &amp;
        {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    const data = await res.json();

    if (data.message) {
        alert("✅ Video added");
        loadVideos();
    }
}


// ✅ LOAD VIDEOS + STATS + CHARTS
async function loadVideos() {

    const token = localStorage.getItem("token");

    if (!CURRENT_LIST_ID) {
        console.log("No list selected");
        return;
    }

    const res = await fetch(
        `http://127.0.0.1:8000/video/my?list_id=${CURRENT_LIST_ID}`,
        {
            headers: {
                "Authorization": "Bearer " + token
            }
        }
    );

    const data = await res.json();
    CURRENT_DATA = data;

    // ✅ TABLE
    const tbody = document.querySelector("#videoTable tbody");
    if (tbody) {
        tbody.innerHTML = "";

        data.forEach(v => {
            const row = document.createElement("tr");

            row.innerHTML = `<td>${v.title}</td>
                            <td>${v.views || 0}</td>
                            <td>${formatDuration(v.duration)}</td>
                            <td>${v.upload_date || "N/A"}</td>
                            <td>${v.platform}</td>
                            <td>
                                <a href="${v.url}" target="_blank">🔗</a>
                                <button onclick="deleteVideo(${v.id})">❌</button>
                              </td>`;

            tbody.appendChild(row);
        });
    }

    // ✅ UPDATE TITLES USING MAP
    const listName = window.LIST_MAP?.[CURRENT_LIST_ID] || "Unknown";
    updateChartTitles(listName);

    // ✅ STATS + CHARTS
    calculateStats(data);
    drawChart(data);
    drawDistribution(data);
}


// ✅ STATS
function calculateStats(data) {

    const totalVideos = data.length;

    const totalViews = data.reduce((sum, v) => sum + (v.views || 0), 0);

    const avgViews = totalVideos ? Math.round(totalViews / totalVideos) : 0;

    const totalDuration = data.reduce((sum, v) => sum + (v.duration || 0), 0);

    const avgDuration = totalVideos
        ? Math.round(totalDuration / totalVideos)
        : 0;

    const tv = document.getElementById("totalVideos");
    const vv = document.getElementById("totalViews");
    const av = document.getElementById("avgViews");
    const ad = document.getElementById("avgDuration");

    if (tv) tv.innerText = totalVideos;
    if (vv) vv.innerText = totalViews;
    if (av) av.innerText = avgViews;
    if (ad) ad.innerText = formatDuration(avgDuration);
}


// ✅ BAR CHART
function drawChart(data) {

    const ctx = document.getElementById("viewsChart");

    if (!ctx) return;

    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: data.map(v => v.title.substring(0, 10)),
            datasets: [{
                label: "Views",
                data: data.map(v => v.views || 0),
                backgroundColor: "#6366f1"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            animation: {
                duration: 1000,
                easing: "easeOutQuart"
            }
        }
    });
}


// ✅ PIE CHART
function drawDistribution(data) {

    const ctx = document.getElementById("distributionChart");

    if (!ctx) return;

    if (pieInstance) pieInstance.destroy();

    let counts = [0, 0, 0];

    data.forEach(v => {
        const views = v.views || 0;

        if (views < 10000) counts[0]++;
        else if (views < 50000) counts[1]++;
        else counts[2]++;
    });

    pieInstance = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["<10k", "10k-50k", "50k+"],
            datasets: [{
                data: counts,
                backgroundColor: ["#34d399", "#fbbf24", "#ef4444"]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 1000
            }
        }
    });
}

async function deleteVideo(id) {

    const token = localStorage.getItem("token");

    if (!confirm("Delete this video?")) return;

    await fetch(`http://127.0.0.1:8000/video/delete/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    loadVideos();
}
