import './App.css'
import { useEffect, useState } from 'react'
import { axiosInstance } from './lib/axios'
import ChartLine from './components/LineChart'
import ChartPie from './components/PieChart'
import DateRange from './components/DateRange'


export type PopulationData = {
  name: string,
  population: number
}

type FetchData =
  {
    indicator: {
      id: string,
      value: string
    },
    country: {
      id: string,
      value: string
    },
    countryiso3code: string,
    date: string,
    value: number,
    unit: string,
    obs_status: string,
    decimal: number
  }


function App() {

  const [data, setData] = useState<PopulationData[]>([])
  const [years, setYears] = useState<string[]>([])
  const [from, setFrom] = useState<number | null>(null)
  const [to, setTo] = useState<number | null>(null)

  console.log(from)
  console.log(to)

  const filteredData =
    from !== null && to !== null
      ? data.filter((dat) => (
        Number(dat.name) >= from && Number(dat.name) <= to
      ))
      : data

  useEffect(() => {

    const fetch = async () => {

      const res = await axiosInstance.get('country/US/indicator/SP.POP.TOTL?date=2012:2016&format=json')

      const data: FetchData[] = res.data[1]
      console.log(data)
      data.sort((a, b) => Number(a.date) - Number(b.date))
      setData(data.map((dat) => ({ name: dat.date, population: dat.value })))
      setYears(data.map((dat) => (dat.date)))
    }

    fetch()
  }, [])

  return (
    <>
      <DateRange years={years} from={from} setFrom={setFrom} to={to} setTo={setTo} />
      <div className='flex gap-2 flex-col sm:flex-row px-2'>
        <div className='p-2 flex flex-col gap-2 w-full items-center rounded-xl shadow-[0_0_3px_0_rgba(0,0,0,0.25)]'>
          <h1 className='text-2xl font-bold'>Line Chart</h1>
          <ChartLine data={filteredData} />
        </div>
        <div className='p-2 flex flex-col gap-2 w-full items-center rounded-xl shadow-[0_0_3px_0_rgba(0,0,0,0.25)]'>
          <h1 className='text-2xl font-bold'>Pie Chart</h1>
          <ChartPie data={filteredData} />
        </div>
      </div>

    </>
  )
}

export default App
