"use client";

import React, { useState, useEffect } from "react";
import { Job, CreateJobRequest, JobAnalysis } from "@/app/types/job";
import JobForm from "@/app/components/JobForm";
import JobTable from "@/app/components/JobTable";
import JobAnalyzer from "@/app/components/JobAnalyzer";
import LoadingSpinner from "@/app/components/LoadingSpinner";

export default function Home() {
	const [jobs, setJobs] = useState<Job[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [editingJob, setEditingJob] = useState<Job | null>(null);
	const [showAnalyzer, setShowAnalyzer] = useState(false);
	const [activeTab, setActiveTab] = useState<"applications" | "analyzer">(
		"applications"
	);

	// Fetch jobs on component mount
	useEffect(() => {
		fetchJobs();
	}, []);

	const fetchJobs = async () => {
		try {
			setIsLoading(true);
			const response = await fetch("/api/jobs");
			if (response.ok) {
				const data = await response.json();
				setJobs(data);
			}
		} catch (error) {
			console.error("Failed to fetch jobs:", error);
			alert("Failed to load jobs. Please refresh the page.");
		} finally {
			setIsLoading(false);
		}
	};

	const handleCreateJob = async (jobData: CreateJobRequest) => {
		try {
			const response = await fetch("/api/jobs", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(jobData),
			});

			if (response.ok) {
				const newJob = await response.json();
				setJobs((prev) => [newJob, ...prev]);
			} else {
				const error = await response.json();
				throw new Error(error.error || "Failed to create job");
			}
		} catch (error) {
			console.error("Failed to create job:", error);
			alert(error instanceof Error ? error.message : "Failed to create job");
			throw error;
		}
	};

	const handleUpdateJob = async (jobData: CreateJobRequest) => {
		if (!editingJob) return;

		try {
			const response = await fetch(`/api/jobs/${editingJob.id}`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(jobData),
			});

			if (response.ok) {
				const updatedJob = await response.json();
				setJobs((prev) =>
					prev.map((job) => (job.id === editingJob.id ? updatedJob : job))
				);
				setEditingJob(null);
			} else {
				const error = await response.json();
				throw new Error(error.error || "Failed to update job");
			}
		} catch (error) {
			console.error("Failed to update job:", error);
			alert(error instanceof Error ? error.message : "Failed to update job");
			throw error;
		}
	};

	const handleDeleteJob = async (jobId: string) => {
		if (!confirm("Are you sure you want to delete this job application?")) {
			return;
		}

		try {
			const response = await fetch(`/api/jobs/${jobId}`, {
				method: "DELETE",
			});

			if (response.ok) {
				setJobs((prev) => prev.filter((job) => job.id !== jobId));
			} else {
				const error = await response.json();
				throw new Error(error.error || "Failed to delete job");
			}
		} catch (error) {
			console.error("Failed to delete job:", error);
			alert(error instanceof Error ? error.message : "Failed to delete job");
		}
	};

	if (isLoading) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<LoadingSpinner size="lg" />
			</div>
		);
	}

	return (
		<div className="space-y-8">
			{/* Tab Navigation */}
			<div className="border-b border-gray-200">
				<nav className="-mb-px flex space-x-8">
					<button
						onClick={() => setActiveTab("applications")}
						className={`py-2 px-1 border-b-2 font-medium text-sm ${
							activeTab === "applications"
								? "border-primary-500 text-primary-600"
								: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
						}`}
					>
						Job Applications ({jobs.length})
					</button>
					<button
						onClick={() => setActiveTab("analyzer")}
						className={`py-2 px-1 border-b-2 font-medium text-sm ${
							activeTab === "analyzer"
								? "border-primary-500 text-primary-600"
								: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
						}`}
					>
						AI Job Analyzer
					</button>
				</nav>
			</div>

			{/* Applications Tab */}
			{activeTab === "applications" && (
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Job Form */}
					<div className="lg:col-span-1">
						<div className="card">
							<h2 className="text-xl font-semibold mb-6">
								{editingJob
									? "Edit Job Application"
									: "Add New Job Application"}
							</h2>
							<JobForm
								onSubmit={editingJob ? handleUpdateJob : handleCreateJob}
								initialData={editingJob || undefined}
								onCancel={editingJob ? () => setEditingJob(null) : undefined}
							/>
						</div>
					</div>

					{/* Jobs Table */}
					<div className="lg:col-span-2">
						<div className="card">
							<div className="flex justify-between items-center mb-6">
								<h2 className="text-xl font-semibold">Your Job Applications</h2>
								<div className="text-sm text-gray-500">
									Total: {jobs.length} applications
								</div>
							</div>
							<JobTable
								jobs={jobs}
								onEdit={setEditingJob}
								onDelete={handleDeleteJob}
							/>
						</div>
					</div>
				</div>
			)}

			{/* Analyzer Tab */}
			{activeTab === "analyzer" && (
				<div className="max-w-4xl mx-auto">
					<div className="card">
						<h2 className="text-xl font-semibold mb-6">
							🤖 AI Job Description Analyzer
						</h2>
						<JobAnalyzer />
					</div>
				</div>
			)}
		</div>
	);
}
