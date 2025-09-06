export interface Job {
	id: string;
	title: string;
	company: string;
	applicationLink: string;
	status: JobStatus;
	createdAt: string;
	updatedAt: string;
}

export type JobStatus = "Applied" | "Interviewing" | "Rejected" | "Offer";

export interface JobAnalysis {
	summary: string;
	suggestedSkills: string[];
}

export interface CreateJobRequest {
	title: string;
	company: string;
	applicationLink: string;
	status: JobStatus;
}

export interface UpdateJobRequest extends CreateJobRequest {
	id: string;
}
