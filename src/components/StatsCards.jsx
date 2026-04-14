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