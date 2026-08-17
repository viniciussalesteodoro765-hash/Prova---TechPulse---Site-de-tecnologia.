const formulario = document.getElementById("formInscricao");
const email = document.getElementById("email");

email.addEventListener("input", function() {
    email.value = email.value.toLowerCase();
});

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Cadastro confirmado. Obrigado!");
});