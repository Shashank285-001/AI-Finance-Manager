import { useEffect, useState } from "react"
import { getInsights } from "../../api/insight"

export default function AIInsights(){

    const [insights,setInsights] = useState([])

    useEffect(()=>{
        fetchInsights()
    },[])

    const fetchInsights = async ()=>{
        try{

            const data = await getInsights()

            setInsights(data)

        }catch(err){
            console.log("Insight error:",err)
        }
    }

    return(

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

            <h2 className="text-lg font-semibold mb-4">
                AI Insights
            </h2>

            {insights.length === 0 ? (
                <p className="text-gray-400">No insights available</p>
            ) : (
                <ul className="space-y-2">
                    {insights.map((item,index)=>(
                        <li key={index} className="text-yellow-400 text-sm">
                            {item}
                        </li>
                    ))}
                </ul>
            )}

        </div>

    )

}