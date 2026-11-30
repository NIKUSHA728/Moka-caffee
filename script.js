
// ===== მობილური მენიუ =====

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("open");
    });
});


// ===== მენიუს ფილტრი =====

const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product");

filters.forEach(function (button) {
    button.addEventListener("click", function () {

        filters.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        products.forEach(function (product) {
            if (
                category === "all" ||
                product.dataset.category === category
            ) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });
});


// ===== კალათა =====

let cartCount = 0;

const cartNumber = document.getElementById("cartCount");
const toast = document.getElementById("toast");

document.querySelectorAll(".add-button").forEach(function (button) {

    button.addEventListener("click", function () {

        cartCount++;

        cartNumber.textContent = cartCount;

        showToast(button.dataset.name + " დაემატა კალათაში!");
    });

});


// ===== შეტყობინება =====

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}


// ===== დაჯავშნის ფორმა =====

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const bookingDate = document.getElementById("bookingDate");

// წარსული თარიღის არჩევის შეზღუდვა
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value;

    formMessage.textContent =
        "მადლობა, " + name + "! თქვენი მოთხოვნა მიღებულია.";

    bookingForm.reset();

    bookingDate.min = localToday;
});
