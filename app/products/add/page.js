'use client'

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddNewProduct() {
    const router = useRouter()
    const [formData,setFormData] = useState({
        name:"",
        category:"",
        prise:"",
        quantity:"",
        minLimit:"",
    })

    const submit = async (e)=>{
        e.preventDefault()

        const res = await fetch('/api/products',{
            method:"POST",
            headers:{'Content-Type': 'application/json' },
            body:JSON.stringify({
                ...formData,
                price:Number(formData.prise),
                quantity:Number(formData.quantity),
                minLimit:Number(formData.minLimit)
            })
        })
        if(res.ok){
            alert("Product Added Successfully!")
            router.push('/products')
        }
    }

    return (
        <div className="min-h-screen bg-white p-8">
            <div className="max-w-4xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-2xl border border-gray-100">
                <h1 className="text-2xl font-bold text-gray-800 mb-6 border-right-4 border-blue-600 pr-3">
                    Add New Product
                </h1>

                <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-700 font-semibold">Product Name</label>
                        <input
                            type="text" required
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            placeholder="example: Laptop Dell"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-700 font-semibold">Product Category</label>
                        <select
                                required
                                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                                onChange={(e) => setFormData({...formData, category: e.target.value})}
                            >
                                <option value="">Choose Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Furniture">Furniture</option>
                                <option value="Tools">Tools</option>
                            </select>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-700 font-semibold">Product Quantity</label>
                        <input
                            type="number" required
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                            onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-700 font-semibold">Product Price</label>
                        <input
                            type="number" required
                            className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900"
                            onChange={(e) => setFormData({...formData, prise: e.target.value})}
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-gray-700 font-semibold">Product minLimt</label>
                        <input
                            type="number" required
                            className="p-3 border border-red-200 rounded-lg focus:ring-2 focus:ring-red-400 outline-none text-gray-900"
                            onChange={(e) => setFormData({...formData, minLimit: e.target.value})}
                            placeholder="The minimum amount the product can reach"
                        />
                    </div>
                    <div className="md:col-span-2 flex gap-4 mt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-200"
                        >
                            Save Product
                        </button>
                        <button
                            type="button"
                            onClick={()=>router.back()}
                            className="px-6 py-3 border border-gray-300 rounded-xl text-gray-600 hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
