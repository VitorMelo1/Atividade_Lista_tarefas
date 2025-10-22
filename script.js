document.addEventListener('DOMContentLoaded', () => {
    const inputNovaTarefa = document.getElementById('nova-tarefa');
    const errorMenssage = document.getElementById('erro-input');
    const btnAdicionar = document.getElementById('btn-adicionar');
    const listaTarefas = document.getElementById('tarefas');

    inputNovaTarefa.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            adicionarTarefa();
        }
    })
    btnAdicionar.addEventListener('click', adicionarTarefa)

    function adicionarTarefa() {
        const textoInput = inputNovaTarefa.value.trim();
        if (textoInput === '') {
            errorSpan();
            return;
        }
        addicionarTarefaNaLista(textoInput);
    }
    function errorSpan() {
        errorMenssage.textContent = 'O campo não pode estar vazio!';
    }
    function addicionarTarefaNaLista(text) {
        const li = document.createElement('li');
        li.className = 'tarefa';
        li.innerHTML = `
    <span class="tarefa-texto">${text}</span>
    <section>
      <button class="btn-concluir">Concluir</button>
      <button class="btn-excluir">Excluir</button>
    </section>
  `;
        listaTarefas.insertAdjacentElement('beforeend', li);
        inputNovaTarefa.value = '';
        errorMenssage.textContent = '';
        listaTarefas.addEventListener('click', (event) => {
            const botao = event.target;
            if (botao.classList.contains('btn-concluir')) {
                const tarefa = botao.closest('.tarefa');
                const texto = tarefa.querySelector('.tarefa-texto');
                texto.classList.toggle('concluida');
            }
            if (botao.classList.contains('btn-excluir')) {
                const tarefa = botao.closest('.tarefa');
                tarefa.remove();
            }
        })
    }
});
