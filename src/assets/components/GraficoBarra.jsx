import React from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function GraficoBarra() {
    const data = [{
        nome: "checkin concluido", checkin: 200
    }, {
        nome: "Checkin nao concluido", checkin: 20
    }]
  return (
    <div className="w-1/2 h-80 bg-white p-4 rounded shadow-2xl">
    <ResponsiveContainer width="50%">
      <BarChart data={data} barCategoryGap="35%">
        <XAxis dataKey="nome" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="checkin" fill="#10b981" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);
  
}

export default GraficoBarra