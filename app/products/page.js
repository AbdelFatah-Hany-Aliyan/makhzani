'use client'

import Link from "next/link"
import { useEffect, useState } from "react"

export default function DashboardPage(){

    const [products,setProducts] = useState([])
    const [isLoading,setIsLoading] = useState(true)
    const [selectedProduct,setSelectedProduct] = useState(null)
    const [moveAmount,setMoveAmount] = useState('')
    const [moveType,setMoveType] = useState('IN')

    useEffect(()=>{
        fetch('/api/products')
        .then(res => res.json())
        .then(data => {
            setProducts(data)
            setIsLoading(false)
        });
    }, [])

    const deleteProduct = async (id)=>{
        if(confirm('Are you sure you want to permanently delete this product?')){
            const res = await fetch(`/api/products?id=${id}`,{
                method:"DELETE"
            })
            if(res.ok){
                setProducts(products.filter(p => p._id !== id))
            }
        }
    }

    const movementSubmit = async ()=>{
        if(!moveAmount || moveAmount <= 0) return alert('Please Enter ')

        const res = await fetch('/api/movements',{
            method:"POST",
            body:JSON.stringify({
                productId:selectedProduct._id,
                amount:Number(moveAmount),
                type:moveType
            })
        })

        if(res.ok){
            const updatedProduct = products.map(p=>{
                if(p._id === selectedProduct._id){
                    const change = moveType === 'IN' ? Number(moveAmount) : -Number(moveAmount)
                    return{ ...p, quantity: p.quantity + change }
                }
                return p;
            })
            setProducts(updatedProduct)
            setSelectedProduct(null)
            setMoveAmount('')
            setMoveType('IN')
            alert("Product Updated Successfully!")
        }
    }

    if(isLoading) return(<div className="p-8 bg-gray-50 min-h-screen font-bold text-gray-800 text-center">Products Is Loading</div>)

    return(
        <div className="p-8 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Product Dashboard</h1>
                <Link href={"/products/add"} className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                    Add New Product
                </Link>
                <Link href="/products/movements" className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900 transition flex items-center gap-2">
                    Movements History
                </Link>
            </div>

            <div className="bg-white shadow-md rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4 text-gray-800 font-bold border-b">Product Name</th>
                            <th className="p-4 text-gray-800 font-bold border-b">Category</th>
                            <th className="p-4 text-gray-800 font-bold border-b">Price</th>
                            <th className="p-4 text-gray-800 font-bold border-b">Quantity</th>
                            <th className="p-4 text-gray-800 font-bold border-b text-center">Status</th>
                            <th className="p-4 text-gray-800 font-bold border-b text-center">Operation</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products.length>0 ? products.map((product)=>{
                                if(!product) return null;
                                const isLow = product.quantity <= product.minLimit
                                return(
                                    <tr key={product._id} className="hover:bg-gray-50 transition">
                                        <td className="p-4 text-gray-900 font-medium">{product.name}</td>
                                        <td className="p-4 text-gray-600">{product.category}</td>
                                        <td className="p-4 text-gray-900 font-semibold">{product.prise} $</td>
                                        <td className={`p-4 border-b font-bold ${isLow ? 'text-red-600' : 'text-green-600'}`}>
                                            {product.quantity}
                                        </td>
                                        <td className="p-4 border-b text-center">
                                            { isLow ?(
                                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                                                    Low Quantity
                                                </span>
                                            ):(
                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                                    Quantity Accepted
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 flex gap-2 justify-center">
                                            <button
                                                onClick={()=>{setSelectedProduct(product)}}
                                                className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
                                                title="Record Movment">
                                                    Mevement
                                            </button>
                                            <button
                                                onClick={()=>{deleteProduct(product._id)}}
                                                className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition"
                                                title="Delete Product"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                )
                            }):(
                                <tr>
                                    <td colSpan="5" className="p-10 text-center text-gray-500">
                                        There Is No Products
                                    </td>
                                </tr>
                            )}
                    </tbody>
                </table>
            </div>

            {selectedProduct && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-300">
                        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
                            Record movment to: <span>{selectedProduct.name}</span>
                        </h2>
                        <div className="space-y-4">

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Movement Type</label>
                                <div className="flex gap-2">
                                    <button
                                        onClick={()=>{setMoveType('IN')}}
                                        className={`flex-1 py-2 rounded-lg font-bold transition ${moveType === 'IN' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                                    >
                                    Incoming
                                </button>
                                <button
                                    onClick={()=>{setMoveType('OUT')}}
                                    className={`flex-1 py-2 rounded-lg font-bold transition ${moveType === 'OUT' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                                >
                                    Outgoing
                                </button>
                                </div>
                            </div>
                        
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Quantity
                            </label>
                            <input
                                type="number" 
                                value={moveAmount}
                                onChange={(e) => setMoveAmount(e.target.value)}
                                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                                placeholder="Enter quantity here"
                            />
                        </div>
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={movementSubmit}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition"
                            >
                                Confirm Operation
                            </button>
                            <button 
                                onClick={() => {
                                    setSelectedProduct(null)
                                    setMoveType('IN')
                                }}
                                className="px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition"
                            >
                                Cancel
                            </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}