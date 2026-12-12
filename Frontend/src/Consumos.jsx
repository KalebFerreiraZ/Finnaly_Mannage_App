import { useState } from "react";
import "./App.css";
import minhaLogo from "./assets/minha_logo.png";
import logoHorizonte from "./assets/images.jpg";
import arquivoLUP from "./assets/LUP-de-Conducao.pdf";
import arquivoTreinamento from "./assets/treino_consumo.pdf";
function Consumos() {
  const [matricula, setMatricula] = useState("");
  const [dados, setDados] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [mes, setMes] = useState("");

  const MATRICULA_REGEX = /^[0-9]{3,20}$/;

  async function req() {
    const m = matricula.trim();

    if (!MATRICULA_REGEX.test(m)) {
      setMessage("Matrícula inválida");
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
      const response = await fetch(
        "https://horizonte-api-consulta-001-admin1234.onrender.com/consumos",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            matricula: m,
            mes: mes
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Erro ao consultar consumo");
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

  const formatarNumero = (valor) => {
    return Number(valor || 0).toLocaleString("pt-BR");
  };

  return (
    <div className="pagina">

      <div className="container">
       
        <div className="cabecalho">

          <div className="horizonte">
            <img src={logoHorizonte} alt="Logo Horizonte" />
          </div>
            


<nav className="menu-superior">

  <a
    href={arquivoLUP}
    download="LUP-de-Conducao.pdf"
    className="menu-download"
  >
    <span>↓</span>
    Baixar LUP
  </a>

  <a
    href={arquivoTreinamento}
    download="treino_consumo.pdf"
    className="menu-download"
  >
    <span>↓</span>
    Baixar Treinamento de Consumo
  </a>

</nav>


          <h1>Consulte a sua Media</h1>

          <p>
            Digite sua matrícula para consultar suas informações.
          </p>

        </div>

        <div className="seletor-mes">

          <label htmlFor="mes">Selecione o mês:</label>

          <select
            id="mes"
            value={mes}
            onChange={(e) => setMes(e.target.value)}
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
            placeholder="Insira sua matrícula"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
          />

          <button onClick={req} disabled={loading}>
            {loading ? "Consultando..." : "Consultar"}
          </button>

        </div>

        {loading && (
          <div className="carregando">
            <span className="spinner"></span>
            <span>Aguarde, consultando seus dados...</span>
          </div>
        )}

        {message && (
          <p className="mensagem">
            {message}
          </p>
        )}

        {dados && (

          <div className="tabela-container">

            <table>

              <thead>
                <tr>
                  <th>Matrícula</th>
                  <th>Nome</th>
                  <th>KM Rodado</th>
                  <th>Média Apurada</th>
                  <th>Operação</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>{dados.matricula}</td>
                  <td>{dados.nome}</td>
                  <td>{formatarNumero(dados.kmRodado)}</td>
                  <td>{dados.mediaApurada ?? 0}</td>
                  <td>{dados.operacao}</td>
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

              <span className="rodape-legenda">
                Desenvolvedor
              </span>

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

            <span>
              © {new Date().getFullYear()} Kalebz_Dev
            </span>

            <span className="rodape-assinatura">
              08/10/2026
            </span>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Consumos;