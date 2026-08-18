import { NextResponse } from "next/server";
import { requireUser } from "@/lib/requireUser";
import Product from "@/models/Product";

export async function GET() {
  const { error } = await requireUser();
  if (error) return error;

  const products = await Product.find().limit(100);
  return NextResponse.json(products);
}
