'use client'

import Link from "next/link";
import { useEffect, useState } from "react";


export default function MovementsHistory() {

    const [history,setHistory] = useState([])
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        fetch('/api/movements')
        .then(res => res.json())
        .then(data =>{
            setHistory(data)
            setLoading(false)
        })
    }, [])

    if(loading) return <div className="p-10 text-center text-gray-600">Loading Page</div>
    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">Products Movements History</h1>
                    <Link href="/products" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition" >Dashboard</Link>
                </div>
                <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
                    <table className="w-full text-right border-collapse">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="p-4 text-center">Time & Date</th>
                                <th className="p-4 text-center">Product</th>
                                <th className="p-4 text-center">Movement type</th>
                                <th className="p-4 text-center">Quantity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                history.length > 0 ? history.map((movement)=>(
                                    <tr key={movement._id} className="hover:bg-gray-50 border-b transition">
                                        <td className="p-4 text-gray-500 text-center">
                                            {new Date(movement.date).toLocaleString('ar-EG')}</td>
                                        <td className="p-4 font-bold text-gray-800 text-center">
                                            {movement.productDetails?.name}</td>
                                        <td className="p-4 text-center">
                                            {movement.type === 'IN'?(
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                                                Incoming
                                            </span>
                                        ):(
                                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">
                                                Outgoing
                                            </span>
                                        )}

                                        </td>
                                        <td className={`p-4 font-bold text-center ${movement.type === 'IN' ? 'text-green-600' : 'text-red-600'}`}>
                                            {movement.type === 'IN' ? `+${movement.amount}` : `-${movement.amount}`}</td>
                                    </tr>
                                )):(
                                    <td colSpan="4" className="p-10 text-center text-gray-400">There Is No Movements Yet</td>
                                )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
