import { NextResponse } from "next/server";
import { cloudinary, configureCloudinary } from "@/lib/cloudinary";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { image?: string };
    const image = body.image?.trim();

    if (!image || !image.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "A 3D scene image is required." },
        { status: 400 }
      );
    }

    if (!configureCloudinary()) {
      return NextResponse.json(
        { error: "Image upload is not configured." },
        { status: 503 }
      );
    }

    const uploaded = await cloudinary.uploader.upload(image, {
      folder: "luxlayer/planner-3d",
      resource_type: "image",
      format: "jpg",
      transformation: [
        { width: 1600, height: 1200, crop: "limit", quality: "auto:good" },
      ],
    });

    return NextResponse.json({
      url: uploaded.secure_url as string,
    });
  } catch (error) {
    console.error("planner-share upload failed", error);
    return NextResponse.json(
      { error: "Could not upload the 3D view." },
      { status: 500 }
    );
  }
}
