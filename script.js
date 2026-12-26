document.addEventListener("DOMContentLoaded", () => {

    // DATE DISPLAY
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString(
            "en-PH",
            {
                month: "long",
                day: "numeric",
                year: "numeric"
            }
        );
    }

    // SIDEBAR NAVIGATION
    const navItems = document.querySelectorAll(".nav-item");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const page = item.dataset.page;
            showPage(page);
        });
    });

    // MOBILE SIDEBAR
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    // FOLLOW-UP FORM
    const reminderForm = document.getElementById("reminderForm");

    reminderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const patient = document.getElementById("patientName").value;
        const phone = document.getElementById("phoneNumber").value;
        const date = document.getElementById("reminderDate").value;
        const type = document.getElementById("reminderType").value;

        const message = document.getElementById("formMessage");

        message.textContent =
            "Demo reminder saved for " + patient +
            " (" + type + ") on " + date +
            ". No SMS was sent.";

        console.log({
            patientName: patient,
            phoneNumber: phone,
            reminderDate: date,
            reminderType: type
        });

        reminderForm.reset();
    });

    // REFRESH ICONS
    if (window.lucide) {
        lucide.createIcons();
    }

});


// PAGE SWITCHING
function showPage(pageId) {

    const pages = document.querySelectorAll(".page");
    const navItems = document.querySelectorAll(".nav-item");

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update active navigation
    navItems.forEach(item => {
        item.classList.remove("active");

        if (item.dataset.page === pageId) {
            item.classList.add("active");
        }
    });

    // Update page title
    const title = document.getElementById("pageTitle");

    if (title) {
        const activeItem = document.querySelector(
            `.nav-item[data-page="${pageId}"]`
        );

        if (activeItem) {
            title.textContent =
                activeItem.querySelector("span").textContent;
        }
    }

    // Close sidebar on mobile
    document.getElementById("sidebar").classList.remove("open");

    // Refresh icons
    if (window.lucide) {
        lucide.createIcons();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// SEARCH FUNCTION
function searchItems(inputId, containerId) {

    const searchInput = document.getElementById(inputId);
    const container = document.getElementById(containerId);

    const searchValue = searchInput.value.toLowerCase().trim();

    if (container.tagName === "TABLE") {

        const rows = container.querySelectorAll("tbody tr");

        rows.forEach(row => {
            const text = row.textContent.toLowerCase();

            row.style.display =
                text.includes(searchValue) ? "" : "none";
        });

    } else {

        const cards = container.querySelectorAll(".data-card");

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();

            card.style.display =
                text.includes(searchValue) ? "" : "none";
        });

    }

}