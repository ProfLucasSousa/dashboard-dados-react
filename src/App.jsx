import { useMemo, useState } from "react";
import { alunos } from "./data/alunos";
import Filters from "./components/Filters";
import StatsCards from "./components/StatsCards";
import DataTable from "./components/DataTable";
import DataChart from "./components/DataChart";

export default function App() {
  // Estado para guardar o texto digitado no campo de busca
  const [busca, setBusca] = useState("");

  // Estado para guardar o curso selecionado no select
  const [curso, setCurso] = useState("Todos");

  // Aqui criamos um novo array com a propriedade "status"
  // Isso evita mexer diretamente no dataset original
  const dadosTratados = alunos.map((aluno) => {
    let status = "Reprovado";

    // Regra para definir o status com base na nota
    if (aluno.nota >= 7) {
      status = "Aprovado";
    } else if (aluno.nota >= 5) {
      status = "Recuperação";
    }

    // Retornamos um novo objeto com todos os dados antigos
    // e o novo campo "status"
    return { ...aluno, status };
  });

  // Aqui filtramos os dados conforme o texto digitado e o curso escolhido
  const dadosFiltrados = useMemo(() => {
    return dadosTratados.filter((aluno) => {
      // Verifica se o nome do aluno inclui o texto digitado
      const nomeMatch = aluno.nome.toLowerCase().includes(busca.toLowerCase());

      // Se o curso for "Todos", aceita qualquer curso
      // Caso contrário, compara com o curso do aluno
      const cursoMatch = curso === "Todos" || aluno.curso === curso;

      // O aluno só aparece se passar nos dois filtros
      return nomeMatch && cursoMatch;
    });
  }, [busca, curso]);

  // Lista de cursos para preencher o select
  // O Set remove valores repetidos
  const cursos = ["Todos", ...new Set(alunos.map((aluno) => aluno.curso))];

  // Estatísticas calculadas a partir dos dados filtrados
  const estatisticas = useMemo(() => {
    // Quantidade total de alunos visíveis
    const total = dadosFiltrados.length;

    // Soma de todas as notas
    const somaNotas = dadosFiltrados.reduce((acc, aluno) => acc + aluno.nota, 0);

    // Média geral
    const media = total ? (somaNotas / total).toFixed(2) : "0.00";

    // Maior nota
    const maiorNota = total
      ? Math.max(...dadosFiltrados.map((aluno) => aluno.nota)).toFixed(1)
      : "0.0";

    // Conta quantos estão aprovados
    const aprovados = dadosFiltrados.filter((aluno) => aluno.status === "Aprovado").length;

    return {
      total,
      media,
      maiorNota,
      aprovados,
    };
  }, [dadosFiltrados]);

  // Dados do gráfico
  // Aqui agrupamos os alunos por curso e calculamos a média de cada grupo
  const dadosGrafico = useMemo(() => {
    const agrupados = {};

    dadosFiltrados.forEach((aluno) => {
      // Se o curso ainda não existir no objeto, criamos a estrutura inicial
      if (!agrupados[aluno.curso]) {
        agrupados[aluno.curso] = {
          curso: aluno.curso,
          soma: 0,
          quantidade: 0,
        };
      }

      // Somamos as notas e contamos os alunos do curso
      agrupados[aluno.curso].soma += aluno.nota;
      agrupados[aluno.curso].quantidade += 1;
    });

    // Transformamos o objeto em array
    return Object.values(agrupados).map((item) => ({
      curso: item.curso,
      media: Number((item.soma / item.quantidade).toFixed(2)),
    }));
  }, [dadosFiltrados]);

  // Função para resetar os filtros
  function limparFiltros() {
    setBusca("");
    setCurso("Todos");
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Cabeçalho da página */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard de Dados com React</h1>
          <p className="mt-2 text-slate-600">
            JSON, filtros, estatísticas e gráficos com Tailwind
          </p>
        </header>

        {/* Componente de filtros */}
        <Filters
          // Valor atual do campo de busca
          busca={busca}
          // Função que atualiza o valor da busca
          setBusca={setBusca}
          // Valor atual do curso selecionado
          curso={curso}
          // Função que atualiza o curso selecionado
          setCurso={setCurso}
          // Lista de cursos que será mostrada no select
          cursos={cursos}
          // Função para limpar os filtros
          limparFiltros={limparFiltros}
        />

        {/* Componente com os cards de estatísticas */}
        <StatsCards
          // Objeto com total, média, maior nota e aprovados
          estatisticas={estatisticas}
        />

        {/* Área principal com tabela e gráfico */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DataTable
            // Array já filtrado para ser exibido na tabela
            dados={dadosFiltrados}
          />

          <DataChart
            // Array com médias por curso para alimentar o gráfico
            dados={dadosGrafico}
          />
        </div>
      </div>
    </div>
  );
}