const app = document.getElementById("app");
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("file-input");
const fileInputMini = document.getElementById("file-input-mini");
const sidebar = document.getElementById("sidebar");
const fileListContainer = document.getElementById("file-list");
const sidebarHeader = document.getElementById("sidebar-header");
const toggleBtn = document.getElementById("toggle-sidebar");

let files = [];
let activeFile = null;

a = () => {
    console.log("asdfsa");
};

// Drag & Drop Event-Listeners
dropzone.addEventListener("dragover", (e) => e.preventDefault());
dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    handleFiles(Array.from(e.dataTransfer.files));
});

fileInput.addEventListener("change", (e) =>
    handleFiles(Array.from(e.target.files)),
);
fileInputMini.addEventListener("change", (e) =>
    handleFiles(Array.from(e.target.files)),
);

toggleBtn.addEventListener("click", () => {
    app.classList.toggle("collapsed");
    toggleBtn.textContent = app.classList.contains("collapsed") ? "➔" : "✕";
});

function handleFiles(newFiles) {
    const allowed = ["png", "jpg", "jpeg"];
    const warn = ["pdf"];
    let validAdded = false;

    newFiles.forEach((file) => {
        const ext = file.name.split(".").pop().toLowerCase();
        if (allowed.includes(ext)) {
            files.push(file);
            validAdded = true;
        } else if (warn.includes(ext)) {
            showToast(
                `Achtung: .${ext} wird nur eingeschränkt unterstützt.`,
                "warning",
            );
            files.push(file);
            validAdded = true;
        } else {
            showToast(`Fehler: .${ext} blockiert!`, "error");
        }
    });

    if (validAdded && files.length > 0) {
        if (!activeFile) activeFile = files[0];
        morphToSidebar();
        renderFileList();
        renderActiveContent();
    }
}

function morphToSidebar() {
    app.classList.add("has-files");
    document.getElementById("center-view").classList.add("hidden");
    document.getElementById("sidebar-view").classList.remove("hidden");
    sidebarHeader.classList.remove("hidden");
    fileListContainer.classList.remove("hidden");
}

function renderFileList() {
    fileListContainer.innerHTML = "";
    files.forEach((file) => {
        const btn = document.createElement("button");
        btn.className = `file-item ${file === activeFile ? "active" : ""}`;
        btn.innerHTML = `<span>📄</span><span class="text">${file.name}</span>`;
        btn.onclick = () => {
            activeFile = file;
            renderFileList();
            renderActiveContent();
        };
        fileListContainer.appendChild(btn);
    });
}

function renderActiveContent() {
    const main = document.getElementById("main-content");
    main.innerHTML = `
    <div class="viewer">
      <h2>Inhalt von: ${activeFile.name}</h2>
      <p>Größe: ${(activeFile.size / 1024).toFixed(1)} KB</p>
    </div>
  `;
    document.getElementById("active-title-container").innerHTML =
        `<h3>Aktiv: ${activeFile.name}</h3>`;
}

function showToast(msg, type) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = msg;
    document.getElementById("toast-container").appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}
