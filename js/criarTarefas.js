const botaoAdd = document.getElementById('buttonAdd');
const input = document.getElementById('inputTarefas');
const tarefasContainer = document.getElementById('tarefas');
const chaveArmazenamento = 'listaTarefas';

function carregarTarefas() {
    const tarefasSalvas = localStorage.getItem(chaveArmazenamento);

    if (!tarefasSalvas) {
        return [];
    }

    try {
        const tarefas = JSON.parse(tarefasSalvas);
        return Array.isArray(tarefas) ? tarefas : [];
    } catch {
        localStorage.removeItem(chaveArmazenamento);
        return [];
    }
}

let tarefas = carregarTarefas();

function salvarTarefas() {
    localStorage.setItem(chaveArmazenamento, JSON.stringify(tarefas));
}

function criarId() {
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function criarElementoTarefa(tarefa) {
    const item = document.createElement('p');
    item.className = 'item-tarefa';
    item.dataset.id = tarefa.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'tarefa-checkbox';
    checkbox.checked = tarefa.concluida;
    checkbox.setAttribute('aria-label', `Concluir tarefa: ${tarefa.descricao}`);

    const descricao = document.createElement('span');
    descricao.className = 'tarefa-descricao';
    descricao.textContent = `${tarefa.data} | ${tarefa.descricao}`;

    const botaoApagar = document.createElement('button');
    botaoApagar.type = 'button';
    botaoApagar.className = 'tarefa-apagar';
    botaoApagar.textContent = 'X';
    botaoApagar.setAttribute('aria-label', `Apagar tarefa: ${tarefa.descricao}`);

    if (tarefa.concluida) {
        item.classList.add('tarefa-concluida');
    }

    checkbox.addEventListener('change', () => {
        tarefa.concluida = checkbox.checked;
        item.classList.toggle('tarefa-concluida', checkbox.checked);
        salvarTarefas();
    });

    botaoApagar.addEventListener('click', () => {
        tarefas = tarefas.filter((itemSalvo) => itemSalvo.id !== tarefa.id);
        item.remove();
        salvarTarefas();
    });

    item.append(checkbox, descricao, botaoApagar);
    return item;
}

function renderizarTarefas() {
    tarefasContainer.replaceChildren();

    tarefas.forEach((tarefa) => {
        tarefasContainer.appendChild(criarElementoTarefa(tarefa));
    });
}

function adicionarTarefa() {
    const descricao = input.value.trim();

    if (!descricao) {
        input.focus();
        return;
    }

    tarefas.push({
        id: criarId(),
        data: new Date().toISOString().split('T')[0],
        descricao,
        concluida: false
    });

    input.value = '';
    salvarTarefas();
    renderizarTarefas();
    input.focus();
}

botaoAdd.addEventListener('click', adicionarTarefa);

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        adicionarTarefa();
    }
});

renderizarTarefas();