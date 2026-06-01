import React from 'react';
import { useState } from "react";

import Dashboard from "../components/Dashboard";
import EducacaoFinanceira from "../components/EducacaoFinanceira";

function ControleFinanceiro() {

  const [receitas, setReceitas] = useState([]);
  const [despesas, setDespesas] = useState([]);

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  function adicionarReceita() {

    if (!descricao || !valor) return;

    setReceitas([
      ...receitas,
      { descricao, valor }
    ]);

    setDescricao("");
    setValor("");
  }

  function adicionarDespesa() {

    if (!descricao || !valor) return;

    setDespesas([
      ...despesas,
      { descricao, valor }
    ]);

    setDescricao("");
    setValor("");
  }

  return (
    <div className="container">

      <h2>Controle Financeiro</h2>

      <Dashboard
        receitas={receitas}
        despesas={despesas}
      />

      <div className="formulario">

        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) =>
            setDescricao(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Valor"
          value={valor}
          onChange={(e) =>
            setValor(e.target.value)
          }
        />

        <button onClick={adicionarReceita}>
          Adicionar Receita
        </button>

        <button onClick={adicionarDespesa}>
          Adicionar Despesa
        </button>

      </div>

      <h3>Receitas</h3>

      <ul>
        {receitas.map((item, index) => (
          <li key={index}>
            {item.descricao} - R$ {item.valor}
          </li>
        ))}
      </ul>

      <h3>Despesas</h3>

      <ul>
        {despesas.map((item, index) => (
          <li key={index}>
            {item.descricao} - R$ {item.valor}
          </li>
        ))}
      </ul>

      <EducacaoFinanceira />

    </div>
  );
}

export default ControleFinanceiro;
