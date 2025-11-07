// Scroll to Packages Section when button clicked
document.getElementById("exploreBtn").addEventListener("click", function () {
    document.getElementById("packageSection").scrollIntoView({ behavior: "smooth" });
});

// Booking Alert for Each Package
var buttons = document.getElementsByClassName("bookBtn");

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        alert("Thank you for choosing this package! Our travel agent will contact you soon.");
    });
}

console.log("Website Loaded Successfully ✅");
