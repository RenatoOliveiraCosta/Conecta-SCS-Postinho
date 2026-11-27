/* ---------------- CPF ---------------- */

const cpfInput = document.getElementById('cpf');

cpfInput.addEventListener('input', function (e) {

    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 11) {
        value = value.slice(0, 11);
    }

    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    e.target.value = value;
});


/* ---------------- TELEFONE INTERNACIONAL ---------------- */

document.addEventListener("DOMContentLoaded", function () {

    const input = document.querySelector("#telefone");

    window.intlTelInput(input, {

        initialCountry: "br",

        preferredCountries: ["br", "us", "pt"],

        separateDialCode: true,

        nationalMode: false,

        autoPlaceholder: "aggressive",

        utilsScript:
        "https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.0/build/js/utils.js"

    });

});


function VoltarPaginaEntrar(){
    window.location.href="index.html";
}