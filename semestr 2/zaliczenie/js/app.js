document.addEventListener('DOMContentLoaded', function () {
    const modal = document.querySelector('#welcomeModal');
    const closeBtn = document.querySelector('#closeModalBtn');

    setTimeout(function () {
        modal.classList.add('is-active');
    }, 100);

    closeBtn.addEventListener('click', function () {
        modal.classList.remove('is-active');
    });
});

const button = document.querySelector(".load-more");
const section = document.querySelector(".post.is__hidden");

button.addEventListener("click", function() {
    section.classList.remove("is__hidden");
    button.style.display = "none";
});