import React, { useEffect, useState } from 'react'

type DateRangeType = {
    years: string[],
    from: number | null,
    setFrom: React.Dispatch<React.SetStateAction<number | null>>,
    to: number | null,
    setTo: React.Dispatch<React.SetStateAction<number | null>>,
}

export default function DateRange({ years, from, setFrom, to, setTo }: DateRangeType) {

   
    const [fromSelected, setFromSelected] = useState<boolean>(false)

    useEffect(() => {
        if (years.length > 0 && from === null && to === null) {
            setFrom(Number(years[0]))
            setTo(Number(years[years.length - 1]))
        }
    }, [years])

    const handleClick = (value: number) => {

        if (!fromSelected) {
            setFrom(value)
            setFromSelected(prev => !prev)
            setTo(null)
        } else {
            if (from && value < from) {
                setFrom(value)
                return
            }
            setTo(value)
            setFromSelected(prev => !prev)
        }

    }

    return (
        <div className='flex p-2 justify-center'>
            <div className='flex flex-wrap p-2 rounded-lg shadow-[0_0_3px_0_rgba(0,0,0,0.25)]'>
                {years && years.map((year, index) => (
                    <button key={index} onClick={() => handleClick(Number(year))} className={`${!to && from === Number(year) ? "bg-gray-400" : from && from <= Number(year) && to && to >= Number(year) ? "bg-gray-400" : "bg-gray-100"} transition-colors ease-in duration-300 p-2`}>
                        {year}
                    </button>
                ))}
            </div>
        </div>
    )
}
