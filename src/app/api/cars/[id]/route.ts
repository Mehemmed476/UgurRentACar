import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await db.car.delete({
      where: { id: params.id }
    });
    return NextResponse.json({ message: "Silindi" });
  } catch (error) {
    return new NextResponse("Error", { status: 500 });
  }
}