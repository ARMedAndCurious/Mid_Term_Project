const qouteForm = document.getElementById("quoteForm");
const quoteInput = document.getElementById("quoteInput");
let qoutesArr = JSON.parse(localStorage.getItem("qoutes")) || [];
const qoutesList = document.getElementById("quotesList");


function generateList() {
    qoutesList.innerHTML = "";

    if (qoutesArr.length === 0) {
        qoutesList.innerHTML = `<li class="empty">No quotes yet — add one above!</li>`;
        return;
    }

    qoutesArr.forEach((qoute, index) => {
        const li = document.createElement("li");
        li.classList.add("qoute-item");

       li.innerHTML = `
    <p class="quote-text">${qoute}</p>
    
    <button class="copy-btn" data-index="${index}" title="Copy">
        <i class="fa-solid fa-copy"></i>
    </button>

    <button class="delete-btn" data-index="${index}" title="Delete">
        <i class="fa-solid fa-trash"></i>
    </button>
`;


        qoutesList.appendChild(li);
    });
}

generateList();


qouteForm.addEventListener("submit", function (e) {
    e.preventDefault();   

    const qoute = quoteInput.value.trim();

    if (!qoute) return alert("Please type a Qoute!");

    qoutesArr.push(qoute);
    localStorage.setItem("qoutes", JSON.stringify(qoutesArr)); 
    generateList();
    quoteInput.value = "";
});


qoutesList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {

        const index = e.target.getAttribute("data-index");

        qoutesArr.splice(index, 1);
        localStorage.setItem("qoutes", JSON.stringify(qoutesArr)); 

        generateList();
    }
});


qoutesList.addEventListener("click", function (e) {
  if (e.target.classList.contains("copy-btn")) {
    const li = e.target.parentElement;
    const text = li.querySelector(".quote-text").innerText;

    navigator.clipboard.writeText(text)
      .then(() => alert("Copied!"))
      .catch(() => alert("Copy failed"));
  }
});


const clearAllBtn = document.getElementById("clearAllBtn");

clearAllBtn.addEventListener("click", function () {
    if (!confirm("Delete all saved quotes?")) return;

    qoutesArr = [];
    localStorage.setItem("qoutes", JSON.stringify(qoutesArr)); 

    generateList();
});
