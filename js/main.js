var addContact = document.getElementById("addContact");
var lightContainer = document.querySelector(".light-container");
var closeBtn = document.querySelector(".close-btn");
var userName = document.getElementById("contactName");
var userImage = document.getElementById("avatarPath");
var userNumber = document.getElementById("contactPhone");
var userEmail = document.getElementById("contactEmail");
var userAddress = document.getElementById("contactAddress");
var userGroup = document.getElementById("contactGroup");
var userNotes = document.getElementById("contactNotes");
var userFavorite = document.getElementById("contactFavorite");
var userEmergency = document.getElementById("contactEmergency");

var userList = [];
var currentIndex = null;
if (localStorage.getItem("userList")) {
  userList = JSON.parse(localStorage.getItem("userList"));
  displayList();
}
addContact.addEventListener("click", function () {
  lightContainer.classList.remove("d-none");
});
closeBtn.addEventListener("click", closeForm);
function closeForm() {
  lightContainer.classList.add("d-none");
  clearInput();
}
function clearInput() {
  userName.value = "";
  userImage.value = "";
  userNumber.value = "";
  userEmail.value = "";
  userAddress.value = "";
  userGroup.value = "";
  userNotes.value = "";
  userFavorite.checked = false;
  userEmergency.checked = false;
}
function displayList() {
  var cartona = ``;
  if (userList.length === 0) {
    document.getElementById("rowDate").innerHTML = `
      <div class="empty-box w-75 h-100 text-center rounded-3">
        <i class="fa-regular fa-address-book empty-icon"></i>
        <h3 class="text-center">No contacts found</h3>
        <p>Click "Add Contact" to get started</p>
      </div>
    `;
    return;
  }

  for (var i = 0; i < userList.length; i++) {
    cartona += `
    <div class="contact-card">
      <div class="top-section">
        <div class="avatar">
          <span>SH</span>
          ${
            userList[i].favorite
              ? '<div class="fav-badge"><i class="fa-solid fa-star"></i></div>'
              : ""
          }
          ${
            userList[i].emergency
              ? '<div class="emg-badge"><i class="fa-solid fa-heart-pulse"></i></div>'
              : ""
          }
        </div>
        <div class="info">
          <h3>${userList[i].name}</h3>
          <div class="row-item">
            <i class="fa-solid fa-phone phone-icon"></i>
            <span>${userList[i].number}</span>
          </div>
          <div class="row-item">
            <i class="fa-solid fa-envelope mail-icon"></i>
            <span>${userList[i].email}</span>
          </div>
          <div class="row-item">
            <i class="fa-solid fa-location-dot location-icon"></i>
            <span>${userList[i].address}</span>
          </div>
          <div class="tags">
            <span class="tag">${userList[i].group}</span>
            <span class="tag emergency">${
              userList[i].emergency ? "Emergency" : ""
            }</span>
          </div>
        </div>
      </div>
      <div class="bottom-actions">
        <i class="fa-solid fa-pen action" onclick="setUpdateUser(${i})"></i>
        <i class="fa-solid fa-trash action" onclick="deleteUser(${i})"></i>
      </div>
    </div>`;
  }
  document.getElementById("rowDate").innerHTML = cartona;
}
function deleteUser(index) {
  userList.splice(index, 1);
  localStorage.setItem("userList", JSON.stringify(userList));
  displayList();
}

function SearchByName() {
  var searchInput = document.getElementById("SearchInput").value.toLowerCase();
  var filtered = userList.filter(
    (user) =>
      user.name.toLowerCase().includes(searchInput) ||
      user.number.includes(searchInput) ||
      user.email.toLowerCase().includes(searchInput)
  );

  var cartona = ``;
  for (var i = 0; i < filtered.length; i++) {
    cartona += `
    <div class="contact-card">
      <div class="top-section">
        <div class="avatar">
          <span>SH</span>
          ${
            filtered[i].favorite
              ? '<div class="fav-badge"><i class="fa-solid fa-star"></i></div>'
              : ""
          }
          ${
            filtered[i].emergency
              ? '<div class="emg-badge"><i class="fa-solid fa-heart-pulse"></i></div>'
              : ""
          }
        </div>
        <div class="info">
          <h3>${filtered[i].name}</h3>
          <div class="row-item">
            <i class="fa-solid fa-phone phone-icon"></i>
            <span>${filtered[i].number}</span>
          </div>
          <div class="row-item">
            <i class="fa-solid fa-envelope mail-icon"></i>
            <span>${filtered[i].email}</span>
          </div>
          <div class="row-item">
            <i class="fa-solid fa-location-dot location-icon"></i>
            <span>${filtered[i].address}</span>
          </div>
          <div class="tags">
            <span class="tag">${filtered[i].group}</span>
            <span class="tag emergency">${
              filtered[i].emergency ? "Emergency" : ""
            }</span>
          </div>
        </div>
      </div>
      <div class="bottom-actions">
        <i class="fa-solid fa-pen action" onclick="setUpdateUser(${i})"></i>
        <i class="fa-solid fa-trash action" onclick="deleteUser(${i})"></i>
      </div>
    </div>`;
  }
  document.getElementById("rowDate").innerHTML = cartona;
}
function setUpdateUser(index) {
  currentIndex = index;
  var user = userList[index];
  userName.value = user.name;
  userNumber.value = user.number;
  userEmail.value = user.email;
  userAddress.value = user.address;
  userGroup.value = user.group;
  userNotes.value = user.notes || "";
  userFavorite.checked = user.favorite || false;
  userEmergency.checked = user.emergency || false;

  document.getElementById("addbtn").classList.add("d-none");
  document.getElementById("Updatebtn").classList.remove("d-none");
  lightContainer.classList.remove("d-none");
}
function updateProduct(action) {
  var product = {
    name: userName.value,
    number: userNumber.value,
    email: userEmail.value,
    address: userAddress.value,
    group: userGroup.value,
    notes: userNotes.value,
    favorite: userFavorite.checked,
    emergency: userEmergency.checked,
    image: userImage.value || "images/p-1.jpg",
  };

  if (action === "add") {
    userList.push(product);
  } else {
    userList.splice(currentIndex, 1, product);
  }

  localStorage.setItem("userList", JSON.stringify(userList));
  displayList();
  clearInput();
  document.getElementById("addbtn").classList.remove("d-none");
  document.getElementById("Updatebtn").classList.add("d-none");
  closeForm();
}
function validateName() {
  var regex = /^[A-Z][a-z0-9]{3,40}$/;
  var nameMsg = document.getElementById("contactNameError");
  if (regex.test(userName.value)) {
    userName.classList.add("is-valid");
    userName.classList.remove("is-invalid");
    nameMsg.classList.add("d-none");
    return true;
  } else {
    userName.classList.add("is-invalid");
    userName.classList.remove("is-valid");
    nameMsg.classList.remove("d-none");
    return false;
  }
}
