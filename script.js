
        document.addEventListener('DOMContentLoaded', function() {
            const tarefaInput = document.getElementById('tarefaInput');
            const adicionarBtn = document.getElementById('adicionarBtn');
            const listaTarefas = document.getElementById('listaTarefas');
            const totalTarefas = document.getElementById('totalTarefas');
            const tarefasConcluidas = document.getElementById('tarefasConcluidas');

            let tarefas = [];
    
            function atualizarContadores() {
                const total = document.querySelectorAll('.tarefa-item').length;
                const concluidas = document.querySelectorAll('.tarefa-item.concluida').length;
                
                totalTarefas.textContent = total;
                tarefasConcluidas.textContent = concluidas;
                
                const tarefaVazia = document.querySelector('.tarefa-vazia');
                if (tarefaVazia) {
                    tarefaVazia.style.display = total > 0 ? 'none' : 'block';
                }
            }
            
             function criarElementoTarefa(texto) {
                const li = document.createElement('li');
                li.className = 'tarefa-item';
                
                const span = document.createElement('span');
                span.className = 'tarefa-texto';
                span.textContent = texto;
                
                span.addEventListener('click', function() {
                    li.classList.toggle('concluida');
                    atualizarContadores();
                });
                
                const btnRemover = document.createElement('button');
                btnRemover.className = 'btn-remover';
                btnRemover.innerHTML = '<i class="fas fa-times"></i>';
                
                btnRemover.addEventListener('click', function() {
                    listaTarefas.removeChild(li);
                    atualizarContadores();
                });
            
                li.appendChild(span);
                li.appendChild(btnRemover);
                
                return li;
            }
            
            function adicionarTarefa() {
                const texto = tarefaInput.value.trim();
                
                if (texto === '') {
                    alert('Por favor, digite uma tarefa!');
                    tarefaInput.focus();
                    return;
                }
                
                const novaTarefa = criarElementoTarefa(texto);
                
                listaTarefas.insertBefore(novaTarefa, listaTarefas.firstChild);
                
                tarefaInput.value = '';
                tarefaInput.focus();
                
                atualizarContadores();
                
                tarefas.push({
                    texto: texto,
                    concluida: false,
                    elemento: novaTarefa
                });
            }
            
            adicionarBtn.addEventListener('click', adicionarTarefa);
            
            tarefaInput.addEventListener('keypress', function(event) {
                if (event.key === 'Enter') {
                    adicionarTarefa();
                }
            });
            
            function adicionarTarefasExemplo() {
                const tarefasExemplo = [
                    "Estudar programação",
                    "Fazer compras no supermercado",
                    "Preparar apresentação para reunião",
                    "Ler um capítulo do livro"
                ];
                
                tarefasExemplo.forEach(function(tarefa) {
                    const novaTarefa = criarElementoTarefa(tarefa);
                    listaTarefas.insertBefore(novaTarefa, listaTarefas.firstChild);
                });
                
                setTimeout(function() {
                    const primeiraTarefa = document.querySelector('.tarefa-item:first-child .tarefa-texto');
                    if (primeiraTarefa) {
                        primeiraTarefa.click(); 
                    }
                }, 500);
                
                atualizarContadores();
            }
            
            adicionarTarefasExemplo();
        });