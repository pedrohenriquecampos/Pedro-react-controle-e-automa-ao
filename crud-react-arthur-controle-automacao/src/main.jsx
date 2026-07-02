import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const projetosIniciais = [
  {
    id: 1,
    nome: "Controle de Nível",
    area: "Processos Industriais",
    componente: "Sensor ultrassônico",
    status: "Em andamento"
  },
  {
    id: 2,
    nome: "Braço Robótico",
    area: "Robótica",
    componente: "Servo motor",
    status: "Concluído"
  }
];

function App() {
  const [projetos, setProjetos] = useState(projetosIniciais);
  const [editandoId, setEditandoId] = useState(null);
  const [formulario, setFormulario] = useState({
    nome: "",
    area: "",
    componente: "",
    status: "Em andamento"
  });

  function alterarCampo(evento) {
    const { name, value } = evento.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  }

  function salvarProjeto(evento) {
    evento.preventDefault();

    if (!formulario.nome || !formulario.area || !formulario.componente) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    if (editandoId) {
      const projetosAtualizados = projetos.map((projeto) => {
        if (projeto.id === editandoId) {
          return {
            ...projeto,
            ...formulario
          };
        }

        return projeto;
      });

      setProjetos(projetosAtualizados);
      setEditandoId(null);
    } else {
      const novoProjeto = {
        id: Date.now(),
        ...formulario
      };

      setProjetos([...projetos, novoProjeto]);
    }

    limparFormulario();
  }

  function editarProjeto(projeto) {
    setEditandoId(projeto.id);
    setFormulario({
      nome: projeto.nome,
      area: projeto.area,
      componente: projeto.componente,
      status: projeto.status
    });
  }

  function excluirProjeto(id) {
    const confirmar = confirm("Deseja excluir este projeto?");

    if (confirmar) {
      const projetosFiltrados = projetos.filter((projeto) => projeto.id !== id);
      setProjetos(projetosFiltrados);
    }
  }

  function limparFormulario() {
    setFormulario({
      nome: "",
      area: "",
      componente: "",
      status: "Em andamento"
    });
    setEditandoId(null);
  }

  return (
    <main className="pagina">
      <section className="topo">
        <p className="etiqueta">PEDRO</p>
        <h1>Arthur Silvério - Engenharia de Controle e Automação</h1>
        <p>
          Sistema simples para cadastrar, listar, editar e excluir projetos da área de controle,
          automação, robótica e instrumentação.
        </p>
      </section>

      <section className="conteudo">
        <form className="formulario" onSubmit={salvarProjeto}>
          <h2>{editandoId ? "Editar projeto" : "Cadastrar projeto"}</h2>

          <label>
            Nome do projeto
            <input
              type="text"
              name="nome"
              value={formulario.nome}
              onChange={alterarCampo}
              placeholder="Ex: Semáforo inteligente"
            />
          </label>

          <label>
            Área
            <input
              type="text"
              name="area"
              value={formulario.area}
              onChange={alterarCampo}
              placeholder="Ex: Automação industrial"
            />
          </label>

          <label>
            Componente principal
            <input
              type="text"
              name="componente"
              value={formulario.componente}
              onChange={alterarCampo}
              placeholder="Ex: CLP, sensor, motor, FPGA"
            />
          </label>

          <label>
            Status
            <select name="status" value={formulario.status} onChange={alterarCampo}>
              <option>Em andamento</option>
              <option>Concluído</option>
              <option>Pausado</option>
            </select>
          </label>

          <div className="botoesFormulario">
            <button type="submit">{editandoId ? "Salvar edição" : "Cadastrar"}</button>
            <button type="button" className="secundario" onClick={limparFormulario}>
              Limpar
            </button>
          </div>
        </form>

        <section className="lista">
          <div className="cabecalhoLista">
            <h2>Projetos cadastrados</h2>
            <span>{projetos.length} registros</span>
          </div>

          {projetos.length === 0 ? (
            <p className="vazio">Nenhum projeto cadastrado.</p>
          ) : (
            projetos.map((projeto) => (
              <article className="card" key={projeto.id}>
                <div>
                  <h3>{projeto.nome}</h3>
                  <p><strong>Área:</strong> {projeto.area}</p>
                  <p><strong>Componente:</strong> {projeto.componente}</p>
                  <span className="status">{projeto.status}</span>
                </div>

                <div className="acoes">
                  <button onClick={() => editarProjeto(projeto)}>Editar</button>
                  <button className="perigo" onClick={() => excluirProjeto(projeto.id)}>
                    Excluir
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
