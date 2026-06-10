import React, { useState } from 'react';
import './App.css';

import imgIntroducao from './assets/introducao.jpg';
import imgPesquisa from './assets/pesquisa.jpg';
import imgCampeao from './assets/campeao.jpg';
import imgArtilheiro from './assets/artilheiro.jpg';
import imgZebras from './assets/zebras.jpg';
import imgConclusao from './assets/conclusao.jpg';


const dadosCampeoes = [
  { nome: 'Brasil', votos: 10, porcentagem: 50, cor: '#00a859', codigo: 'br' },
  { nome: 'Portugal', votos: 4, porcentagem: 20, cor: '#e52229', codigo: 'pt' },
  { nome: 'França', votos: 4, porcentagem: 20, cor: '#0f4c92', codigo: 'fr' },
  { nome: 'Outros', votos: 2, porcentagem: 10, cor: '#fbb03b', codigo: 'outros' },
];


const dadosArtilheiros = [
  { nome: 'Mbappé', votos: 8, porcentagem: 40, cor: '#3b82f6' },
  { nome: 'Harry Kane', votos: 6, porcentagem: 30, cor: '#ef4444' },
  { nome: 'C. Ronaldo', votos: 2, porcentagem: 10, cor: '#10b981' },
  { nome: 'Messi', votos: 2, porcentagem: 10, cor: '#f59e0b' },
  { nome: 'Neymar', votos: 1, porcentagem: 5, cor: '#ec4899' },
  { nome: 'Outro', votos: 1, porcentagem: 5, cor: '#8b5cf6' },
];


const dadosZebras = [
  { nome: 'Costa do Marfim', votos: 5, porcentagem: 25, cor: '#ff7900', codigo: 'ci' },
  { nome: 'Marrocos', votos: 2, porcentagem: 10, cor: '#c1272d', codigo: 'ma' },
  { nome: 'Noruega', votos: 2, porcentagem: 10, cor: '#002f6c', codigo: 'no' },
  { nome: 'Outros', votos: 11, porcentagem: 55, cor: '#6b7280', codigo: 'outros' },
];

function App() {
  const [telaAtiva, setTelaAtiva] = useState('home');


  const obterImagemFundo = () => {
    switch (telaAtiva) {
      case 'home': return imgIntroducao;
      case 'pesquisa': return imgPesquisa;
      case 'grafico1': return imgCampeao;
      case 'grafico2': return imgArtilheiro;
      case 'grafico3': return imgZebras;
      case 'conclusao': return imgConclusao;
      default: return imgIntroducao;
    }
  };

  return (
    <div 
      className="bg-copa" 
    
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.55)), url(${obterImagemFundo()})` }}
    >
      <div className="app-wrapper">
        
       
        <nav className="nav-menu">
          <button className={telaAtiva === 'home' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTelaAtiva('home')}>Apresentação</button>
          <button className={telaAtiva === 'pesquisa' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTelaAtiva('pesquisa')}>Pesquisa</button>
          <button className={telaAtiva === 'grafico1' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTelaAtiva('grafico1')}>1. Campeões</button>
          <button className={telaAtiva === 'grafico2' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTelaAtiva('grafico2')}>2. Artilheiros</button>
          <button className={telaAtiva === 'grafico3' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTelaAtiva('grafico3')}>3. Zebras</button>
          <button className={telaAtiva === 'conclusao' ? 'nav-btn active' : 'nav-btn'} onClick={() => setTelaAtiva('conclusao')}>Conclusão</button>
        </nav>

        <main style={{ flexGrow: 1, width: '100%' }}>
          
       
          {telaAtiva === 'home' && (
            <div className="fade-in">
              <section className="slide-section">
                <h1 className="main-title">Copa do<br />Mundo</h1>
                <div className="sub-title-bar">A competição mais importante do mundo</div>
                <p className="slide-text">
                  A Copa do Mundo é um dos maiores eventos esportivos do planeta, reunindo países de diferentes culturas em torno do futebol. Além de proporcionar entertainment, a competição promove a integração entre povos, desperta o sentimento de união nacional e influencia aspects sociais, culturais e econômicos em diversas partes do mundo.
                </p>
              </section>
            </div>
          )}

      
          {telaAtiva === 'pesquisa' && (
            <div className="fade-in">
              <section className="slide-section">
                <div className="pesquisa-container">
                  <h2 className="pesquisa-title">Metodologia</h2>
                  <p className="slide-text">
                    A pesquisa foi feita com os alunos do sétimo ano, alunos do primeiro e segundo ano do ensino médio da escola <strong>Centro Educacional São Domingos</strong>.
                    <br /><br />
                    Foram coletadas as respostas de <strong>20 participantes</strong>, e as perguntas foram feitas nessa ordem:
                  </p>
                  <ul className="perguntas-list">
                    <li><strong>1-</strong> Qual vai ser o país campeão da copa do mundo 2026?</li>
                    <li><strong>2-</strong> Quem vai ser o artilheiro da copa do mundo 2026?</li>
                    <li><strong>3-</strong> Qual vai ser a zebra da copa do mundo 2026?</li>
                  </ul>
                </div>
              </section>
            </div>
          )}

          
          {telaAtiva === 'grafico1' && (
            <div className="fade-in">
              <div className="chart-card">
                <h2>Qual vai ser o país campeão?</h2>
                <div className="custom-chart" style={{ marginTop: '30px' }}>
                  {dadosCampeoes.map((item, index) => (
                    <div key={index} className="chart-row">
                      <span className="chart-label">
                        {item.codigo !== 'outros' ? (
                          <img 
                            src={`https://flagcdn.com/w40/${item.codigo}.png`} 
                            alt={item.nome} 
                            className="bandeira-icon" 
                          />
                        ) : (
                          <span className="bandeira-icon">🌍</span>
                        )}
                        {item.nome}
                      </span>
                      <div className="bar-container">
                        <div className="bar-fill" style={{ width: `${item.porcentagem}%`, background: item.cor }}></div>
                      </div>
                      <span className="chart-value">{item.votos} votos ({item.porcentagem}%)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {telaAtiva === 'grafico2' && (
            <div className="fade-in">
              <div className="chart-card">
                <h2>Quem vai ser o artilheiro?</h2>
                <div className="pizza-container">
                  <div className="pizza-chart"></div>
                  <div className="pizza-legendas">
                    {dadosArtilheiros.map((item, index) => (
                      <div key={index} className="legenda-item">
                        <div className="quadradinho-cor" style={{ backgroundColor: item.cor }}></div>
                        <strong>{item.nome}:</strong> {item.votos} votos ({item.porcentagem}%)
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          
          {telaAtiva === 'grafico3' && (
            <div className="fade-in">
              <div className="chart-card">
                <h2>Qual vai ser a zebra?</h2>
                <div className="linhas-chart-container">
                  {dadosZebras.map((item, index) => (
                    <div key={index} className="linha-row">
                      <span className="linha-label">
                        {item.codigo !== 'outros' ? (
                          <img 
                            src={`https://flagcdn.com/w40/${item.codigo}.png`} 
                            alt={item.nome} 
                            className="bandeira-icon" 
                          />
                        ) : (
                          <span className="bandeira-icon">🌍</span>
                        )}
                        {item.nome}
                      </span>
                      <div className="trilha-linha">
                        <div 
                          className="ponto-linha" 
                          style={{ 
                            left: `${item.porcentagem}%`, 
                            background: item.cor, 
                            boxShadow: `0 0 10px ${item.cor}`,
                            animationDelay: `${index * 0.1}s` 
                          }}
                        ></div>
                      </div>
                      <span className="linha-value">{item.votos} votos ({item.porcentagem}%)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

         
          {telaAtiva === 'conclusao' && (
            <div className="fade-in">
              <section className="slide-section">
                <h2 className="pesquisa-title" style={{ fontSize: '3.5rem', marginBottom: '30px' }}>Conclusão</h2>
                <p className="slide-text" style={{ fontSize: '1.35rem', lineHeight: '1.8' }}>
                  A pesquisa mostrou que a maioria dos alunos acredita que <strong>Mbappé</strong> será o artilheiro da Copa do Mundo e que o <strong>Brasil</strong> será o grande campeão. 
                  <br /><br />
                  Em relação à zebra da competição, as opiniões ficaram mais divididas, com destaque para <strong>Costa do Marfim</strong> e <strong>Noruega</strong>. 
                  <br /><br />
                  Dessa forma, percebe-se que há uma forte confiança na Seleção Brasileira, mas também expectativas variadas sobre as surpresas que o torneio reserva.
                </p>
              </section>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default App;