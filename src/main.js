let elements = [
    document.getElementById("profile-input"),
    document.getElementById("signin-button")
];

document.addEventListener("click", (e) => {
    if (e.target === elements[1]) {
        let file = elements[0].files[0];
        window.location.href = "./home.html"; // soon, parsing logic will be implemented here
    };
})