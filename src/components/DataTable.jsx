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