let CURRENT_LIST_ID = null;


// ✅ UPDATE TITLES (charts)
function updateChartTitles(listName) {

    const title1 = document.getElementById("viewsTitle");
    const title2 = document.getElementById("distributionTitle");

    if (title1)
        title1.innerText = "📊 Views for: " + listName;

    if (title2)
        title2.innerText = "📈 Distribution for: " + listName;
}


// ✅ LOAD LISTS
async function loadLists() {

    const token = localStorage.getItem("token");

    const res = await fetch("http://127.0.0.1:8000/list/", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    const container = document.getElementById("listContainer");
    const select = document.getElementById("addListSelect");

    container.innerHTML = "";
    if (select) select.innerHTML = "";

    // ✅ map id → name
    const listMap = {};

    data.forEach(list => {

        if (!list.name) return;

        listMap[list.id] = list.name;

        // ✅ ROW CONTAINER
        const wrapper = document.createElement("div");
        wrapper.style.display = "flex";
        wrapper.style.justifyContent = "space-between";
        wrapper.style.alignItems = "center";

        // ✅ BUTTON (SELECT)
        const btn = document.createElement("button");
        btn.innerText = list.name;
        btn.style.flex = "1";

        btn.onclick = function () {

            CURRENT_LIST_ID = list.id;

            if (select) select.value = list.id;

            document.querySelectorAll("#listContainer button")
                .forEach(b => b.classList.remove("active"));

            btn.classList.add("active");

            updateChartTitles(list.name);

            showSection("videos");
            loadVideos();
        };

        // ✅ DELETE BUTTON
        const del = document.createElement("span");
        del.innerText = "❌";
        del.style.cursor = "pointer";
        del.style.marginLeft = "10px";
        del.style.color = "red";

        del.onclick = function (e) {
            e.stopPropagation(); // ✅ prevent selecting
            deleteList(list.id);
        };

        wrapper.appendChild(btn);
        wrapper.appendChild(del);

        container.appendChild(wrapper);

        // ✅ DROPDOWN OPTION
        if (select) {
            const option = document.createElement("option");
            option.value = list.id;
            option.innerText = list.name;
            select.appendChild(option);
        }
    });

    // ✅ SAVE GLOBAL MAP
    window.LIST_MAP = listMap;

    // ✅ AUTO SELECT FIRST LIST
    if (data.length > 0) {
        CURRENT_LIST_ID = data[0].id;

        if (select) select.value = data[0].id;

        updateChartTitles(data[0].name);
    }
}


// ✅ SHOW INPUT
function toggleListInput() {
    const box = document.getElementById("createListBox");
    box.classList.toggle("hidden");
}


// ✅ CREATE LIST
async function createList() {

    const input = document.getElementById("listName");
    const name = input.value.trim();

    if (!name) {
        alert("Enter name");
        return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch("http://127.0.0.1:8000/list/create", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ name })
    });

    const data = await res.json();

    if (data.message) {
        input.value = "";
        document.getElementById("createListBox").classList.add("hidden");
        loadLists();
    }
}

async function deleteList(id) {

    const token = localStorage.getItem("token");

    if (!confirm("⚠️ Delete this list and ALL videos?")) return;

    try {

        const res = await fetch(
            `http://127.0.0.1:8000/list/delete/${id}`, // ✅ FIX IMPORTANT
            {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        const data = await res.json();

        // ✅ HANDLE ERROR FROM BACKEND
        if (data.error) {
            alert("❌ " + data.error);
            return;
        }

        // ✅ RESET CURRENT LIST IF DELETED
        if (CURRENT_LIST_ID === id) {
            CURRENT_LIST_ID = null;
        }

        // ✅ REFRESH UI
        loadLists();

    } catch (err) {
        console.log(err);
        alert("❌ Server error while deleting");
    }
}
// ✅ DELETE LIST + VIDEOS
async function deleteList(id) {

    const token = localStorage.getItem("token");

    if (!confirm("⚠️ Delete this list and ALL videos?")) return;

    try {

        const res = await fetch(
            `http://127.0.0.1:8000/list/delete/${id}`, // ✅ FIX IMPORTANT
            {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + token
                }
            }
        );

        const data = await res.json();

        // ✅ HANDLE ERROR FROM BACKEND
        if (data.error) {
            alert("❌ " + data.error);
            return;
        }

        // ✅ RESET CURRENT LIST IF DELETED
        if (CURRENT_LIST_ID === id) {
            CURRENT_LIST_ID = null;
        }

        // ✅ REFRESH UI
        loadLists();

    } catch (err) {
        console.log(err);
        alert("❌ Server error while deleting");
    }
}