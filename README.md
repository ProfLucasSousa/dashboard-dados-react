# Aula: Trabalhando com Dados em React com Tailwind

# 1. Objetivo da aula

Nesta aula, a turma irá construir uma aplicação simples em React para trabalhar com dados em formato JSON, exibindo essas informações em:

- tabela
- filtros
- cards de estatísticas
- gráfico

A proposta é montar uma pequena dashboard usando:

- React
- Tailwind CSS
- Recharts

Ao final, a aplicação deverá:

- ler um conjunto de dados
- renderizar uma tabela
- filtrar por nome e curso
- calcular estatísticas
- exibir um gráfico com média por curso

# 2. Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS
- Recharts

# 3. Criando o projeto

Abra o terminal e execute:

```bash
npm create vite@latest dashboard-dados-react
cd dashboard-dados-react
npm install recharts
```

# 4. Estrutura do projeto

Organize a pasta `src` da seguinte forma:

```bash
src/
  components/
    Filters.jsx
    StatsCards.jsx
    DataTable.jsx
    DataChart.jsx
  data/
    alunos.js
  App.jsx
  index.css
```

# 5. Criando o dataset

Crie o arquivo `src/data/alunos.js`:

```js
export const alunos = [
  { id: 1, nome: "Ana Souza", curso: "ADS", nota: 8.5, faltas: 2 },
  { id: 2, nome: "Carlos Lima", curso: "SI", nota: 6.2, faltas: 5 },
  { id: 3, nome: "Juliana Rocha", curso: "ADS", nota: 9.1, faltas: 1 },
  { id: 4, nome: "Marcos Paulo", curso: "CC", nota: 7.0, faltas: 3 },
  { id: 5, nome: "Fernanda Alves", curso: "SI", nota: 5.8, faltas: 7 },
  { id: 6, nome: "Beatriz Costa", curso: "ADS", nota: 7.9, faltas: 0 },
  { id: 7, nome: "Rafael Mendes", curso: "CC", nota: 4.9, faltas: 8 },
  { id: 8, nome: "Camila Nunes", curso: "SI", nota: 8.0, faltas: 2 },
  { id: 9, nome: "João Pedro", curso: "ADS", nota: 6.8, faltas: 4 },
  { id: 10, nome: "Larissa Gomes", curso: "CC", nota: 9.4, faltas: 1 },
  { id: 11, nome: "Thiago Martins", curso: "SI", nota: 7.3, faltas: 3 },
  { id: 12, nome: "Patrícia Melo", curso: "ADS", nota: 5.5, faltas: 6 }
];
```

# 6. Criando o componente principal

Crie o arquivo `src/App.jsx`:

```js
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
```

# 7. Criando o componente de filtros

Crie o arquivo `src/components/Filters.jsx`:

```js
export default function Filters({
  // Texto atual digitado na busca
  busca,
  // Função recebida por props para atualizar a busca no App
  setBusca,
  // Curso atual selecionado
  curso,
  // Função recebida por props para atualizar o curso no App
  setCurso,
  // Lista de cursos usada no select
  cursos,
  // Função recebida por props para limpar os filtros
  limparFiltros,
}) {
  return (
    <section className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row">
        {/* Campo de busca por nome */}
        <input
          type="text"
          placeholder="Buscar aluno pelo nome"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
        />

        {/* Select para filtrar por curso */}
        <select
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-slate-500"
        >
          {cursos.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        {/* Botão para resetar os filtros */}
        <button
          onClick={limparFiltros}
          className="rounded-xl bg-slate-900 px-5 py-3 font-medium text-white transition hover:bg-slate-700"
        >
          Limpar filtros
        </button>
      </div>
    </section>
  );
}
```

# 8. Criando o componente de estatísticas

Crie o arquivo `src/components/StatsCards.jsx`:

```js
export default function StatsCards({
  // Objeto recebido por props com os dados das estatísticas
  estatisticas,
}) {
  return (
    <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* Card com total de alunos */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm text-slate-500">Total de alunos</h2>
        <p className="mt-2 text-3xl font-bold">{estatisticas.total}</p>
      </div>

      {/* Card com média geral */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm text-slate-500">Média geral</h2>
        <p className="mt-2 text-3xl font-bold">{estatisticas.media}</p>
      </div>

      {/* Card com maior nota */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm text-slate-500">Maior nota</h2>
        <p className="mt-2 text-3xl font-bold">{estatisticas.maiorNota}</p>
      </div>

      {/* Card com quantidade de aprovados */}
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm text-slate-500">Aprovados</h2>
        <p className="mt-2 text-3xl font-bold">{estatisticas.aprovados}</p>
      </div>
    </section>
  );
}
```

# 9. Criando o componente da tabela

Crie o arquivo `src/components/DataTable.jsx`:

```js
export default function DataTable({
  // Array recebido por props com os alunos já filtrados
  dados,
}) {
  // Função auxiliar para estilizar o status
  function corStatus(status) {
    if (status === "Aprovado") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Recuperação") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">Tabela de alunos</h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-left">
              <th className="pb-3">Nome</th>
              <th className="pb-3">Curso</th>
              <th className="pb-3">Nota</th>
              <th className="pb-3">Faltas</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {dados.length > 0 ? (
              dados.map((aluno) => (
                <tr key={aluno.id} className="border-b border-slate-100">
                  <td className="py-3">{aluno.nome}</td>
                  <td className="py-3">{aluno.curso}</td>
                  <td className="py-3">{aluno.nota.toFixed(1)}</td>
                  <td className="py-3">{aluno.faltas}</td>
                  <td className="py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-medium ${corStatus(aluno.status)}`}
                    >
                      {aluno.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-6 text-center text-slate-500">
                  Nenhum aluno encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
```

# 10. Criando o componente do gráfico

Crie o arquivo `src/components/DataChart.jsx`:

```js
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function DataChart({
  // Array recebido por props com os dados formatados para o gráfico
  dados,
}) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">Média por curso</h2>

      {/* Container responsivo do gráfico */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={dados}>
            {/* Linhas de fundo do gráfico */}
            <CartesianGrid strokeDasharray="3 3" />

            {/* Eixo horizontal com o nome do curso */}
            <XAxis dataKey="curso" />

            {/* Eixo vertical com notas de 0 a 10 */}
            <YAxis domain={[0, 10]} />

            {/* Tooltip exibido ao passar o mouse */}
            <Tooltip />

            {/* Barras do gráfico com base no campo "media" */}
            <Bar dataKey="media" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
```

# 11. Sequência de desenvolvimento da aula

## Passo 1 — Criar o projeto

Crie o projeto com Vite e instale apenas o `recharts`.

## Passo 2 — Configurar o Tailwind

Faça a configuração do Tailwind no projeto.

## Passo 3 — Organizar a estrutura

Crie a pasta `components` e a pasta `data`.

## Passo 4 — Criar o dataset

Adicione o arquivo `alunos.js` com o array de objetos.

## Passo 5 — Montar o App

No `App.jsx`, crie:

- os estados
- o tratamento dos dados
- o filtro
- as estatísticas
- os dados do gráfico

## Passo 6 — Criar o componente de filtros

Monte os campos:

- input de busca
- select de curso
- botão de limpar

## Passo 7 — Criar os cards

Exiba:

- total de alunos
- média geral
- maior nota
- aprovados

## Passo 8 — Criar a tabela

Liste os alunos usando `map()`.

## Passo 9 — Criar o gráfico

Mostre a média por curso com BarChart.

## Passo 10 — Finalizar o visual

Aplique as classes do Tailwind para organizar a interface.

# 12. Conceitos trabalhados na aula

### JavaScript

- array
- objeto
- `map()`
- `filter()`
- `reduce()`
- `Math.max()`
- `Set`
- spread operator

### React

- componentes
- props
- useState
- useMemo
- renderização dinâmica

### Estilização

- Tailwind CSS
- classes utilitárias
- layout responsivo

# 13. Resultado esperado

Ao final da aula, a aplicação deverá permitir:

- visualizar os alunos em tabela
- buscar por nome
- filtrar por curso
- limpar filtros
- ver estatísticas atualizadas
- visualizar o gráfico com média por curso