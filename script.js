// --- FUNCIONALIDADE 1: CEP ---
async function buscarCEP() {
    const cep = document.getElementById('cep-input').value;
    const resultado = document.getElementById('resultado-cep');
    
    try {
        const response = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);
        if (!response.ok) throw new Error('CEP não encontrado');
        
        const data = await response.json();
        resultado.innerHTML = `
            <p><strong>Rua:</strong> ${data.street}</p>
            <p><strong>Bairro:</strong> ${data.neighborhood}</p>
            <p><strong>Cidade/UF:</strong> ${data.city} - ${data.state}</p>
        `;
        
        // Opcional: Preencher campos do formulário principal se existirem
        if(document.getElementById('logradouro')) {
            document.getElementById('logradouro').value = data.street;
        }
    } catch (error) {
        resultado.innerHTML = `<span style="color:red">${error.message}</span>`;
    }
}

// --- FUNCIONALIDADE 2: CNPJ ---
async function buscarCNPJ() {
    const cnpj = document.getElementById('cnpj-input').value.replace(/\D/g, '');
    const resultado = document.getElementById('resultado-cnpj');
    
    try {
        const response = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);
        if (!response.ok) throw new Error('CNPJ inválido ou não encontrado');
        
        const data = await response.json();
        resultado.innerHTML = `
            <p><strong>Razão Social:</strong> ${data.razao_social}</p>
            <p><strong>Nome Fantasia:</strong> ${data.nome_fantasia || 'N/A'}</p>
            <p><strong>Situação:</strong> ${data.descricao_situacao_cadastral}</p>
        `;
    } catch (error) {
        resultado.innerHTML = `<span style="color:red">Erro ao consultar CNPJ.</span>`;
    }
}

// --- FUNCIONALIDADE 3: IP ---
async function buscarIP() {
    const resultado = document.getElementById('resultado-ip');
    resultado.innerHTML = "Carregando...";
    
    try {
        // Usando a API ipapi.co para dados de geolocalização por IP
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        
        resultado.innerHTML = `
            <p><strong>Seu IP:</strong> ${data.ip}</p>
            <p><strong>Cidade:</strong> ${data.city}, ${data.region}</p>
            <p><strong>Provedor:</strong> ${data.org}</p>
        `;
    } catch (error) {
        resultado.innerHTML = `<span style="color:red">Não foi possível detectar o IP.</span>`;
    }
}