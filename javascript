function verDia() {
    // Lê o número escrito na caixa de texto e converte para inteiro
    let numero = parseInt(document.getElementById("numeroDia").value);
    let diaSemana;

    // Estrutura switch: melhor que vários if/else quando comparamos a mesma variável
    switch (numero) {
        case 1:
            diaSemana = "Segunda-feira";
            break;
        case 2:
            diaSemana = "Terça-feira";
            break;
        case 3:
            diaSemana = "Quarta-feira";
            break;
        case 4:
            diaSemana = "Quinta-feira";
            break;
        case 5:
            diaSemana = "Sexta-feira";
            break;
        case 6:
            diaSemana = "Sábado";
            break;
        case 7:
            diaSemana = "Domingo";
            break;
        default:
            diaSemana = "Número inválido! Escolhe entre 1 e 7.";
    }

    // Operador ternário (condicao ? A : B) para dar um extra na mensagem
    let tipoDia = (numero >= 1 && numero <= 5) ? "Dia útil" : (numero === 6 || numero === 7) ? "Fim de semana" : "";

    // Mostra o resultado no ecrã
    document.getElementById("resultado").innerText = tipoDia ? `${diaSemana} (${tipoDia})` : diaSemana;
}
