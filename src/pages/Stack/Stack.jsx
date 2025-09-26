import { useState } from 'react'
import laravel from "../../assets/images/stack/laravel.png"
import bootstrap from "../../assets/images/stack/bootstrap.png"
import tailwind from "../../assets/images/stack/tailwind.png"
import mysql from "../../assets/images/stack/mysql.png"
import canvasJs from "../../assets/images/stack/canvasJs.png"
import react from "../../assets/images/stack/react.png"
import useEffectOnce from '../../utils/useEffectOnce'

const Stack = () => {

    const stack = [
        laravel,
        bootstrap,
        tailwind,
        mysql,
        canvasJs,
        react,
        laravel,
        bootstrap,
        tailwind,
        mysql,
        canvasJs
    ]

    const [activeStack, setActiveStack] = useState(0)

    useEffectOnce(() => {
      const interval = setInterval(() => {
        setActiveStack((prev) => (prev + 1) % stack.length)
      }, 1000)
      
      return () => clearInterval(interval)
    }, []) 


    
  return (
    <div className="relative w-full py-12 mt-24 flex items-center gap-x-10 justify-center overflow-hidden">
        {stack.map((item, i) => (
            <img key={i} src={item} className={`w-8 md:w-14 lg:w-12 ${i === activeStack ? 'saturate-100' : 'saturate-0' } shrink-0`} />
        ))}
        <div className="pointer-events-none absolute -left-0 top-0 h-full w-full bg-gradient-to-r from-[rgba(38,38,38,.9)] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-full bg-gradient-to-l from-[rgba(38,38,38,.9)] to-transparent z-10" />

    </div>
  )
}

export default Stack