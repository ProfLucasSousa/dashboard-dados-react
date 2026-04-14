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