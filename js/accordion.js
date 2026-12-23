
const accordionButtons = document.querySelectorAll(".accordion-toggle");

accordionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const content = button.nextElementSibling;

        const isExpanded = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", !isExpanded);
        content.hidden = isExpanded;

        if (isExpanded) {
            button.textContent = "Read More";
        } else {
            button.textContent = "Read Less";
        }
    });
});
