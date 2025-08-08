// Dados salvos localmente
let dadosSalvos = [];

// Carregar dados salvos ao inicializar
window.addEventListener('DOMContentLoaded', function() {
    carregarDadosSalvos();
    inicializarFormulario();
});

// Inicializar funcionalidades do formulário
function inicializarFormulario() {
    const form = document.getElementById('cancelamento-form');
    
    // Aplicar máscaras nos campos
    aplicarMascaras();
    
    // Validação em tempo real
    adicionarValidacaoTempoReal();
    
    // Submissão do formulário
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        processarFormulario();
    });
}

// Aplicar máscaras de entrada
function aplicarMascaras() {
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');
    
    // Máscara CPF
    cpfInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        e.target.value = value;
    });
    
    // Máscara Telefone
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
        e.target.value = value;
    });
}

// Validação em tempo real
function adicionarValidacaoTempoReal() {
    const campos = ['nome', 'cpf', 'email', 'telefone'];
    
    campos.forEach(campo => {
        const input = document.getElementById(campo);
        input.addEventListener('blur', function() {
            validarCampo(campo, input.value);
        });
        
        input.addEventListener('input', function() {
            removerMensagemErro(campo);
        });
    });
}

// Validar campo específico
function validarCampo(campo, valor) {
    const input = document.getElementById(campo);
    let isValid = true;
    let mensagem = '';
    
    // Se o campo está vazio e é opcional, não validar
    if (!valor || valor.trim() === '') {
        if (campo === 'cpf' || campo === 'email' || campo === 'telefone') {
            input.classList.remove('error', 'success');
            removerMensagemErro(campo);
            return true;
        }
    }
    
    switch(campo) {
        case 'nome':
            if (valor.length < 2) {
                isValid = false;
                mensagem = 'Nome deve ter pelo menos 2 caracteres';
            }
            break;
            
        case 'cpf':
            if (valor && !validarCPF(valor)) {
                isValid = false;
                mensagem = 'CPF inválido (opcional)';
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (valor && !emailRegex.test(valor)) {
                isValid = false;
                mensagem = 'E-mail inválido (opcional)';
            }
            break;
            
        case 'telefone':
            const telefoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
            if (valor && !telefoneRegex.test(valor)) {
                isValid = false;
                mensagem = 'Telefone inválido (opcional)';
            }
            break;
    }
    
    if (isValid) {
        input.classList.remove('error');
        if (valor && valor.trim() !== '') {
            input.classList.add('success');
        }
        removerMensagemErro(campo);
    } else {
        input.classList.remove('success');
        input.classList.add('error');
        mostrarMensagemErro(campo, mensagem);
    }
    
    return isValid;
}

// Validar CPF
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    
    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }
    
    let resto = 11 - (soma % 11);
    let digito1 = resto < 2 ? 0 : resto;
    
    if (parseInt(cpf.charAt(9)) !== digito1) {
        return false;
    }
    
    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }
    
    resto = 11 - (soma % 11);
    let digito2 = resto < 2 ? 0 : resto;
    
    return parseInt(cpf.charAt(10)) === digito2;
}

// Mostrar mensagem de erro
function mostrarMensagemErro(campo, mensagem) {
    removerMensagemErro(campo);
    
    const formGroup = document.getElementById(campo).parentElement;
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${mensagem}`;
    formGroup.appendChild(errorDiv);
}

// Remover mensagem de erro
function removerMensagemErro(campo) {
    const formGroup = document.getElementById(campo).parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Processar formulário
function processarFormulario() {
    const form = document.getElementById('cancelamento-form');
    const formData = new FormData(form);
    const dados = {};
    
    // Coletar dados do formulário
    for (let [key, value] of formData.entries()) {
        dados[key] = value;
    }
    
    // Verificar apenas campos básicos obrigatórios
    const camposBasicos = ['nome', 'motivo'];
    let camposBasicosPreenchidos = true;
    
    camposBasicos.forEach(campo => {
        if (!dados[campo] || dados[campo].trim() === '') {
            camposBasicosPreenchidos = false;
        }
    });
    
    // Verificar termos
    if (!dados.termos) {
        alert('Você deve concordar com os termos e condições');
        return;
    }
    
    if (!camposBasicosPreenchidos) {
        alert('Por favor, preencha pelo menos o nome e o motivo do cancelamento');
        return;
    }
    
    // Adicionar timestamp e protocolo
    dados.timestamp = new Date().toISOString();
    dados.protocolo = gerarProtocolo();
    
    // Salvar dados
    salvarDados(dados);
    
    // Simular envio
    enviarFormulario(dados);
}

// Gerar número de protocolo único
function gerarProtocolo() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 9999);
    const sequencial = dadosSalvos.length + 1;
    return `AGI${timestamp.toString().slice(-8)}${random.toString().padStart(4, '0')}${sequencial.toString().padStart(3, '0')}`;
}

// Salvar dados no localStorage
function salvarDados(dados) {
    dadosSalvos.push(dados);
    localStorage.setItem('agibank_cancelamentos', JSON.stringify(dadosSalvos));
}

// Carregar dados salvos
function carregarDadosSalvos() {
    const dados = localStorage.getItem('agibank_cancelamentos');
    if (dados) {
        dadosSalvos = JSON.parse(dados);
    }
}

// Simular envio do formulário
function enviarFormulario(dados) {
    const submitBtn = document.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Mostrar loading
    submitBtn.innerHTML = '<div class="loading"></div> Enviando...';
    submitBtn.disabled = true;
    
    // Simular delay de envio
    setTimeout(() => {
        // Restaurar botão
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Mostrar tela de sucesso
        mostrarTelaAguardo(dados.protocolo);
    }, 2000);
}

// Mostrar tela de aguardo
function mostrarTelaAguardo(protocolo) {
    const cadastroScreen = document.getElementById('cadastro-screen');
    const aguardoScreen = document.getElementById('aguardo-screen');
    const protocoloElement = document.getElementById('numero-protocolo');
    
    // Atualizar protocolo
    protocoloElement.textContent = protocolo;
    
    // Carregar e exibir histórico
    carregarHistorico();
    
    // Transição entre telas
    cadastroScreen.classList.remove('active');
    aguardoScreen.classList.add('active');
    
    // Scroll para o topo
    window.scrollTo(0, 0);
}

// Voltar ao início
function voltarInicio() {
    const cadastroScreen = document.getElementById('cadastro-screen');
    const aguardoScreen = document.getElementById('aguardo-screen');
    const form = document.getElementById('cancelamento-form');
    
    // Limpar formulário
    form.reset();
    
    // Remover classes de validação
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });
    
    // Remover mensagens de erro
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());
    
    // Transição entre telas
    aguardoScreen.classList.remove('active');
    cadastroScreen.classList.add('active');
    
    // Scroll para o topo
    window.scrollTo(0, 0);
}

// Função para visualizar dados salvos (para debug)
function visualizarDadosSalvos() {
    console.log('Dados salvos:', dadosSalvos);
    return dadosSalvos;
}

// Função para limpar dados salvos
function limparDadosSalvos() {
    dadosSalvos = [];
    localStorage.removeItem('agibank_cancelamentos');
    console.log('Dados limpos');
}

// Carregar e exibir histórico
function carregarHistorico() {
    const listaHistorico = document.getElementById('lista-historico');
    
    if (dadosSalvos.length === 0) {
        listaHistorico.innerHTML = '<div class="historico-vazio">Nenhuma solicitação anterior encontrada</div>';
        return;
    }
    
    let html = '';
    
    // Ordenar por data mais recente primeiro
    const dadosOrdenados = [...dadosSalvos].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    dadosOrdenados.forEach(dados => {
        const dataFormatada = formatarData(dados.timestamp);
        
        html += `
            <div class="historico-item">
                <div class="historico-header">
                    <span class="historico-protocolo">Protocolo: ${dados.protocolo}</span>
                    <span class="historico-data">${dataFormatada}</span>
                </div>
                <div class="historico-dados">
                    <strong>Nome:</strong> ${dados.nome || 'Não informado'}<br>
                    ${dados.cpf ? `<strong>CPF:</strong> ${dados.cpf}<br>` : ''}
                    ${dados.email ? `<strong>E-mail:</strong> ${dados.email}<br>` : ''}
                    ${dados.telefone ? `<strong>Telefone:</strong> ${dados.telefone}<br>` : ''}
                    <strong>Motivo:</strong> ${dados.motivo || 'Não informado'}
                    ${dados.observacoes ? `<br><strong>Observações:</strong> ${dados.observacoes}` : ''}
                </div>
            </div>
        `;
    });
    
    listaHistorico.innerHTML = html;
}

// Formatar data para exibição
function formatarData(timestamp) {
    const data = new Date(timestamp);
    const opcoes = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return data.toLocaleDateString('pt-BR', opcoes);
}

// Adicionar animações suaves
function adicionarAnimacoes() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    const elements = document.querySelectorAll('.form-group');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar animações quando a página carregar
window.addEventListener('load', adicionarAnimacoes);

// Prevenir zoom em dispositivos móveis ao focar inputs
if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    document.addEventListener('touchstart', function() {}, true);
}

// Adicionar feedback tátil em dispositivos móveis
if ('vibrate' in navigator) {
    document.addEventListener('click', function(e) {
        if (e.target.matches('button, .btn-primary, .btn-secondary')) {
            navigator.vibrate(50);
        }
    });
}