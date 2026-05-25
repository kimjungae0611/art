import { NextRequest, NextResponse } from "next/server";
import OpenAI, { toFile } from "openai";
import { getArtistStyle } from "@/lib/artists";

export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

type ImageQuality = "low" | "medium" | "high";

function getImageQuality(): ImageQuality {
  const quality = process.env.IMAGE_QUALITY;
  if (quality === "low" || quality === "medium" || quality === "high") {
    return quality;
  }
  return "medium";
}

export async function POST(request: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "선생님 설정이 필요해요. OPENAI_API_KEY가 아직 등록되지 않았습니다." },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const styleId = String(formData.get("styleId") ?? "");
    const image = formData.get("image");
    const style = getArtistStyle(styleId);

    if (!style) {
      return NextResponse.json({ error: "선택한 화풍을 찾을 수 없어요." }, { status: 400 });
    }

    if (!(image instanceof File)) {
      return NextResponse.json({ error: "그림 파일을 다시 올려주세요." }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(image.type)) {
      return NextResponse.json(
        { error: "PNG, JPG, WebP 그림 파일만 사용할 수 있어요." },
        { status: 400 }
      );
    }

    if (image.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "그림 파일은 10MB보다 작아야 해요." },
        { status: 400 }
      );
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const imageBuffer = Buffer.from(await image.arrayBuffer());
    const upload = await toFile(imageBuffer, image.name || "student-drawing.png", {
      type: image.type
    });

    const response = await client.images.edit({
      model: process.env.IMAGE_MODEL || "gpt-image-1.5",
      image: upload,
      prompt: [
        style.apiPrompt,
        "For real photos and portraits, keep the visible person recognizable and preserve the original facial expression, hairstyle, clothing, pose, and framing.",
        "Apply an age-appropriate classroom art style only; do not make the person older, younger, glamorous, romantic, scary, sexualized, or realistic in a different identity.",
        "For children's photos, create a wholesome illustrated or painted version suitable for an elementary school art class.",
        "Do not add text, signatures, watermarks, logos, or brand marks.",
        "Make the final image suitable for elementary school art class."
      ].join(" "),
      n: 1,
      size: "1024x1024",
      quality: getImageQuality()
    });

    const imageBase64 = response.data?.[0]?.b64_json;

    if (!imageBase64) {
      return NextResponse.json(
        { error: "완성된 이미지를 받지 못했어요. 다시 시도해 주세요." },
        { status: 502 }
      );
    }

    return NextResponse.json({ image: imageBase64, style: style.nameKo });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "이미지 변환 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요." },
      { status: 500 }
    );
  }
}
