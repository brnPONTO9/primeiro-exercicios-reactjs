import { useState } from 'react'
import './App.css'

function Ex01() {
  const nome = "João"
  return <p>Olá, meu nome é <span className="val">{nome}</span></p>
}

function Ex02() {
  const idade = 25
  return <p>Eu tenho <span className="val">{idade}</span> anos</p>
}

function Ex03() {
  const numero1 = 7
  const numero2 = 8
  return (
    <div>
      <p className="explain">
        <span className="var">numero1</span> = <span className="val">{numero1}</span>
        <span className="op"> + </span>
        <span className="var">numero2</span> = <span className="val">{numero2}</span>
        <span className="op"> → </span>
        <span className="result">{numero1 + numero2}</span>
      </p>
      <p>A soma é: <span className="val">{numero1 + numero2}</span></p>
    </div>
  )
}

function Ex04() {
  const cidade = "São Paulo"
  const pais = "Brasil"
  return <p>Eu moro em <span className="val">{cidade}</span> - <span className="val">{pais}</span></p>
}

function Ex05() {
  const estudandoReact = true
  return (
    <div>
      <p className="explain">
        <span className="var">estudandoReact</span> = <span className="val">{String(estudandoReact)}</span>
        <span className="op"> → </span>
        <span className="comment">booleano convertido para texto</span>
      </p>
      <p>Estou estudando React: <span className="val">{String(estudandoReact)}</span></p>
    </div>
  )
}

function Ex06() {
  const nome = "Maria"
  const idade = 30
  const profissao = "Designer"
  return (
    <div>
      <p>Nome: <span className="val">{nome}</span></p>
      <p>Idade: <span className="val">{idade}</span></p>
      <p>Profissão: <span className="val">{profissao}</span></p>
    </div>
  )
}

function Ex07() {
  const produto = "Notebook"
  const preco = 3500
  return (
    <div>
      <p>Produto: <span className="val">{produto}</span></p>
      <p>Preço: R$ <span className="val">{preco}</span></p>
    </div>
  )
}

function Ex08() {
  const saudacao = "Bom dia"
  const nome = "Carlos"
  return <p><span className="val">{saudacao}</span>, <span className="val">{nome}</span>!</p>
}

function Ex09() {
  const numero1 = 5
  const numero2 = 8
  return (
    <div>
      <p className="explain">
        <span className="var">numero1</span> = <span className="val">{numero1}</span>
        <span className="op"> × </span>
        <span className="var">numero2</span> = <span className="val">{numero2}</span>
        <span className="op"> → </span>
        <span className="result">{numero1 * numero2}</span>
      </p>
      <p>Multiplicação: <span className="val">{numero1 * numero2}</span></p>
    </div>
  )
}

function Ex10() {
  const ano = 2026
  return <p>Estamos no ano de <span className="val">{ano}</span></p>
}

function Ex11() {
  const nome = "Lucas"
  const curso = "React"
  const escola = "Faculdade Flamingo"
  return <p><span className="val">{nome}</span> estuda <span className="val">{curso}</span> na <span className="val">{escola}</span>.</p>
}

function Ex12() {
  const anoNascimento = 2000
  const anoAtual = 2026
  return (
    <div>
      <p className="explain">
        <span className="var">anoAtual</span> = <span className="val">{anoAtual}</span>
        <span className="op"> - </span>
        <span className="var">anoNascimento</span> = <span className="val">{anoNascimento}</span>
        <span className="op"> → </span>
        <span className="result">{anoAtual - anoNascimento}</span>
      </p>
      <p>Idade aproximada: <span className="val">{anoAtual - anoNascimento}</span> anos</p>
    </div>
  )
}

function Ex13() {
  const numeroFavorito = 7
  return <p>Meu número favorito é <span className="val">{numeroFavorito}</span></p>
}

function Ex14() {
  const temperatura = 28
  const cidade = "Rio de Janeiro"
  return <p>A temperatura em <span className="val">{cidade}</span> é <span className="val">{temperatura}°C</span></p>
}

function Ex15() {
  const nome = "Ana"
  const idade = 22
  const hobby = "Jogar videogame"
  return (
    <div>
      <p className="profile-title">Perfil</p>
      <p>Nome: <span className="val">{nome}</span></p>
      <p>Idade: <span className="val">{idade}</span></p>
      <p>Hobby: <span className="val">{hobby}</span></p>
    </div>
  )
}

const exercicios = [
  { numero: 1,  titulo: "Mostrar uma variável na tela",  componente: <Ex01 /> },
  { numero: 2,  titulo: "Mostrar idade",                 componente: <Ex02 /> },
  { numero: 3,  titulo: "Soma de dois números",          componente: <Ex03 /> },
  { numero: 4,  titulo: "Mostrar cidade e país",         componente: <Ex04 /> },
  { numero: 5,  titulo: "Variável booleana",             componente: <Ex05 /> },
  { numero: 6,  titulo: "Informações de uma pessoa",     componente: <Ex06 /> },
  { numero: 7,  titulo: "Preço de produto",              componente: <Ex07 /> },
  { numero: 8,  titulo: "Saudação",                      componente: <Ex08 /> },
  { numero: 9,  titulo: "Multiplicação",                 componente: <Ex09 /> },
  { numero: 10, titulo: "Ano atual",                     componente: <Ex10 /> },
  { numero: 11, titulo: "Frase com 3 variáveis",         componente: <Ex11 /> },
  { numero: 12, titulo: "Calcular idade aproximada",     componente: <Ex12 /> },
  { numero: 13, titulo: "Número favorito",               componente: <Ex13 /> },
  { numero: 14, titulo: "Temperatura",                   componente: <Ex14 /> },
  { numero: 15, titulo: "Mini perfil",                   componente: <Ex15 /> },
]

function App() {
  const [aberto, setAberto] = useState(null)

  return (
    <div className="page">
      <header className="header">
        <div className="header-badge">ReactJS</div>
        <h1 className="header-title">Primeiros Exercícios</h1>
        <p className="header-sub">15 exercícios · iniciante · variáveis e interpolação</p>
      </header>

      <main className="list">
        {exercicios.map((ex) => {
          const isOpen = aberto === ex.numero
          return (
            <div key={ex.numero} className={`card ${isOpen ? 'card--open' : ''}`}>
              <button
                className="card-header"
                onClick={() => setAberto(isOpen ? null : ex.numero)}
              >
                <span className="card-num">{String(ex.numero).padStart(2, '0')}</span>
                <span className="card-title">{ex.titulo}</span>
                <span className={`card-icon ${isOpen ? 'card-icon--open' : ''}`}>+</span>
              </button>

              {isOpen && (
                <div className="card-body">
                  <div className="output-box">
                    {ex.componente}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </main>

      <footer className="footer">Bruno Lopes - FACULDADE FLAMINGO</footer>
    </div>
  )
}

export default App