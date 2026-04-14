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