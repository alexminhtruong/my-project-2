<script>
    const menuButton = document.querySelector("#menuButton");
    const mainMenu = document.querySelector("#mainNav");
    const icon = menuButton.querySelector(".material-symbols-outlined");
    menuButton.addEventListener("click", toggleMenu);

    function toggleMenu() {
    mainMenu.classList.toggle("open");
    if (mainMenu.classList.contains("open")) {
        icon.textContent = "x";
    } else {
        icon.textContent = "menu";
    }
    }
</script>   
