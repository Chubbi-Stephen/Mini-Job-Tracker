import fs from "fs";
import path from "path";
import { Job } from "@/app/types/job";

const DATA_FILE = path.join(process.cwd(), "data", "jobs.json");

// Ensure data directory exists
const dataDir = path.dirname(DATA_FILE);
if (!fs.existsSync(dataDir)) {
	fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize with empty array if file doesn't exist
if (!fs.existsSync(DATA_FILE)) {
	fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

export const storage = {
	getAllJobs: (): Job[] => {
		try {
			const data = fs.readFileSync(DATA_FILE, "utf8");
			const jobs = JSON.parse(data);
			// Sort by creation date (newest first)
			return jobs.sort(
				(a: Job, b: Job) =>
					new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
			);
		} catch (error) {
			console.error("Error reading jobs:", error);
			return [];
		}
	},

	saveJobs: (jobs: Job[]): void => {
		try {
			fs.writeFileSync(DATA_FILE, JSON.stringify(jobs, null, 2));
		} catch (error) {
			console.error("Error saving jobs:", error);
			throw new Error("Failed to save jobs");
		}
	},

	addJob: (job: Omit<Job, "id" | "createdAt" | "updatedAt">): Job => {
		const jobs = storage.getAllJobs();
		const newJob: Job = {
			...job,
			id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};
		jobs.push(newJob);
		storage.saveJobs(jobs);
		return newJob;
	},

	updateJob: (id: string, updates: Partial<Job>): Job | null => {
		const jobs = storage.getAllJobs();
		const index = jobs.findIndex((job) => job.id === id);

		if (index === -1) return null;

		jobs[index] = {
			...jobs[index],
			...updates,
			id, // Ensure ID doesn't change
			createdAt: jobs[index].createdAt, // Preserve creation date
			updatedAt: new Date().toISOString(),
		};

		storage.saveJobs(jobs);
		return jobs[index];
	},

	deleteJob: (id: string): boolean => {
		const jobs = storage.getAllJobs();
		const filteredJobs = jobs.filter((job) => job.id !== id);

		if (filteredJobs.length === jobs.length) return false;

		storage.saveJobs(filteredJobs);
		return true;
	},

	getJobById: (id: string): Job | null => {
		const jobs = storage.getAllJobs();
		return jobs.find((job) => job.id === id) || null;
	},
};
