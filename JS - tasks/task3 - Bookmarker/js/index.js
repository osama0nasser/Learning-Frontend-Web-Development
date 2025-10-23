siteNameInput = document.getElementById("siteName");
siteURLInput = document.getElementById("siteURL");
tBody = document.getElementById("tbody");

var websitesList = [];

if (localStorage.getItem("websites")) {
    websitesList = JSON.parse(localStorage.getItem("websites"));
    displayWebsites(websitesList);
}

var websiteRegex = {
    siteNameRegex: /^[a-zA-Z0-9]{3,}(?:\s[a-zA-Z0-9]{1,}){0,}?$/,
    siteURLRegex:
        /^(?:(?:https?:\/\/www\.[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]{2,})*)|(?:www\.[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]{2,})?)|(?:[a-zA-Z0-9]+\.[a-zA-Z0-9]{2,}))$/
}

function validateInput(regex, inputField) {
    if (regex.test(inputField.value)) {
        inputField.classList.add("is-valid");
        inputField.classList.remove("is-invalid");
        return 1;
    }
    else {
        inputField.classList.add("is-invalid");
        inputField.classList.remove("is-valid");
        return 0;
    }
}

function addWebsite() {
    if (validateInput(websiteRegex.siteNameRegex, siteNameInput) & validateInput(websiteRegex.siteURLRegex, siteURLInput)) {
        var website = {
            siteName: siteNameInput.value.charAt(0).toUpperCase() + siteNameInput.value.slice(1),
            siteURL: siteURLInput.value
        };

        websitesList.push(website);
        displayWebsites(websitesList);
        localStorage.setItem("websites", JSON.stringify(websitesList));
        resetInputFields();
    }
    else {
        let errorModal = new bootstrap.Modal(document.getElementById("errorModal"));
        errorModal.show();
    }
}

function displayWebsites(list) {
    var websitesStr = "";
    var numOfWebsites = list.length;
    for (var i = 0; i < numOfWebsites; i++) {
        websitesStr += `<tr>
                            <td>${i + 1}</td>
                            <td>${list[i].siteName}</td>
                            <td>
                                <button onclick="visitSite(${i})" type="button" class="btn btn-danger btn-visit">
                                    <i class="fa-solid fa-eye pe-2"></i>
                                    Visit
                                </button>
                            </td>
                            <td>
                                <button onclick="deleteSite(${i})" type="button" class="btn btn-danger btn-delete">
                                    <i class="fa-solid fa-trash-can"></i>
                                    Delete
                                </button>
                            </td>
                        </tr>`
    }
    tBody.innerHTML = websitesStr;
}

function visitSite(index) {
    var url = websitesList[index].siteURL;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }
    window.open(url, "_blank");
}

function deleteSite(index) {
    websitesList.splice(index, 1);
    displayWebsites(websitesList);
    localStorage.setItem("websites", JSON.stringify(websitesList));
}

function resetInputFields() {
    siteNameInput.value = null;
    siteURLInput.value = null;
}
