import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import './App.css';

function App() {
  const [telaAtual, setTelaAtual] = useState('home');
  const [listas, setListas] = useState([]);
  const [itens, setItens] = useState([]);
  const [listaSelecionada, setListaSelecionada] = useState(null);

  // CONTROLE DA BARRA LATERAL
  const [menuAberto, setMenuAberto] = useState(true);

  // Buscas
  const [buscaCasa, setBuscaCasa] = useState('');
  const [buscaMercado, setBuscaMercado] = useState('');

  // Form states
  const [nome, setNome] = useState('');
  const [link, setLink] = useState('');
  const [categoria, setCategoria] = useState('');
  const [prioridade, setPrioridade] = useState('Média');
  const [listaIdDestino, setListaIdDestino] = useState('');

  useEffect(() => {
    const unsubListas = onSnapshot(collection(db, "listas"), (snapshot) => {
      setListas(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubItens = onSnapshot(collection(db, "itens"), (snapshot) => {
      setItens(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => { unsubListas(); unsubItens(); };
  }, []);

  const handleNovaLista = async (tipo) => {
    const nomeLista = window.prompt(`Digite o nome da nova lista de ${tipo === 'casa' ? 'Casa' : 'Mercado'}:`);
    if (nomeLista && nomeLista.trim() !== '') {
      await addDoc(collection(db, "listas"), { nome: nomeLista, tipo: tipo, dataCriacao: new Date() });
    }
  };

  const handleSalvarProduto = async (e) => {
    e.preventDefault();
    if (!listaIdDestino) { alert("Por favor, selecione uma lista!"); return; }
    try {
      await addDoc(collection(db, "itens"), {
        nome, link, categoria, prioridade, listaId: listaIdDestino, comprado: false, dataCriacao: new Date()
      });
      alert("Produto adicionado com sucesso!");
      limparFormulario();
      const listaEscolhida = listas.find(l => l.id === listaIdDestino);
      setTelaAtual(listaEscolhida?.tipo === 'mercado' ? 'mercado' : 'listas');
    } catch (error) { console.error(error); }
  };

  const limparFormulario = () => {
    setNome(''); setLink(''); setCategoria(''); setPrioridade('Média'); setListaIdDestino('');
  };

  const toggleComprado = async (id, statusAtual) => {
    await updateDoc(doc(db, "itens", id), { comprado: !statusAtual });
  };

  const deletarItem = async (id) => {
    if (window.confirm("Excluir este produto?")) await deleteDoc(doc(db, "itens", id));
  };

  const itensDaListaSelecionada = itens.filter(item => item.listaId === listaSelecionada?.id);
  const totalComprados = itens.filter(i => i.comprado).length;

  const listasCasa = listas.filter(l => l.tipo !== 'mercado');
  const listasMercado = listas.filter(l => l.tipo === 'mercado');

  const listasCasaFiltradas = listasCasa.filter(l => l.nome.toLowerCase().includes(buscaCasa.toLowerCase()));
  const listasMercadoFiltradas = listasMercado.filter(l => l.nome.toLowerCase().includes(buscaMercado.toLowerCase()));

  const getIconeCasa = (nomeLista) => {
    const n = nomeLista.toLowerCase();
    if (n.includes('cozinha')) return '🍳';
    if (n.includes('segurança')) return '🛡️';
    if (n.includes('sala')) return '🛋️';
    if (n.includes('quarto')) return '🛏️';
    if (n.includes('escritório') || n.includes('office')) return '💻';
    return '🏠';
  };

  return (
    <div className="app-layout">
      {/* SIDEBAR EXPANSÍVEL */}
      <aside className={`sidebar ${menuAberto ? 'aberta' : 'fechada'}`}>
        <div className="sidebar-logo" onClick={() => { setTelaAtual('home'); setListaSelecionada(null); }}>
          🛒 {menuAberto && <span style={{fontSize: '1.2rem', fontWeight: 'bold', marginLeft: '10px'}}>Lista_Compras</span>}
        </div>
        
        <div className="menu-items">
          <button className={telaAtual === 'home' ? 'active' : ''} onClick={() => { setTelaAtual('home'); setListaSelecionada(null); }} title="Home">
            🏠 {menuAberto && <span className="menu-texto">Início</span>}
          </button>
          <button className={telaAtual === 'listas' || telaAtual === 'mercado' ? 'active' : ''} onClick={() => { setTelaAtual('listas'); setListaSelecionada(null); }} title="Minhas Listas">
            📁 {menuAberto && <span className="menu-texto">Minhas Listas</span>}
          </button>
          <button className={telaAtual === 'adicionar' ? 'active' : ''} onClick={() => setTelaAtual('adicionar')} title="Adicionar Produto">
            ➕ {menuAberto && <span className="menu-texto">Adicionar Produto</span>}
          </button>
        </div>

        <div className="sidebar-bottom">
          <button title="Configurações">⚙️ {menuAberto && <span className="menu-texto">Ajustes</span>}</button>
          <button className="btn-ajuda" title="Ajuda">? {menuAberto && <span className="menu-texto">Ajuda</span>}</button>
          
          {/* O BOTÃO MÁGICO DE ENCOLHER */}
          <button className="btn-toggle-sidebar" onClick={() => setMenuAberto(!menuAberto)}>
            {menuAberto ? '◀ ' : '▶'}
          </button>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="main-content">
        <div className="content-wrapper">
          
          <header className="top-header">
            <div className="avatar">MV</div>
          </header>

          {/* HOME */}
          {telaAtual === 'home' && (
            <div className="animate-fade">
              <span className="breadcrumb">VISÃO GERAL</span>
              <h2 className="page-title">Sua casa, mais inteligente.</h2>
              <p className="page-subtitle">Organize compras, compare prioridades e acompanhe tudo em um só lugar.</p>

              <div className="hero-banner">
                <span className="status-badge"><span className="dot"></span> TUDO ORGANIZADO</span>
                <h1>Bem-vindo à sua Casa<br/>Inteligente 🏡</h1>
                <p>Planeje cada ambiente e transforme desejos em conquistas, sem perder nenhum detalhe.</p>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">📁</div>
                  <div className="stat-info">
                    <h3>{listasCasa.length < 10 ? `0${listasCasa.length}` : listasCasa.length}</h3>
                    <p>LISTAS DA CASA</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon purple">🛒</div>
                  <div className="stat-info">
                    <h3>{listasMercado.length < 10 ? `0${listasMercado.length}` : listasMercado.length}</h3>
                    <p>LISTAS DE MERCADO</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon green">✅</div>
                  <div className="stat-info">
                    <h3>{totalComprados < 10 ? `0${totalComprados}` : totalComprados}</h3>
                    <p>JÁ COMPRADOS</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LISTAS DA CASA */}
          {telaAtual === 'listas' && !listaSelecionada && (
            <div className="animate-fade">
              <span className="breadcrumb">ORGANIZAÇÃO</span>
              <h2 className="page-title">Minhas listas</h2>
              <p className="page-subtitle">Busque por uma lista ou crie uma nova.</p>

              <div className="create-bar" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="input-with-icon" style={{ flex: 1, minWidth: '250px' }}>
                  <span>🔍</span>
                  <input type="text" placeholder="Buscar lista pelo nome..." value={buscaCasa} onChange={(e) => setBuscaCasa(e.target.value)} />
                </div>
                <button onClick={() => handleNovaLista('casa')} className="btn-primary" style={{ whiteSpace: 'nowrap' }}>➕ Nova Lista</button>
                <button onClick={() => setTelaAtual('mercado')} className="btn-secondary" style={{ whiteSpace: 'nowrap', borderColor: '#9333ea', color: '#c084fc' }}>🛒 Ir para o Mercado</button>
              </div>

              <div className="lists-header">
                <p><strong>{listasCasaFiltradas.length} listas</strong> encontradas</p>
              </div>

              <div className="grid-listas">
                {listasCasaFiltradas.map(lista => {
                  const itensDaLista = itens.filter(i => i.listaId === lista.id);
                  const comprados = itensDaLista.filter(i => i.comprado).length;
                  const progresso = itensDaLista.length === 0 ? 0 : (comprados / itensDaLista.length) * 100;

                  return (
                    <div key={lista.id} className="card-lista" onClick={() => { setListaSelecionada(lista); setTelaAtual('detalhes'); }}>
                      <div className="card-lista-top">
                        <div className="lista-icon-bg">{getIconeCasa(lista.nome)}</div>
                        <div className="lista-info">
                          <h3>{lista.nome}</h3>
                          <p>{itensDaLista.length} {itensDaLista.length === 1 ? 'item' : 'itens'}</p>
                        </div>
                        <span className="action-arrow">›</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${progresso}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* LISTAS DE MERCADO */}
          {telaAtual === 'mercado' && !listaSelecionada && (
            <div className="animate-fade">
              <button className="btn-back" onClick={() => setTelaAtual('listas')}>← Voltar para listas</button>
              <span className="breadcrumb" style={{color: '#c084fc'}}>SUPERMERCADO</span>
              <h2 className="page-title">Listas de Mercado</h2>
              
              <div className="create-bar" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <div className="input-with-icon" style={{ flex: 1, minWidth: '250px' }}>
                  <span>🔍</span>
                  <input type="text" placeholder="Buscar lista de mercado..." value={buscaMercado} onChange={(e) => setBuscaMercado(e.target.value)} />
                </div>
                <button onClick={() => handleNovaLista('mercado')} className="btn-primary" style={{ background: '#9333ea', whiteSpace: 'nowrap' }}>➕ Nova Lista</button>
              </div>

              <div className="grid-listas">
                {listasMercadoFiltradas.map(lista => {
                  const itensDaLista = itens.filter(i => i.listaId === lista.id);
                  const comprados = itensDaLista.filter(i => i.comprado).length;
                  const progresso = itensDaLista.length === 0 ? 0 : (comprados / itensDaLista.length) * 100;

                  return (
                    <div key={lista.id} className="card-lista" onClick={() => { setListaSelecionada(lista); setTelaAtual('detalhes'); }} style={{borderLeft: '3px solid #9333ea'}}>
                      <div className="card-lista-top">
                        <div className="lista-icon-bg" style={{background: 'rgba(147,51,234,0.1)'}}>🛒</div>
                        <div className="lista-info">
                          <h3>{lista.nome}</h3>
                          <p>{itensDaLista.length} {itensDaLista.length === 1 ? 'item' : 'itens'}</p>
                        </div>
                        <span className="action-arrow">›</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${progresso}%`, background: '#9333ea' }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* DETALHES */}
          {telaAtual === 'detalhes' && listaSelecionada && (
            <div className="animate-fade">
              <button className="btn-back" onClick={() => { setTelaAtual(listaSelecionada.tipo === 'mercado' ? 'mercado' : 'listas'); setListaSelecionada(null); }}>← Voltar</button>
              <h2 className="page-title">{listaSelecionada.nome}</h2>
              
              <div style={{ marginTop: '2rem' }}>
                {itensDaListaSelecionada.map(item => (
                  <div key={item.id} className={`card-item ${item.comprado ? 'comprado' : ''}`}>
                    <div className="info-item">
                      <h3>{item.nome}</h3>
                      <p>{item.categoria || 'Sem categoria'} • Prioridade: <strong>{item.prioridade}</strong></p>
                      {item.link && <a href={item.link} target="_blank" rel="noreferrer" className="link-produto">Ver produto 🔗</a>}
                    </div>
                    <div className="acoes">
                      <button onClick={() => toggleComprado(item.id, item.comprado)}>{item.comprado ? '↩️' : '✅'}</button>
                      <button onClick={() => deletarItem(item.id)} className="btn-deletar">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ADICIONAR */}
          {telaAtual === 'adicionar' && (
            <div className="animate-fade">
              <span className="breadcrumb">NOVO ITEM</span>
              <h2 className="page-title">Adicionar produto</h2>
              
              <div className="form-card-figma">
                <div className="form-header">
                  <div className="form-icon-bg blue">🛍️</div>
                  <div>
                    <h3>Detalhes do produto</h3>
                    <p>Preencha as informações para salvar.</p>
                  </div>
                </div>

                <div className="form-body">
                  <div className="campo-grupo">
                    <label>Lista <span className="required">*</span></label>
                    <select value={listaIdDestino} onChange={(e) => setListaIdDestino(e.target.value)} required>
                      <option value="">Selecione uma lista</option>
                      {listasCasa.length > 0 && (
                        <optgroup label="🏠 Listas da Casa">
                          {listasCasa.map(lista => <option key={lista.id} value={lista.id}>{lista.nome}</option>)}
                        </optgroup>
                      )}
                      {listasMercado.length > 0 && (
                        <optgroup label="🛒 Listas de Mercado">
                          {listasMercado.map(lista => <option key={lista.id} value={lista.id}>{lista.nome}</option>)}
                        </optgroup>
                      )}
                    </select>
                  </div>

                  <div className="campo-grupo">
                    <label>Nome do produto <span className="required">*</span></label>
                    <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required placeholder="Ex.: Arroz / Lâmpada" />
                  </div>

                  <div className="campo-grupo">
                    <label>Link do produto</label>
                    <div className="input-with-icon">
                      <span>🔗</span>
                      <input type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://loja.com/produto" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="campo-grupo">
                      <label>Categoria</label>
                      <input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} placeholder="Ex.: Alimentos / Elétrica" />
                    </div>
                    <div className="campo-grupo">
                      <label>Prioridade</label>
                      <select value={prioridade} onChange={(e) => setPrioridade(e.target.value)}>
                        <option value="Alta">Alta</option>
                        <option value="Média">Média</option>
                        <option value="Baixa">Baixa</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-footer">
                  <button className="btn-secondary" onClick={() => { limparFormulario(); setTelaAtual('home'); }}>Cancelar</button>
                  <button className="btn-primary" onClick={handleSalvarProduto}>➕ Salvar produto</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default App;