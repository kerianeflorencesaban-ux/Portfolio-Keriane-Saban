document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        menu.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
        if (!toggle.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove("show");
        }
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const successAlert = document.getElementById("successAlert");
    const errorAlert = document.getElementById("errorAlert");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        // Réinitialise les alertes
        successAlert.classList.add("d-none");
        errorAlert.classList.add("d-none");

        // Validation HTML5
        if (form.checkValidity()) {
            const formData = new FormData(form);

            fetch(form.action, {
                method: form.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    successAlert.classList.remove("d-none");
                    successAlert.classList.add("show");
                    form.reset();
                    form.classList.remove('was-validated');
                } else {
                    throw new Error("Formspree a renvoyé une erreur.");
                }
            }).catch(error => {
                errorAlert.classList.remove("d-none");
                errorAlert.classList.add("show");
            });
        } else {
            form.classList.add("was-validated");
        }
    });
});
