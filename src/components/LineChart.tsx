import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts'
import type { PopulationData } from '../App'


type LineChartProps = {
    data: PopulationData[]
}


export default function ChartLine({ data }: LineChartProps) {

    return (
        <LineChart
            layout='horizontal'
            width={"100%"}
            height={400}
            data={data}
            responsive
            margin={{
                top: 5,
                right: 20,
                left: 5,
                bottom: 5
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={"name"} width={"auto"} />
            <YAxis dataKey={"population"} width={'auto'} tickFormatter={(value) => `${value.toLocaleString("id-ID")}`} domain={['dataMin - 1000000', 'dataMax + 1000000']} />
            <Tooltip />
            <Legend formatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)} />
            <CartesianGrid stroke="#f5f5f5" />
            <Line type="monotone" dataKey="population" stroke="#ff7300" />
        </LineChart>
    )
}
