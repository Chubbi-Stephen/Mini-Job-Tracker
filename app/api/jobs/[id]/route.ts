import { NextRequest, NextResponse } from "next/server";
import { storage } from "@/app/lib/storage";
import { CreateJobRequest } from "@/app/types/job";

interface RouteParams {
	params: {
		id: string;
	};
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
	try {
		const { id } = params;
		const body: Partial<CreateJobRequest> = await request.json();

		const existingJob = storage.getJobById(id);
		if (!existingJob) {
			return NextResponse.json({ error: "Job not found" }, { status: 404 });
		}

		if (body.title !== undefined && !body.title.trim()) {
			return NextResponse.json(
				{ error: "Job title cannot be empty" },
				{ status: 400 }
			);
		}

		if (body.company !== undefined && !body.company.trim()) {
			return NextResponse.json(
				{ error: "Company name cannot be empty" },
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

		const updateData: Partial<CreateJobRequest> = {};
		if (body.title !== undefined) updateData.title = body.title.trim();
		if (body.company !== undefined) updateData.company = body.company.trim();
		if (body.applicationLink !== undefined)
			updateData.applicationLink = body.applicationLink.trim();
		if (body.status !== undefined) updateData.status = body.status;

		const updatedJob = storage.updateJob(id, updateData);

		if (!updatedJob) {
			return NextResponse.json(
				{ error: "Failed to update job" },
				{ status: 500 }
			);
		}

		return NextResponse.json(updatedJob);
	} catch (error) {
		console.error(`PUT /api/jobs/${params.id} error:`, error);
		return NextResponse.json(
			{ error: "Failed to update job application" },
			{ status: 500 }
		);
	}
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
	try {
		const { id } = params;
		const deleted = storage.deleteJob(id);

		if (!deleted) {
			return NextResponse.json({ error: "Job not found" }, { status: 404 });
		}

		return NextResponse.json({
			message: "Job application deleted successfully",
		});
	} catch (error) {
		console.error(`DELETE /api/jobs/${params.id} error:`, error);
		return NextResponse.json(
			{ error: "Failed to delete job application" },
			{ status: 500 }
		);
	}
}
