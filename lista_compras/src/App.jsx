import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import './App.css';

function App() {
  // Agora o app inicia na tela 'home'
  const [telaAtual, setTelaAtual] = useState('home');
  const [listas, setListas] = useState([]);
  const [itens, setItens] = useState([]);
  const [listaSelecionada, setListaSelecionada] = useState(null);

  const [menuAberto, setMenuAberto] = useState(true);

  const [nome, setNome] = useState('');
  const [link, setLink] = useState('');
  const [categoria, setCategoria] = useState('');
  const [prioridade, setPrioridade] = useState('Média');
  const [listaIdDestino, setListaIdDestino] = useState('');
  const [novaListaNome, setNovaListaNome] = useState('');

  useEffect(() => {
    const unsubListas = onSnapshot(collection(db, "listas"), (snapshot) => {
      setListas(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubItens = onSnapshot(collection(db, "itens"), (snapshot) => {
      setItens(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => { unsubListas(); unsubItens(); };
  }, []);

  const handleCriarLista = async (e) => {
    e.preventDefault();
    if (!novaListaNome.trim()) return;
    await addDoc(collection(db, "listas"), { nome: novaListaNome, dataCriacao: new Date() });
    setNovaListaNome('');
  };

  const handleSalvarProduto = async (e) => {
    e.preventDefault();
    if (!listaIdDestino) { alert("Por favor, selecione uma lista!"); return; }
    try {
      await addDoc(collection(db, "itens"), {
        nome, link, categoria, prioridade, listaId: listaIdDestino, comprado: false, dataCriacao: new Date()
      });
      alert("Produto adicionado com sucesso!");
      setNome(''); setLink(''); setCategoria(''); setPrioridade('Média');
      setTelaAtual('listas');
    } catch (error) { console.error(error); }
  };

  const toggleComprado = async (id, statusAtual) => {
    await updateDoc(doc(db, "itens", id), { comprado: !statusAtual });
  };

  const deletarItem = async (id) => {
    if (window.confirm("Excluir este produto?")) await deleteDoc(doc(db, "itens", id));
  };

  const itensDaListaSelecionada = itens.filter(item => item.listaId === listaSelecionada?.id);
  
  // Contadores para a tela Home
  const totalComprados = itens.filter(i => i.comprado).length;

  return (
    <div className="app-layout">
      {/* BARRA LATERAL */}
      <aside className={`sidebar ${menuAberto ? 'aberta' : 'fechada'}`}>
        {/* O Logo agora é um botão para voltar à Home */}
        <div className="sidebar-header" onClick={() => { setTelaAtual('home'); setListaSelecionada(null); }}>
          <h1>{menuAberto ? '🛒 Lista_Compras' : '🛒'}</h1>
        </div>
        
        <div className="menu-items">
          <button 
            className={telaAtual === 'listas' ? 'active' : ''} 
            onClick={() => { setTelaAtual('listas'); setListaSelecionada(null); }}
            title="Minhas Listas"
          >
            <span className="icon">📁</span> 
            {menuAberto && <span className="texto-menu">Minhas Listas</span>}
          </button>
          
          <button 
            className={telaAtual === 'adicionar' ? 'active' : ''} 
            onClick={() => setTelaAtual('adicionar')}
            title="Adicionar Produto"
          >
            <span className="icon">➕</span>
            {menuAberto && <span className="texto-menu">Adicionar Produto</span>}
          </button>
        </div>

        {/* Botão Apenas com a Seta */}
        <button className="btn-toggle" onClick={() => setMenuAberto(!menuAberto)} title="Recolher/Expandir">
          {menuAberto ? '◀' : '▶'}
        </button>
      </aside>

      {/* CONTEÚDO PRINCIPAL (Centralizado) */}
      <main className="main-content">
        
        <div className="content-wrapper">
          {/* TELA HOME */}
          {telaAtual === 'home' && (
            <div className="animate-fade">
              <div className="home-banner">
                <h2>Bem-vindo à sua Casa Inteligente 🏡</h2>
                <p>Organize seus projetos, controle seus orçamentos e acompanhe o que já foi comprado.</p>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-icon">📂</span>
                  <div className="stat-info">
                    <h3>{listas.length}</h3>
                    <p>Listas Criadas</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">🛍️</span>
                  <div className="stat-info">
                    <h3>{itens.length}</h3>
                    <p>Produtos Desejados</p>
                  </div>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">✅</span>
                  <div className="stat-info">
                    <h3>{totalComprados}</h3>
                    <p>Já Comprados</p>
                  </div>
                </div>
              </div>

              <div className="home-actions">
                <h3>Ações Rápidas</h3>
                <div className="actions-grid">
                  <button onClick={() => setTelaAtual('adicionar')} className="action-card">
                    <span>➕</span>
                    <h4>Novo Produto</h4>
                    <p>Adicione um novo item à sua lista de desejos</p>
                  </button>
                  <button onClick={() => setTelaAtual('listas')} className="action-card">
                    <span>📁</span>
                    <h4>Ver Minhas Listas</h4>
                    <p>Acesse seus projetos de automação e decoração</p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TELA DE LISTAS */}
          {telaAtual === 'listas' && !listaSelecionada && (
            <div className="animate-fade">
              <h2>Minhas Listas</h2>
              
              <form onSubmit={handleCriarLista} className="criar-lista-box">
                <input 
                  type="text" 
                  placeholder="Nome da nova lista (ex: Segurança, Cozinha)" 
                  value={novaListaNome}
                  onChange={(e) => setNovaListaNome(e.target.value)}
                />
                <button type="submit" className="btn-primary">Criar Lista</button>
              </form>

              <div className="grid-listas">
                {listas.map(lista => {
                  const qtdItens = itens.filter(i => i.listaId === lista.id).length;
                  return (
                    <div key={lista.id} className="card-lista" onClick={() => { setListaSelecionada(lista); setTelaAtual('detalhes'); }}>
                      <h3>{lista.nome}</h3>
                      <p>{qtdItens} {qtdItens === 1 ? 'item' : 'itens'}</p>
                    </div>
                  );
                })}
                {listas.length === 0 && <p className="msg-vazia">Nenhuma lista criada ainda.</p>}
              </div>
            </div>
          )}

          {/* TELA DE DETALHES */}
          {telaAtual === 'detalhes' && listaSelecionada && (
            <div className="animate-fade">
              <button className="btn-voltar" onClick={() => { setTelaAtual('listas'); setListaSelecionada(null); }}>
                ← Voltar para Listas
              </button>
              <h2>Lista: {listaSelecionada.nome}</h2>
              
              <div style={{ marginTop: '2rem' }}>
                {itensDaListaSelecionada.map(item => (
                  <div key={item.id} className={`card-item ${item.comprado ? 'comprado' : ''}`}>
                    <div className="info-item">
                      <h3>{item.nome}</h3>
                      <p>{item.categoria || 'Sem categoria'} • Prioridade: <strong>{item.prioridade}</strong></p>
                      {item.link && <a href={item.link} target="_blank" rel="noreferrer" className="link-produto">Ver produto 🔗</a>}
                    </div>
                    <div className="acoes">
                      <button onClick={() => toggleComprado(item.id, item.comprado)} title="Marcar como comprado">{item.comprado ? '↩️' : '✅'}</button>
                      <button onClick={() => deletarItem(item.id)} className="btn-deletar" title="Excluir">🗑️</button>
                    </div>
                  </div>
                ))}
                {itensDaListaSelecionada.length === 0 && <p className="msg-vazia">Esta lista está vazia.</p>}
              </div>
            </div>
          )}

          {/* TELA DE ADICIONAR PRODUTO */}
          {telaAtual === 'adicionar' && (
            <div className="animate-fade">
              <h2>Adicionar Novo Produto</h2>
              <form onSubmit={handleSalvarProduto} className="formulario">
                <div className="campo-grupo">
                  <label>Selecione a Lista:</label>
                  <select value={listaIdDestino} onChange={(e) => setListaIdDestino(e.target.value)} required>
                    <option value="">-- Escolha uma lista --</option>
                    {listas.map(lista => (
                      <option key={lista.id} value={lista.id}>{lista.nome}</option>
                    ))}
                  </select>
                </div>

                <div className="campo-grupo">
                  <label>Nome do Produto:</label>
                  <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required placeholder="Ex: Fechadura Eletrônica" />
                </div>

                <div className="campo-grupo">
                  <label>Link do Produto:</label>
                  <input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." />
                </div>

                <div className="campo-grupo">
                  <label>Categoria:</label>
                  <input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Ex: Segurança" />
                </div>

                <div className="campo-grupo">
                  <label>Prioridade:</label>
                  <select value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
                    <option value="Alta">Alta</option>
                    <option value="Média">Média</option>
                    <option value="Baixa">Baixa</option>
                  </select>
                </div>

                <button type="submit" className="btn-primary">Salvar Produto</button>
              </form>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default App;