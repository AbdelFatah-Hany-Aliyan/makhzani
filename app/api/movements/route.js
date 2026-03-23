import { ObjectId } from "mongodb";
import clientPromise from "@/lib/dbconnect";
import { NextResponse } from "next/server";



export async function POST(req) {
    try{
        const {productId,amount,type} = await req.json()
        const client = await clientPromise
        const db = client.db('Makhzani')

        const changeValue = type === "IN" ? amount : -amount

        const productUpdate = await db.collection('products').updateOne(
            {_id:new ObjectId(productId)},
            {$inc:{quantity:changeValue}}
        )

        if(productUpdate.matchedCount === 0){
            return NextResponse.json({message:"Product Not Exisists"} , {status:404})
        }

        const movementRecord = await db.collection('movements').insertOne({
            productId:new ObjectId(productId),
            amount: amount,
            type:type,
            date:new Date()
        })

        return NextResponse.json({message:"Movement Recorded and Product Updated Successfully!"})
    }catch(error){
        console.log({message:error})
    }
}


export async function GET(req) {
    try{
        const client = await clientPromise;
        const db = client.db('Makhzani')

        const history = await db.collection('movements').aggregate([
            {
                $lookup:{
                    from:'products',
                    localField:'productId',
                    foreignField:'_id',
                    as:'productDetails'
                }
            },
            {$unwind:"$productDetails"},
            {$sort:{date:-1}}
        ]).toArray()

        return NextResponse.json(history)
    }catch(error){
        console.log({message:error})
    }
}

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const secretKey = searchParams.get("key");

        // كلمة سر بسيطة عشان الأمان (غيرها للي بدك إياه)
        const MY_SECRET = "AbuHany2026"; 

        if (secretKey !== MY_SECRET) {
            return NextResponse.json({ message: "غير مصرح لك بالدخول يا صديقي!" }, { status: 401 });
        }

        const client = await clientPromise;
        const db = client.db('Makhzani');

        // حذف كل السجلات في مجموعة الـ movements
        const result = await db.collection('movements').deleteMany({});

        return NextResponse.json({ 
            message: "تم تنظيف السجل بالكامل بنجاح!",
            deletedCount: result.deletedCount 
        });

    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
