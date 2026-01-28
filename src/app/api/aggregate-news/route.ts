import { NextResponse } from "next/server";
import { aggregateNews } from "@/lib/news-aggregator";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST() {
  try {
    const result = await aggregateNews();
    
    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `Successfully aggregated ${result.count} articles`,
        count: result.count,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: result.error || "Failed to aggregate news",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}
