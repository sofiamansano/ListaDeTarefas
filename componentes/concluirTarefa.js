import { atualizarTarefas, listaTarefas } from "../script.js";

const BotaoConclui = (valor) => {
    const botaoConclui = document.createElement('button');
    botaoConclui.innerText = "Concluir";
    botaoConclui.classList.add("check-button");

    botaoConclui.addEventListener('click', () => concluirTarefa(botaoConclui, valor));

    return botaoConclui;
}

const concluirTarefa = (botaoConclui, valor) => {
    const tarefaCompleta = botaoConclui.parentElement;
    tarefaCompleta.classList.toggle("concluida");

    // atualizar array
    const tarefa = listaTarefas.find(t => t.id === valor.id);
    tarefa.concluido = tarefaCompleta.classList.contains("concluida");
    
    atualizarTarefas();
}

export default BotaoConclui