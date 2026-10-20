import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cardName, sourceImage } = body;

    if (!cardName || !sourceImage) {
      return NextResponse.json(
        { error: "cardName and sourceImage are required" },
        { status: 400 }
      );
    }

    // Clean normalized path
    const normalizedSource = sourceImage.replace(/^[./]+/, "").replace(/^public\//, "");
    
    // Resolve workspace paths
    const publicDir = path.join(process.cwd(), "public");
    const fullSourcePath = path.join(publicDir, normalizedSource);

    if (!fs.existsSync(fullSourcePath)) {
      // Try looking in root public directory if running from different cwd
      const altSourcePath = path.join(process.cwd(), "..", "wonderscore", "public", normalizedSource);
      if (!fs.existsSync(altSourcePath)) {
        return NextResponse.json(
          { error: `Source image not found: ${normalizedSource}` },
          { status: 404 }
        );
      }
    }

    // Create a safe unique file name
    const slug = "effect_" + cardName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") + ".png";
    const destDir = path.join(publicDir, "cards-help-images");
    const fullDestPath = path.join(destDir, slug);

    // Call Python script to composite onto white background
    const scriptPath = path.join(process.cwd(), "scripts", "process_image_white_bg.py");
    
    try {
      await execFileAsync("python", [scriptPath, fullSourcePath, fullDestPath]);
    } catch (pyErr) {
      console.error("Python processing error:", pyErr);
      // Fallback: copy file directly if python fails
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
      }
      fs.copyFileSync(fullSourcePath, fullDestPath);
    }

    return NextResponse.json({
      success: true,
      imagePath: `/cards-help-images/${slug}`,
      imageName: slug,
      cardName
    });
  } catch (err: any) {
    console.error("process-card-image route error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to process card image" },
      { status: 500 }
    );
  }
}
