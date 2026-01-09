let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function(){
    let items = document.querySelectorAll('.desitem')
    document.querySelector('.slidey').appendChild(items[0])
})

prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.desitem')
    document.querySelector('.slidey').prepend(items[items.length - 1]) // here the length of items = 6
})










document.addEventListener("DOMContentLoaded", function () {
    // Select all toggle buttons
    const buttons = document.querySelectorAll(".warer");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            // Find the closest extra content inside the same parent container
            const extraContent = this.parentElement.querySelector(".extra-content");

            // Toggle visibility
            if (extraContent.style.display === "none" || extraContent.style.display === "") {
                extraContent.style.display = "block";
                this.textContent = "See Less"; // Change button text
            } else {
                extraContent.style.display = "none";
                this.textContent = "See More"; // Change button text back
            }
        });
    });
});
          









document.addEventListener("DOMContentLoaded", function () {
    // Function to handle navigation clicks
    function handleNavigation(event, sectionId) {
        event.preventDefault(); // Prevent default link behavior
        if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
            // If already on the home page, scroll to the section
            scrollToSection(sectionId);
        } else {
            // Redirect to home with the section as a hash
            window.location.href = `index.html#${sectionId}`;
        }
    }

    // Function to smoothly scroll to the section
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            setTimeout(() => {
                section.scrollIntoView({ behavior: "smooth" });
            }, 500); // Adding a small delay for better UX
        }
    }

    // Add event listeners to navigation links
    document.querySelector('a[href="#about"]').addEventListener("click", (e) => handleNavigation(e, "about"));
    document.querySelector('a[href="#choose"]').addEventListener("click", (e) => handleNavigation(e, "choose"));

    // Check if the home page has a section hash in the URL
    const sectionIdFromURL = window.location.hash.replace("#", "");
    if (sectionIdFromURL) {
        scrollToSection(sectionIdFromURL);
    }
});







