
//class contato

class contato {
    constructor(nome, email, telefone, mensagem, motivo) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.mensagem = mensagem;
        this.motivo = motivo;
    }
}

function Enviar() {
    const form = document.getElementById("formContato");
    const nomeInput = document.getElementById("nomeid");

    if (nomeInput.value !== "") {
        // Criando o objeto da classe contato com os dados do formulário
        let data = new contato(
            form.elements.namedItem("nome").value,
            form.elements.namedItem("email").value, 
            form.elements.namedItem("tel").value, 
            form.elements.namedItem("mensagem").value,
            form.elements.namedItem("motivo").value
        );

        console.log("Dados capturados:", data);
        
        alert('Obrigado sr(a) ' + nomeInput.value + ' os seus dados foram encaminhados com sucesso');
        
        form.reset(); // Limpa o formulário após o envio
    }
}
