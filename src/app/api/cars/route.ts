import { db } from "@/lib/db"; // db hatasını çözer
import { NextResponse } from "next/server"; // NextResponse hatasını çözer

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, brand, image, year, transmission, fuel, priceTiers } = body;

    // Veritabanına kayıt işlemi
    const car = await db.car.create({
      data: {
        name,
        brand,
        image,
        year,
        transmission,
        fuel,
        priceTiers, // JSON kademeli fiyatlandırma
      },
    });

    return NextResponse.json(car);
  } catch (error) {
    console.error("[CARS_POST_ERROR]", error);
    return new NextResponse("Veritabanı hatası", { status: 500 });
  }
}

export async function GET() {
  try {
    const cars = await db.car.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(cars);
  } catch (error) {
    console.error("[CARS_GET_ERROR]", error);
    return new NextResponse("Veriler alınamadı", { status: 500 });
  }
}