import React from 'react';

function Dashboard({ receitas, despesas }) {

  const totalReceitas = receitas.reduce(
    (acc, item) => acc + Number(item.valor),
    0
  );

  const totalDespesas = despesas.reduce(
    (acc, item) => acc + Number(item.valor),
    0
  );

  const saldo = totalReceitas - totalDespesas;

  return (
    <div className="dashboard">

      <div className="card">
        <h3>Receitas</h3>
        <p>R$ {totalReceitas.toFixed(2)}</p>
      </div>

      <div className="card">
        <h3>Despesas</h3>
        <p>R$ {totalDespesas.toFixed(2)}</p>
      </div>

      <div className="card">
        <h3>Saldo</h3>
        <p>R$ {saldo.toFixed(2)}</p>
      </div>

    </div>
  );
}

export default Dashboard;
