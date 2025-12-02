const nameInput = document.getElementById("name");
const surnameInput = document.getElementById("surname");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const saveBtn = document.getElementById("save");

function autoFillData() {
    let dataToObject = JSON.parse(localStorage.getItem("data"));
    const objectDataElement = document.getElementById("data");
    const objectElementName = document.createElement("p");
    const objectElementSurname = document.createElement("p");
    const objectElementPhone = document.createElement("p");
    const objectElementEmail = document.createElement("p");
    objectElementName.textContent = dataToObject.name;
    objectElementSurname.textContent = dataToObject.surname;
    objectElementPhone.textContent = dataToObject.phone;
    objectElementEmail.textContent = dataToObject.email;
    objectDataElement.innerHTML = "";
    objectDataElement.append(objectElementName, objectElementSurname, objectElementPhone, objectElementEmail);
}

if (localStorage.getItem("data") !== null) {
    autoFillData()
};

saveBtn.addEventListener("click", e => {
    e.preventDefault();
    let name = nameInput.value;
    let surname = surnameInput.value;
    let phone = phoneInput.value;
    let email = emailInput.value;
    if (name.length >= 3 && surname.length >= 3 && phone.length > 10 && phone.includes("+") && email.length > 5 && email.includes("@")) {
        let data = {
            name,
            surname,
            phone,
            email
        };
        let dataToString = JSON.stringify(data);
        localStorage.setItem("data", dataToString);
        autoFillData();
    } else {
        alert("Error. Check entered data!");
    }
});