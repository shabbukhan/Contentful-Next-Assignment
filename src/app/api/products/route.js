
import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/contentful/services";

export async function GET() {
  try {
    const products = await getAllProducts();

    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });

  } catch (error) {
    console.error("Products API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch products.",
      },
      {
        status: 500,
      }
    );
  }
}
