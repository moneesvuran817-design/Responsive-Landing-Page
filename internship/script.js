// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // 1. Search Bar Functionality
    const searchInput = document.querySelector("input");
    const boxes = document.querySelectorAll(".box");

    searchInput.addEventListener("keyup", () => {
        let searchValue = searchInput.value.toLowerCase();

        boxes.forEach((box) => {
            let foodName = box.querySelector("h1").textContent.toLowerCase();

            if (foodName.includes(searchValue)) {
                box.style.display = "inline-block";
            } else {
                box.style.display = "none";
            }
        });
    });

    // 2. Smooth Scroll Navigation
    const navItems = document.querySelectorAll("nav li");

    navItems.forEach((item) => {
        item.addEventListener("click", () => {

            const text = item.textContent.trim().toLowerCase();

            if (text === "home") {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }

            if (text === "menu") {
                document.querySelector(".all").scrollIntoView({
                    behavior: "smooth"
                });
            }

            if (text === "about") {
                document.querySelector(".about").scrollIntoView({
                    behavior: "smooth"
                });
            }

            if (text === "contact") {
                document.querySelector(".a").scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // 3. Welcome Message
    setTimeout(() => {
        alert("🍔 Welcome to NRG Restaurant!");
    }, 1000);

    // 4. Food Card Click Effect
    boxes.forEach((box) => {
        box.addEventListener("click", () => {
            let foodName = box.querySelector("h1").textContent;
            alert(`You selected ${foodName}`);
        });
    });

    // 5. Navbar Background Change on Scroll
    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = "darkred";
        } else {
            navbar.style.backgroundColor = "black";
        }
    });

    // 6. Live Clock in Title
    setInterval(() => {
        const now = new Date();
        document.title =
            "NRG Restaurant | " +
            now.toLocaleTimeString();
    }, 1000);

});