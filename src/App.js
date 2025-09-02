import './App.css';
import React, { useState } from 'react';

function App() {
  const [form, setForm] = useState({});

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.altura || !form.peso) {
      alert("Preencha todos os campos");
    } else {
      const peso = parseFloat(form.peso);
      const altura = parseFloat(form.altura);

      if (isNaN(peso) || isNaN(altura)) {
        alert("Valores inválidos!");
        return;
      }

      const imc = (peso / (altura * altura)).toFixed(2);
      alert(`Seu IMC é: ${imc}`);

      if (imc < 18.5) {
        alert("Você está abaixo do peso");
      } else if (imc >= 18.5 && imc < 24.9) {
        alert("Você está com o peso normal");
      } else if (imc >= 25 && imc < 29.9) {
        alert("Você está com sobrepeso");
      } else if (imc >= 30 && imc < 34.9) {
        alert("Obesidade grau 1");
      } else if (imc >= 35 && imc < 39.9) {
        alert("Obesidade grau 2");
      } else {
        alert("Obesidade grau 3");
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="container">
        <div className="form">
          <div className="container-input-label">
            <div className="children-container-input-label">
              <label>Altura</label>
                <input
                  type="number"
                  placeholder="Digite sua altura"
                  step="0.01"
                  onChange={handleChange}
                  name="altura"
                />
            </div>
            <div className="children-container-input-label">
              <label>Peso</label>
                <input
                  type="number"
                  placeholder="Digite seu peso"
                  onChange={handleChange}
                  name="peso"
                />
            </div>
          </div>
          <div className="container-button">
            <button>Calcular IMC</button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default App;
