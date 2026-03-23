import styles from "./Comanda.module.css";

function Comanda({ pedidos }) {
  // 1. Soma apenas dos itens (Subtotal)
  const subtotalGeral = pedidos.reduce((acc, item) => {
    return acc + (item.precoUnitario * item.quantidade);
  }, 0);

  // 2. Cálculo da Taxa de Serviço (10%)
  const taxaServico = subtotalGeral * 0.1;

  // 3. Valor Final (Soma de tudo)
  const valorFinal = subtotalGeral + taxaServico;

  return (
    <div className={styles.recibo}>
      <div className={styles.cabecalho}>
        <h2>🧾 Resumo do Pedido</h2>
        <p>Mesa 04 - Atendente: João</p>
      </div>

      <ul className={styles.lista}>
        {pedidos.map((item) => {
          const subtotalItem = item.precoUnitario * item.quantidade;
          return (
            <li key={item.id} className={styles.itemLista}>
              <div className={styles.nomeQuantidade}>
                <span>{item.quantidade}x</span>
                <span>{item.nome}</span>
              </div>
              <span>R$ {subtotalItem.toFixed(2)}</span>
            </li>
          );
        })}
      </ul>

      <hr className={styles.linhaDivisoria} />

      {/* --- Novas linhas do Desafio --- */}
      <div className={styles.infoAdicional}>
        <span>Subtotal:</span>
        <span>R$ {subtotalGeral.toFixed(2)}</span>
      </div>

      <div className={styles.infoAdicional}>
        <span>Taxa de Serviço (10%):</span>
        <span>R$ {taxaServico.toFixed(2)}</span>
      </div>
      {/* ------------------------------ */}

      <div className={styles.totalDiv}>
        <span>Total a Pagar:</span>
        <span className={styles.valorTotal}>R$ {valorFinal.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default Comanda;