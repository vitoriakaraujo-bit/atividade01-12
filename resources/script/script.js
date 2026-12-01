async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return RESPONSE;
}

let form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form);
    let sendData = {
        id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha")
    };
    if(sendData.nome === "" || sendData.email === "" || sendData.senha === ""){
        alert("não pode deixar campos em branco");
        return;
    }
    else if(!sendData.email.includes("@")){
        alert("email inválido");
        return;
    }
    else if(sendData.senha.length > 8){
        alert("senha muito extensa, digite uma senha com 8 digitos");
        return;
    }

    if (await create(sendData)) {
        alert("Dados enviados com sucesso");
    }

});