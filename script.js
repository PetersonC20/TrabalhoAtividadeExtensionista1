const CONFIG = {
  gastosMensais: { janeiro: 79.72, fevereiro: 75.10, marco: 82.30, abril: 78.40, maio: 81.50, junho: 77.80, julho: 85.20, agosto: 83.90, setembro: 80.10, outubro: 76.40, novembro: 79.80, dezembro: 82.60 }
};

function getUserData() {
  try { const userData = localStorage.getItem('userData'); return userData ? JSON.parse(userData) : null; }
  catch (error) { console.error('Erro:', error); return null; }
}

function saveUserData(userData) {
  try { userData.data_cadastro = new Date().toISOString(); localStorage.setItem('userData', JSON.stringify(userData)); return true; }
  catch (error) { console.error('Erro:', error); return false; }
}

function showMessage(texto, tipo = 'success', elementId = 'mensagem') {
  const mensagemDiv = document.getElementById(elementId);
  if (!mensagemDiv) {
    const tempDiv = document.createElement('div');
    tempDiv.className = tipo === 'error' ? 'alert' : 'success';
    tempDiv.textContent = texto;
    tempDiv.style.cssText = 'position:fixed;top:20px;right:20px;z-index:1000;padding:15px;border-radius:8px;box-shadow:0 4px 6px rgba(0,0,0,0.1)';
    document.body.appendChild(tempDiv);
    setTimeout(() => { document.body.removeChild(tempDiv); }, 5000);
    return;
  }
  mensagemDiv.textContent = texto;
  mensagemDiv.className = tipo === 'error' ? 'alert' : 'success';
  mensagemDiv.classList.remove('hidden');
  setTimeout(() => { mensagemDiv.classList.add('hidden'); }, 5000);
}

function formatarMoeda(valor) { return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); }

function salvarCadastro() {
  const nome = document.getElementById('nome')?.value;
  const cpf_cnpj = document.getElementById('cpf_cnpj')?.value;
  const email = document.getElementById('email')?.value;
  const telefone = document.getElementById('telefone')?.value;
  const tipo = document.getElementById('tipo_estabelecimento')?.value;
  const endereco = document.getElementById('endereco')?.value;
  
  if (!nome || !cpf_cnpj || !email || !tipo) { showMessage('Preencha todos os campos.', 'error'); return; }
  
  const userData = { nome: nome.trim(), cpf_cnpj: cpf_cnpj.trim(), email: email.trim(), telefone: telefone?.trim() || '', tipo_estabelecimento: tipo, endereco: endereco?.trim() || '' };
  
  if (saveUserData(userData)) { showMessage('Cadastro realizado!', 'success'); mostrarDadosCadastrados(userData); }
  else { showMessage('Erro ao salvar.', 'error'); }
}

function mostrarDadosCadastrados(userData) {
  const form = document.getElementById('cadastro-form');
  const dadosDiv = document.getElementById('dados-usuario');
  if (form) form.classList.add('hidden');
  if (!dadosDiv) return;
  document.getElementById('view-nome').textContent = userData.nome;
  document.getElementById('view-cpf').textContent = userData.cpf_cnpj;
  document.getElementById('view-email').textContent = userData.email;
  document.getElementById('view-telefone').textContent = userData.telefone || 'Não informado';
  document.getElementById('view-tipo').textContent = userData.tipo_estabelecimento;
  document.getElementById('view-endereco').textContent = userData.endereco || 'Não informado';
  dadosDiv.classList.remove('hidden');
}

function editarCadastro() {
  const form = document.getElementById('cadastro-form');
  const dadosDiv = document.getElementById('dados-usuario');
  if (dadosDiv) dadosDiv.classList.add('hidden');
  if (!form) return;
  form.classList.remove('hidden');
  const userData = getUserData();
  if (userData) {
    document.getElementById('nome').value = userData.nome || '';
    document.getElementById('cpf_cnpj').value = userData.cpf_cnpj || '';
    document.getElementById('email').value = userData.email || '';
    document.getElementById('telefone').value = userData.telefone || '';
    document.getElementById('tipo_estabelecimento').value = userData.tipo_estabelecimento || '';
    document.getElementById('endereco').value = userData.endereco || '';
  }
}

function initContaPage() { const userData = getUserData(); if (userData) mostrarDadosCadastrados(userData); }

function initGastosPage() {
  const userData = getUserData();
  const conteudoDiv = document.getElementById('conteudo-gastos');
  if (!conteudoDiv) return;
  
  if (!userData) {
    conteudoDiv.innerHTML = `<div class="alert"><h2>Acesso Restrito</h2><p>Entre ou crie sua conta primeiro para ter acesso ao seu consumo detalhado.</p><button onclick="window.location.href='conta.html'" class="btn-block">Acessar Minha Conta</button></div>`;
  } else {
    const totalAnual = Object.values(CONFIG.gastosMensais).reduce((a, b) => a + b, 0);
    const mediaMensal = totalAnual / 12;
    
    conteudoDiv.innerHTML = `
      <h2>Resumo - ${userData.nome}</h2>
      <p><strong>Tipo:</strong> ${userData.tipo_estabelecimento}</p>
      <p><strong>Endereço:</strong> ${userData.endereco || 'Não informado'}</p><hr>
      <h3>Consumo 2024</h3>
      <div class="gastos-container">
        <div class="gastos-lista"><ul>
          ${Object.entries(CONFIG.gastosMensais).map(([mes, valor]) => `<li><strong>${mes.charAt(0).toUpperCase() + mes.slice(1)}:</strong> ${formatarMoeda(valor)}</li>`).join('')}
        </ul></div>
        <div class="resumo-gastos">
          <h4>Resumo Anual</h4>
          <p><strong>Total anual:</strong> ${formatarMoeda(totalAnual)}</p>
          <p><strong>Média mensal:</strong> ${formatarMoeda(mediaMensal)}</p>
          <p><strong>Variação anual:</strong> +4%</p>
          <p><strong>Custo por litro:</strong> R$ 0,0079</p>
          <p><strong>Consumo médio:</strong> 10.150 litros</p>
          <p><strong>Comparativo:</strong> -8%</p>
        </div>
      </div>
      <div class="success"><p>💧 <strong>Parabéns!</strong> Seu consumo está 8% abaixo da média.</p></div>
      <style>.gastos-container{display:flex;flex-wrap:wrap;gap:30px;margin:20px 0}.gastos-lista{flex:1;min-width:300px}.gastos-lista ul{list-style:none;padding:0}.gastos-lista li{padding:8px 12px;margin:5px 0;background:white;border-radius:6px;border-left:4px solid #005fa3}.resumo-gastos{flex:1;min-width:300px;background:white;padding:20px;border-radius:10px;box-shadow:0 2px 4px rgba(0,0,0,0.1)}.resumo-gastos h4{margin-top:0;color:#003366}</style>`;
  }
}

function enviarNotificacao() {
  const nome = document.getElementById('nome-notificacao')?.value.trim();
  const local = document.getElementById('local-ocorrencia')?.value;
  const descricao = document.getElementById('descricao-ocorrencia')?.value.trim();
  
  if (!nome || !local || !descricao) { showMessage('Preencha todos os campos.', 'error', 'mensagem-notificacao'); return; }
  
  const notificacao = { nome, local, descricao, data: new Date().toISOString(), status: 'pendente' };
  let notificacoes = [];
  try { const stored = localStorage.getItem('notificacoes'); notificacoes = stored ? JSON.parse(stored) : []; } catch (e) { console.error(e); }
  notificacoes.push(notificacao);
  
  try { localStorage.setItem('notificacoes', JSON.stringify(notificacoes)); } catch (e) { showMessage('Erro ao enviar.', 'error', 'mensagem-notificacao'); return; }
  
  const msgDiv = document.getElementById('mensagem-notificacao');
  if (msgDiv) {
    msgDiv.innerHTML = `✅ <strong>Notificação enviada!</strong><br>Protocolo: NOT-${Date.now().toString().slice(-6)}<br><small>Atendimento em até 2 horas.</small>`;
    msgDiv.classList.remove('hidden', 'success');
    msgDiv.classList.add('success');
    document.getElementById('local-ocorrencia').value = '';
    document.getElementById('descricao-ocorrencia').value = '';
    setTimeout(() => { if (msgDiv) msgDiv.classList.add('hidden'); }, 10000);
  }
}

function preencherNomeAutomatico() {
  const userData = getUserData();
  const nomeInput = document.getElementById('nome-notificacao');
  if (userData && nomeInput) nomeInput.value = userData.nome;
}

function initSistema() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  switch(page) {
    case 'conta.html': initContaPage(); break;
    case 'gastos.html': initGastosPage(); break;
    case 'notificar.html': preencherNomeAutomatico(); break;
  }
  
  const salvarBtn = document.querySelector('button[onclick="salvarCadastro()"]'); if (salvarBtn) salvarBtn.onclick = salvarCadastro;
  const editarBtn = document.querySelector('button[onclick="editarCadastro()"]'); if (editarBtn) editarBtn.onclick = editarCadastro;
  const notificarBtn = document.querySelector('button[onclick="enviarNotificacao()"]'); if (notificarBtn) notificarBtn.onclick = enviarNotificacao;
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSistema); else initSistema();

window.salvarCadastro = salvarCadastro;
window.editarCadastro = editarCadastro;
window.enviarNotificacao = enviarNotificacao;
window.getUserData = getUserData;