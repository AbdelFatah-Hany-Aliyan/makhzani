import { NextResponse } from "next/server";
import clientPromise from "@/lib/dbconnect";
import { ObjectId } from "mongodb";

export async function GET(req) {
    try{
        const {searchParams} = new URL(req.url);
        const id = searchParams.get("id")

        const client = await clientPromise;
        const db = client.db('Makhzani')

        if(id){
            const product = await db.collection('products').findOne({
                _id:new ObjectId(id)
            })
            if(!product){
                return NextResponse.json({message: "Poduct Not Found"},{status:404})
            }
            return NextResponse.json(product)
        }
        const products = await db.collection('products').find({}).toArray()

        return NextResponse.json(products)
    }catch(error){
        console.log({message:error})
    }
}

export async function POST(req) {
    try{
        const data = await req.json()
        const client = await clientPromise
        const db = client.db('Makhzani')

        const result = await db.collection('products').insertOne({
            name:data.name,
            category:data.category,
            prise:data.prise,
            quantity:data.quantity,
            minLimit:data.minLimit
        })

        const newProduct = {
            _id:result.insertedId,
            name:data.name,
            category:data.category,
            prise:data.prise,
            quantity:data.quantity,
            minLimit:data.minLimit
        }

        return NextResponse.json({newProduct,message:"Added Successfully!"})
    }catch(error){
        console.log({message:error})
    }
}

export async function PATCH(req) {
    try{
        const {id,name,category,prise,quantity,minLimit} = await req.json()

        const client = await clientPromise
        const db = client.db('Makhzani')

        const result = await db.collection('products').updateOne(
            {_id: new ObjectId(id)},
            {$set:{name:name,category:category,prise:prise,quantity:quantity,minLimit:minLimit}}
        )

        return NextResponse.json({message:"Updated Successfully!"})
    }catch(error){
        console.log({message:error})
    }
}

export async function DELETE(req) {
    try{
        const {searchParams} = new URL(req.url)
        const id = searchParams.get('id')

        if(!id){
            return NextResponse.json({message:"ID required"} , {status:404})
        }

        const client = await clientPromise
        const db = client.db('Makhzani')

        const result = await db.collection('products').deleteOne({
            _id:new ObjectId(id)
        })

        if(result.deletedCount === 1 ){
            return NextResponse.json({message:"Deleted Successfully"})
        }else{
            return NextResponse.json({message:"We can't delete this product"} , {status:404})
        }
    }catch(error){
        console.log({message:error})
    }
    
}