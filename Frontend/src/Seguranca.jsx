import { useState } from "react";
import "./App.css";
import minhaLogo from "./assets/minha_logo.png";
import logoHorizonte from "./assets/images.jpg";

function Seguranca() {
  const [matricula, setMatricula] = useState("");
  const [dados, setDados] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [mes, setMes] = useState("");

  const MATRICULA_REGEX = /^[0-9]{3,20}$/;

  const cores = [
    { nome: "Verde", faixa: "0,000 – 10,009", cor: "#22c55e" },
    { nome: "Amarelo", faixa: "10,010 – 20,009", cor: "#eab308" },
    { nome: "Laranja", faixa: "20,010 – 30,009", cor: "#f97316" },
    { nome: "Vermelho", faixa: "30,010 – 40,009", cor: "#ef4444" },
    { nome: "Roxo", faixa: "Acima de 40,009", cor: "#9333ea" }
  ];

  function classificarCor(pontos) {
    const valor = Number(pontos);

    if (!Number.isFinite(valor) || valor < 0) return null;

    if (valor <= 10.009) return { nome: "Verde", cor: "#22c55e" };
    if (valor <= 20.009) return { nome: "Amarelo", cor: "#eab308" };
    if (valor <= 30.009) return { nome: "Laranja", cor: "#f97316" };
    if (valor <= 40.009) return { nome: "Vermelho", cor: "#ef4444" };

    return { nome: "Roxo", cor: "#9333ea" };
  }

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
        "https://horizonte-api-consulta-001-admin1234.onrender.com/seguranca",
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
        setMessage(data.message || "Erro ao consultar segurança");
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

  const formatarValor = (valor) => {
    if (typeof valor === "number") {
      return valor.toLocaleString("pt-BR");
    }

    return valor ?? "-";
  };

  const pontos = dados?.pontos ?? dados?.pontuacao;
  const classificacao = dados ? classificarCor(pontos) : null;

  return (
    <div className="pagina">

      <div className="container">

        <div className="cabecalho">

          <div className="horizonte">
            <img src={logoHorizonte} alt="Logo Horizonte" />
          </div>

          <h1>Consulte seu Prontuario</h1>
          
          <p>
            Digite sua matrícula para consultar suas informações.
          </p>

          {/* LEGENDA DE CLASSIFICAÇÃO */}

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            margin: "20px 0",
            padding: "18px",
            background: "#f8fafc",
            borderRadius: "12px"
          }}>

            {cores.map((item) => (
              <div
                key={item.nome}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 14px",
                  background: "#ffffff",
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0"
                }}
              >

                <span style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  backgroundColor: item.cor,
                  display: "inline-block"
                }} />

                <div>
                  <strong style={{ display: "block" }}>
                    {item.nome}
                  </strong>

                  <small>{item.faixa}</small>
                </div>

              </div>
            ))}

          </div>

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
                  {Object.keys(dados).map((campo) => (
                    <th key={campo}>
                      {campo}
                    </th>
                  ))}

                  <th>COR</th>
                </tr>
              </thead>

              <tbody>
                <tr>

                  {Object.entries(dados).map(([campo, valor]) => (
                    <td key={campo}>
                      {formatarValor(valor)}
                    </td>
                  ))}

                  <td>
                    {classificacao ? (
                      <span style={{
                        display: "inline-block",
                        padding: "7px 16px",
                        borderRadius: "20px",
                        backgroundColor: classificacao.cor,
                        color: "#ffffff",
                        fontWeight: "bold",
                        fontSize: "13px"
                      }}>
                        {classificacao.nome.toUpperCase()}
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>

                </tr>
              </tbody>

            </table>
            <p>ㅤㅤㅤOBS: _id é uma informação irrelevante, nao se preocupe</p>            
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

export default Seguranca;