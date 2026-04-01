import {
    BarChart,           // Componente principal do gráfico de barras
    Bar,                // Representa as barras do gráfico
    XAxis,              // Eixo horizontal (dias da semana)
    YAxis,              // Eixo vertical (valores: 1k, 2k, etc.)
    CartesianGrid,      // Linhas de fundo (grade do gráfico)
    ResponsiveContainer,// Faz o gráfico se adaptar ao tamanho do container
    Cell,               // Permite estilizar cada barra individualmente
  } from "recharts"
  
  // Dados que serão exibidos no gráfico
  // Cada objeto representa um ponto (uma barra)
  const data = [
    { day: "Mon", value: 1000 },
    { day: "Tue", value: 1500 },
    { day: "Wed", value: 2200 },
    { day: "Thu", value: 2800 },
    { day: "Fri", value: 2000 },
    { day: "Sat", value: 3500 }, // destaque
    { day: "Sun", value: 1800 },
  ]
  
  export default function GraficoEstilizado() {
    return (
      // Container do gráfico
      // tamanho, cor de fundo, espaçamento e borda arredondada
      <div className="w-200 h-72 bg-neutral-900 p-6 rounded-2xl">
  
        {/* Faz o gráfico ocupar 100% do espaço do container */}
        <ResponsiveContainer width="100%" height="100%">
  
          {/* Componente principal do gráfico */}
          {/* barCategoryGap controla o espaço entre as barras */}
          <BarChart data={data} barCategoryGap="35%">
  
            {/* Grade do fundo (linhas horizontais) */}
            {/* vertical={false} remove as linhas verticais */}
            <CartesianGrid
              stroke="#262626"
              vertical={false}
            />
  
            {/* Eixo X (dias da semana) */}
            <XAxis
              dataKey="day"          // qual propriedade do objeto usar (Mon, Tue...)
              axisLine={false}       // remove a linha do eixo
              tickLine={false}       // remove as pequenas marcas
              tick={{ fill: "#6b7280", fontSize: 12 }} // estilo do texto
            />
  
            {/* Eixo Y (valores numéricos) */}
            <YAxis
                dataKey="value"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
  
              // Função que formata os valores exibidos no eixo
              // Ex: 1000 -> 1k
              //tickFormatter={(value) => `${value / 1000}k`}
            />
  
            {/* Barras do gráfico */}
            <Bar
              dataKey="value"                 // qual campo usar como altura da barra
              radius={[999, 999, 999, 999]}  // deixa as barras totalmente arredondadas
              barSize={18}                   // largura da barra
            >
  
              {/* 
                Aqui usamos o método map do JavaScript.
                
                O map percorre um array (no caso, "data") e cria um novo array
                com base em uma transformação que definimos.
                
                Estrutura básica:
                array.map((elemento, indice) => { return algo })
                
                - "elemento" (entry): cada item do array (cada objeto com day e value)
                - "indice" (index): posição no array (0, 1, 2...)
                
                O map SEMPRE retorna um novo array.
                
                No React, usamos isso para gerar vários elementos na tela.
                Aqui estamos criando um <Cell /> para cada item do array.
              */}
              {data.map((entry, index) => (
                
                // Cada Cell representa UMA barra individual
                <Cell
                  key={index} // chave única (necessária no React para listas)
  
                  /*
                    Aqui definimos a cor da barra.
  
                    Condição:
                    - Se o dia for "Sat", pinta de verde
                    - Caso contrário, pinta de cinza
  
                    Isso é um operador ternário:
                    condição ? valor_se_verdadeiro : valor_se_falso
                  */
                  fill={
                    entry.day === "Sat" ? "#84cc16" : "#d4d4d8"  // cinza padrão
                  }
                />
              ))}
  
            </Bar>
  
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }
