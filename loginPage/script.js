async function validarLogin(event) {
    event.preventDefault(); // impede limpar campos

    const email = document.getElementById("email").value;
    const senha = document.getElementById("password").value;

    const resposta = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    if (dados.ok) {
        window.location.href = "/rg-project-main/homePage/index.html";
    } else {
        alert("Email ou senha incorretos");
    }
}
