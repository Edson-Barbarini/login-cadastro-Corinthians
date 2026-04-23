import { useState } from 'react'
import logo from "./assets/Corinthians-escudo.png"
import fundo from "./assets/torcida-fundo.jpg"
import './App.css'

function App() {
  
  return (
    <>
      <div className="container">

      <div 
        className="left"
        style={{ backgroundImage: `url(${fundo})` }}
      ></div>

      <div className="right">
        <div className="login-box">

          <img src={logo} alt="logo" />

          <h1>Corinthians</h1>

          <input type="text" placeholder="Login" />
          <input type="password" placeholder="Senha" />

          <button>ENTRAR</button>

          <a href="#">Esqueci meu login ou senha</a>

        </div>
      </div>

      </div>
    </>
)
}

  


export default App
