import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function POST(req: NextRequest) {
  try {
    const { costOverrides, effectOverrides } = await req.json();

    const dataDir = path.join(process.cwd(), "src", "data");
    const cardCostsPath = path.join(dataDir, "cardCosts.ts");
    const cardImagesPath = path.join(dataDir, "cardImages.ts");

    // 1. Update cardCosts.ts if costOverrides provided
    if (costOverrides && Object.keys(costOverrides).length > 0 && fs.existsSync(cardCostsPath)) {
      let costsContent = fs.readFileSync(cardCostsPath, "utf-8");
      
      for (const [cardName, override] of Object.entries(costOverrides as Record<string, any>)) {
        const costObj = override.cost || {};
        const images = (override.costImages || []).map((img: string) => 
          img.startsWith("/") ? img : `/costs-help-images/${img}`
        );

        const newCostEntry = `  "${cardName}": {\n` +
          (costObj.free ? `    free: true,\n` : "") +
          (costObj.ageCoins ? `    ageCoins: true,\n` : "") +
          (costObj.coins ? `    coins: ${costObj.coins},\n` : "") +
          (costObj.wood ? `    wood: ${costObj.wood},\n` : "") +
          (costObj.stone ? `    stone: ${costObj.stone},\n` : "") +
          (costObj.clay ? `    clay: ${costObj.clay},\n` : "") +
          (costObj.ore ? `    ore: ${costObj.ore},\n` : "") +
          (costObj.glass ? `    glass: ${costObj.glass},\n` : "") +
          (costObj.papyrus ? `    papyrus: ${costObj.papyrus},\n` : "") +
          (costObj.cloth ? `    cloth: ${costObj.cloth},\n` : "") +
          (costObj.defeatToken ? `    defeatToken: ${costObj.defeatToken},\n` : "") +
          `    images: ${JSON.stringify(images)}\n  }`;

        // Check if cardName already in cardCostsData
        const regex = new RegExp(`  "${cardName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}":\\s*{[^}]*}`, 's');
        if (regex.test(costsContent)) {
          costsContent = costsContent.replace(regex, newCostEntry);
        } else {
          // Append before the closing `};` of cardCostsData
          const lastBraceIdx = costsContent.lastIndexOf("};");
          if (lastBraceIdx !== -1) {
            costsContent = costsContent.slice(0, lastBraceIdx) + `,\n${newCostEntry}\n` + costsContent.slice(lastBraceIdx);
          }
        }
      }
      fs.writeFileSync(cardCostsPath, costsContent, "utf-8");
    }

    // 2. Update cardImages.ts if effectOverrides provided
    if (effectOverrides && Object.keys(effectOverrides).length > 0 && fs.existsSync(cardImagesPath)) {
      let imagesContent = fs.readFileSync(cardImagesPath, "utf-8");

      for (const [cardName, override] of Object.entries(effectOverrides as Record<string, any>)) {
        let symbolVal: any = "";
        if (override.type === "none" || override.type === "no_image") {
          symbolVal = "";
        } else if (Array.isArray(override.images) && override.images.length > 0) {
          symbolVal = override.images.length === 1 ? override.images[0] : override.images;
        } else if (override.type === "tile" || override.imagePath) {
          symbolVal = override.imagePath;
        } else if (override.iconName) {
          symbolVal = override.iconName.replace(/\.(webp|png|jpg|jpeg)$/i, "");
        } else if (override.smallIconName) {
          symbolVal = override.smallIconName;
        }

        const newImageEntry = `  "${cardName}": ${JSON.stringify(symbolVal)}`;
        const regex = new RegExp(`  "${cardName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}":\\s*(?:"[^"]*"|\\[[^\\]]*\\])`);
        if (regex.test(imagesContent)) {
          imagesContent = imagesContent.replace(regex, newImageEntry);
        } else {
          const lastBraceIdx = imagesContent.lastIndexOf("};");
          if (lastBraceIdx !== -1) {
            imagesContent = imagesContent.slice(0, lastBraceIdx) + `,\n${newImageEntry}\n` + imagesContent.slice(lastBraceIdx);
          }
        }
      }
      fs.writeFileSync(cardImagesPath, imagesContent, "utf-8");
    }

    return NextResponse.json({
      success: true,
      message: "Successfully saved overrides to cardCosts.ts and cardImages.ts!"
    });
  } catch (err: any) {
    console.error("Save all overrides error:", err);
    return NextResponse.json({ error: err.message || "Failed to save overrides" }, { status: 500 });
  }
}
