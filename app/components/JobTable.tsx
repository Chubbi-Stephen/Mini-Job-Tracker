"use client";

import React from "react";
import { Job, JobStatus } from "@/app/types/job";
import { Edit2, Trash2, ExternalLink } from "lucide-react";

interface JobTableProps {
	jobs: Job[];
	onEdit: (job: Job) => void;
	onDelete: (jobId: string) => void;
}

const STATUS_COLORS = {
	Applied: "bg-blue-100 text-blue-800",
	Interviewing: "bg-yellow-100 text-yellow-800",
	Rejected: "bg-red-100 text-red-800",
	Offer: "bg-green-100 text-green-800",
};

export default function JobTable({ jobs, onEdit, onDelete }: JobTableProps) {
	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const day = String(date.getDate()).padStart(2, "0");
		return `${year}-${month}-${day}`;
	};

	const getStatusCount = (status: JobStatus) => {
		return jobs.filter((job) => job.status === status).length;
	};

	if (jobs.length === 0) {
		return (
			<div className="text-center py-12">
				<div className="text-gray-400 mb-4">
					<svg
						className="mx-auto h-12 w-12"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
						/>
					</svg>
				</div>
				<h3 className="text-lg font-medium text-gray-900 mb-2">
					No job applications yet
				</h3>
				<p className="text-gray-600">
					Add your first job application using the form on the left.
				</p>
			</div>
		);
	}

	return (
		<div className="space-y-4">
			{/* Status Summary */}
			<div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
				{Object.entries(STATUS_COLORS).map(([status, colorClass]) => (
					<div key={status} className="text-center">
						<div
							className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
						>
							{status}
						</div>
						<div className="mt-1 text-lg font-semibold text-gray-900">
							{getStatusCount(status as JobStatus)}
						</div>
					</div>
				))}
			</div>

			{/* Table */}
			<div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
				<table className="min-w-full divide-y divide-gray-300">
					<thead className="bg-gray-50">
						<tr>
							<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Job Details
							</th>
							<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Status
							</th>
							<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
								Applied Date
							</th>
							<th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
								Actions
							</th>
						</tr>
					</thead>
					<tbody className="bg-white divide-y divide-gray-200">
						{jobs.map((job) => (
							<tr key={job.id} className="hover:bg-gray-50">
								<td className="px-6 py-4 whitespace-nowrap">
									<div>
										<div className="text-sm font-medium text-gray-900">
											{job.title}
										</div>
										<div className="text-sm text-gray-500 flex items-center gap-2">
											{job.company}
											{job.applicationLink && (
												<a
													href={job.applicationLink}
													target="_blank"
													rel="noopener noreferrer"
													className="inline-flex items-center text-primary-600 hover:text-primary-700"
													title="Open application link"
												>
													<ExternalLink size={14} />
												</a>
											)}
										</div>
									</div>
								</td>
								<td className="px-6 py-4 whitespace-nowrap">
									<span
										className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
											STATUS_COLORS[job.status]
										}`}
									>
										{job.status}
									</span>
								</td>
								<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
									{formatDate(job.createdAt)}
								</td>
								<td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
									<div className="flex items-center justify-end gap-2">
										<button
											onClick={() => onEdit(job)}
											className="text-primary-600 hover:text-primary-700 p-1 rounded"
											title="Edit job"
										>
											<Edit2 size={16} />
										</button>
										<button
											onClick={() => onDelete(job.id)}
											className="text-red-600 hover:text-red-700 p-1 rounded"
											title="Delete job"
										>
											<Trash2 size={16} />
										</button>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
