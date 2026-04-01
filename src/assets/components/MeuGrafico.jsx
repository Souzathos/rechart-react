import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function MeuGrafico() {  

    const dados = [
      { nome: "Jan", vendas: 400 },
      { nome: "Fev", vendas: 300 },
      { nome: "Mar", vendas: 600 },
      { nome: "Abr", vendas: 200 },
      { nome: "Mai", vendas: 800 },
    ];
  
    return (
      <div className="w-full h-80 bg-white p-4 rounded shadow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dados}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nome" />
            <YAxis />
            <Tooltip />
            <Line dataKey="vendas" stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }
  