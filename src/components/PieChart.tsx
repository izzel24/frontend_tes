import { Cell, Legend, Pie, PieChart,Tooltip } from "recharts";
import type { PopulationData } from "../App";



type PieChartProps = {
    data: PopulationData[]
}



export default function ChartPie({ data }: PieChartProps) {

    const colors: string[] = []

    data.map((_, index) => {
        return colors.push(`hsl(${(index * 137.5) % 360}, 100%, 60%)`)
    })

    return (
        <PieChart width={"100%"} height={400} responsive margin={
            {
                top: 5,
                right: 20,
                left: 5,
                bottom: 5
            }
        }>
            <Pie
                data={data}
                dataKey={"population"}
                label
                labelLine
                cx={"50%"}
                cy={"50%"}
                outerRadius="70%"
                startAngle={-270}
                endAngle={-630}
            >
                {data.map((_, index) => (
                    <Cell
                        key={index}
                        fill={colors[index]}
                    />
                ))}
            </Pie>
            <Legend iconType="none" formatter={(value, entry) => (
                <div className="gap-2 flex items-center">
                    <span style={{ backgroundColor: entry.color, height: "1vw", width: "1vw", display: "inline-block" }} />
                    <span style={{ color: entry.color }} >{value}</span>
                </div>
            )} />
            <Tooltip />
        </PieChart>
    )
}
