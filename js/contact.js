document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");

    form.addEventListener("submit", function(event) {
        const inputs = form.querySelectorAll("input, textarea, select");
        let valid = true;

        inputs.forEach(input => {
            const error = input.nextElementSibling;
            if (!input.value.trim()) {
                valid = false;
                error.textContent = `${input.name} est requis.`;
                input.style.border = "1px solid red";
            } else {
                error.textContent = "";
                input.style.border = "1px solid green";
            }
        });

        if (!valid) event.preventDefault();
    });
});
document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector("form");

    form.addEventListener("submit", function(event) {
        const inputs = form.querySelectorAll("input, textarea, select");
        let valid = true;

        inputs.forEach(input => {
            const error = input.nextElementSibling;
            if (!input.value.trim()) {
                valid = false;
                error.textContent = `${input.name} est requis.`;
                input.style.border = "1px solid red";
            } else {
                error.textContent = "";
                input.style.border = "1px solid green";
            }
        });

        if (!valid) event.preventDefault();
    });
});


