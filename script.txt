
// GET HTML ELEMENTS
const navbar = document.getElementById("navbar");
const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelectorAll("nav a");


// MOBILE MENU BUTTON
menuButton.addEventListener("click", function() {

    navbar.classList.toggle("show");

});


// NAVIGATION LINKS
navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        // REMOVE ACTIVE FROM ALL LINKS
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // ADD ACTIVE TO SELECTED LINK
        link.classList.add("active");

        // CLOSE MOBILE MENU
        navbar.classList.remove("show");

    });

});
