import { useState } from "react";
import "./App.css";
import minhaLogo from "./assets/minha_logo.png";
import logoHorizonte from "./assets/images.jpg";

const API_URL = import.meta.env.VITE_API_URL ||
  "https://horizonte-api-consulta-001-admin1234.onrender.com";

function Frota() {
  const [frota, setFrota] = useState("");
  const [dados, setDados] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [mes, setMes] = useState("");

  async function consultarFrota() {
    const identificador = frota.trim();

    if (!identificador) {
      setMessage("Frota inválida");
      setDados(null);
      return;
    }

    if (!mes) {
      setMessage("Selecione um mês!");
      setDados(null);
      return;
    }

    setDados(null);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/frotas`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          frota: identificador,
          mes
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Erro ao consultar frota");
        setDados(null);
        return;
      }

      setDados(data.dados);
    } catch (error) {
      console.error(error);
      setMessage("Não foi possível conectar ao servidor");
      setDados(null);
    } finally {
      setLoading(false);
    }
  }

  function formatarValor(valor) {
    if (valor === null || valor === undefined || valor === "") return "-";
    return String(valor);
  }

  return (
    <div className="pagina">
      <div className="container">
        <div className="cabecalho">
          <div className="horizonte">
            <img src={logoHorizonte} alt="Logo Horizonte" />
          </div>

          <h1>Consulte os Dados da Preventiva</h1>
          <p>Digite o número da frota para consultar suas informações.</p>
        </div>
        
        <div className="seletor-mes">
          <label htmlFor="mes">Selecione o mês:</label>

          <select
            id="mes"
            value={mes}
            onChange={(event) => setMes(event.target.value)}
          >
            <option value="">Selecione um mês</option>
            <option value="janeiro">Janeiro</option>
            <option value="fevereiro">Fevereiro</option>
            <option value="marco">Março</option>
            <option value="abril">Abril</option>
            <option value="maio">Maio</option>
            <option value="junho">Junho</option>
            <option value="julho">Julho</option>
            <option value="agosto">Agosto</option>
            <option value="setembro">Setembro</option>
            <option value="outubro">Outubro</option>
            <option value="novembro">Novembro</option>
            <option value="dezembro">Dezembro</option>
          </select>
        </div>

        <div className="consulta">
          <input
            placeholder="Insira a frota"
            value={frota}
            onChange={(event) => setFrota(event.target.value)}
          />

          <button onClick={consultarFrota} disabled={loading}>
            {loading ? "Consultando..." : "Consultar"}
          </button>
        </div>

        {loading && (
          <div className="carregando">
            <span className="spinner"></span>
            <span>Aguarde, consultando os dados da frota...</span>
          </div>
        )}

        {message && <p className="mensagem">{message}</p>}

        {dados && (
          <div className="tabela-container">
            <table>
              <thead>
                <tr>
                  <th>Frota</th>
                  <th>Placa</th>
                  <th>Marca / Modelo</th>
                  <th>Data KM</th>
                  <th>KM Atual</th>
                  <th>Dias</th>
                  <th>Data Prevista Preventiva</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{formatarValor(dados.frota)}</td>
                  <td>{formatarValor(dados.placa)}</td>
                  <td>{formatarValor(dados.marcaModelo)}</td>
                  <td>{formatarValor(dados.dataKm)}</td>
                  <td>{formatarValor(dados.kmAtual)}</td>
                  <td>{formatarValor(dados.dias)}</td>
                  <td>{formatarValor(dados.dataPrevistaPreventiva)}</td>
                  <td>{formatarValor(dados.status)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <footer className="rodape">
        <div className="rodape-conteudo">
          <div className="rodape-identidade">
            <img
              src={minhaLogo}
              alt="Logo Kalebz Dev"
              className="rodape-logo"
            />

            <div className="rodape-textos">
              <span className="rodape-legenda">Desenvolvedor</span>
              <h3>
                Kalebz<span className="rodape-destaque">_Dev</span>
              </h3>
              <p>
                Desenvolvendo soluções digitais com tecnologia,
                criatividade e dedicação.
              </p>
            </div>
          </div>

          <div className="rodape-divisor"></div>

          <div className="rodape-final">
            <span>© {new Date().getFullYear()} Kalebz_Dev</span>
            <span className="rodape-assinatura">08/10/2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Frota;
