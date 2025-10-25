// ========== Variables ==========
var siteInput = document.getElementById("bookmarkName");
var urlInput = document.getElementById("bookmarkURL");
var addBtn = document.getElementById("submitBtn");
var tableBody = document.getElementById("tableContent");
var closeIcon = document.getElementById("closeBtn");
var infoBox = document.querySelector(".box-info");
var allSites = [];
var removeBtns;
var visitBtns;

// ========== Get old data from localStorage ==========
if (localStorage.getItem("sitesList")) {
    allSites = JSON.parse(localStorage.getItem("sitesList"));
    for (var i = 0; i < allSites.length; i++) {
        showSite(i);
    }
}

// ========== Show site in table ==========
function showSite(i) {
    var userLink = allSites[i].url;
    var linkPattern = /^https?:\/\//g;
    var finalLink;

    if (linkPattern.test(userLink)) {
        finalLink = userLink;
    } else {
        finalLink = `https://${userLink}`;
    }

    var row = `
    <tr>
      <td>${i + 1}</td>
      <td>${allSites[i].name}</td>
      <td>
        <button class="btn btn-visit" data-index="${i}">
          <i class="fa-solid fa-eye pe-2"></i>Visit
        </button>
      </td>
      <td>
        <button class="btn btn-remove pe-2" data-index="${i}">
          <i class="fa-solid fa-trash-can"></i>Delete
        </button>
      </td>
    </tr>
  `;

    tableBody.innerHTML += row;

    removeBtns = document.querySelectorAll(".btn-remove");
    visitBtns = document.querySelectorAll(".btn-visit");

    if (removeBtns) {
        for (var j = 0; j < removeBtns.length; j++) {
            removeBtns[j].addEventListener("click", function (e) {
                removeSite(e);
            });
        }
    }

    if (visitBtns) {
        for (var k = 0; k < visitBtns.length; k++) {
            visitBtns[k].addEventListener("click", function (e) {
                openSite(e);
            });
        }
    }
}

// ========== Clear inputs ==========
function clearInputs() {
    siteInput.value = "";
    urlInput.value = "";
}

// ========== Capitalize first letter ==========
function makeCap(str) {
    let letters = str.split("");
    letters[0] = letters[0].toUpperCase();
    return letters.join("");
}

// ========== Add new site ==========
addBtn.addEventListener("click", function () {
    if (
        siteInput.classList.contains("is-valid") &&
        urlInput.classList.contains("is-valid")
    ) {
        var newSite = {
            name: makeCap(siteInput.value),
            url: urlInput.value,
        };

        allSites.push(newSite);
        localStorage.setItem("sitesList", JSON.stringify(allSites));
        showSite(allSites.length - 1);
        clearInputs();
        siteInput.classList.remove("is-valid");
        urlInput.classList.remove("is-valid");
    } else {
        infoBox.classList.remove("d-none");
    }
});

// ========== Remove site ==========
function removeSite(e) {
    tableBody.innerHTML = "";
    var index = e.target.dataset.index;
    allSites.splice(index, 1);

    for (var x = 0; x < allSites.length; x++) {
        showSite(x);
    }

    localStorage.setItem("sitesList", JSON.stringify(allSites));
}

//& ========== Visit site ==========
function openSite(e) {
    var idx = e.target.dataset.index;
    var linkPattern = /^https?:\/\//;

    if (linkPattern.test(allSites[idx].url)) {
        open(allSites[idx].url);
    } else {
        open(`https://${allSites[idx].url}`);
    }
}

//^ ==========Validation ==========
var namePattern = /^\w{3,}(\s+\w+)*$/;
var urlPattern = /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;

siteInput.addEventListener("input", function () {
    checkValid(siteInput, namePattern);
});

urlInput.addEventListener("input", function () {
    checkValid(urlInput, urlPattern);
});

function checkValid(element, pattern) {
    if (pattern.test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
    }
}

// ?========== Close modal ==========
function hideBox() {
    infoBox.classList.add("d-none");
}

closeIcon.addEventListener("click", hideBox);

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hideBox();
});

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("box-info")) hideBox();
});