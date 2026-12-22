
//src/app/api/revalidate/route.js
import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export async function POST(request) {
  try {
    const secret = process.env.REVALIDATION_SECRET;
    const authorization = request.headers.get("authorization");

    // Check authorization
    if (!secret || authorization !== `Bearer ${secret}`) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const { type } = await request.json();

    // Available cache tags
    const cacheTags = {
      products: ["contentful-products"],
      categories: ["contentful-categories"],
      all: [
        "contentful-products",
        "contentful-categories",
      ],
    };

    const selectedTags = cacheTags[type];

    if (!selectedTags) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid type. Use products, categories, or all.",
        },
        { status: 400 }
      );
    }

    // Revalidate selected cache tags
    selectedTags.forEach((tag) => {
      revalidateTag(tag, "max");
    });

    return NextResponse.json({
      success: true,
      message: "Cache revalidation requested.",
      revalidatedTags: selectedTags,
    });

  } catch (error) {
    console.error("Cache Revalidation Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to revalidate cache.",
      },
      { status: 500 }
    );
  }
}
