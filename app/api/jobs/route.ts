import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/app/lib/storage";
import { CreateJobRequest } from "@/app/types/job";

export async function GET() {
	try {
		const jobs = storage.getAllJobs();
		return NextResponse.json(jobs);
	} catch (error) {
		console.error("GET /api/jobs error:", error);
		return NextResponse.json(
			{ error: "Failed to fetch jobs" },
			{ status: 500 }
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const body: CreateJobRequest = await request.json();

		if (!body.title?.trim()) {
			return NextResponse.json(
				{ error: "Job title is required" },
				{ status: 400 }
			);
		}

		if (!body.company?.trim()) {
			return NextResponse.json(
				{ error: "Company name is required" },
				{ status: 400 }
			);
		}

		if (!body.status) {
			return NextResponse.json(
				{ error: "Job status is required" },
				{ status: 400 }
			);
		}

		if (body.applicationLink && body.applicationLink.trim()) {
			try {
				new URL(body.applicationLink);
			} catch {
				return NextResponse.json(
					{ error: "Invalid application link URL" },
					{ status: 400 }
				);
			}
		}

		const newJob = storage.addJob({
			title: body.title.trim(),
			company: body.company.trim(),
			applicationLink: body.applicationLink?.trim() || "",
			status: body.status,
		});

		return NextResponse.json(newJob, { status: 201 });
	} catch (error) {
		console.error("POST /api/jobs error:", error);
		return NextResponse.json(
			{ error: "Failed to create job application" },
			{ status: 500 }
		);
	}
}
