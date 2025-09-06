import { NextRequest, NextResponse } from "next/server";
import { analyzeJobDescription } from "@/app/lib/openai";

export async function POST(request: NextRequest) {
	try {
		const { description } = await request.json();

		if (!description || typeof description !== "string") {
			return NextResponse.json(
				{ error: "Job description is required and must be a string" },
				{ status: 400 }
			);
		}

		if (description.trim().length < 50) {
			return NextResponse.json(
				{
					error:
						"Job description is too short. Please provide a more detailed description (at least 50 characters).",
				},
				{ status: 400 }
			);
		}

		const analysis = await analyzeJobDescription(description.trim());
		return NextResponse.json(analysis);
	} catch (error) {
		console.error("POST /api/analyze error:", error);
		return NextResponse.json(
			{
				error:
					error instanceof Error
						? error.message
						: "Failed to analyze job description. Please try again.",
			},
			{ status: 500 }
		);
	}
}
