"use client";

import React, { useState } from "react";
import { Job, JobStatus, CreateJobRequest } from "@/app/types/job";
import LoadingSpinner from "./LoadingSpinner";

interface JobFormProps {
	onSubmit: (job: CreateJobRequest) => Promise<void>;
	initialData?: Job;
	onCancel?: () => void;
	isLoading?: boolean;
}

const JOB_STATUSES: JobStatus[] = [
	"Applied",
	"Interviewing",
	"Rejected",
	"Offer",
];

const STATUS_COLORS = {
	Applied: "bg-blue-100 text-blue-800",
	Interviewing: "bg-yellow-100 text-yellow-800",
	Rejected: "bg-red-100 text-red-800",
	Offer: "bg-green-100 text-green-800",
};

export default function JobForm({
	onSubmit,
	initialData,
	onCancel,
	isLoading,
}: JobFormProps) {
	const [formData, setFormData] = useState<CreateJobRequest>({
		title: initialData?.title || "",
		company: initialData?.company || "",
		applicationLink: initialData?.applicationLink || "",
		status: initialData?.status || "Applied",
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errors, setErrors] = useState<Partial<CreateJobRequest>>({});

	const validateForm = (): boolean => {
		const newErrors: Partial<CreateJobRequest> = {};

		if (!formData.title.trim()) {
			newErrors.title = "Job title is required";
		}

		if (!formData.company.trim()) {
			newErrors.company = "Company name is required";
		}

		if (formData.applicationLink && !isValidUrl(formData.applicationLink)) {
			newErrors.applicationLink = "Please enter a valid URL";
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const isValidUrl = (string: string): boolean => {
		try {
			new URL(string);
			return true;
		} catch (_) {
			return false;
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!validateForm()) return;

		setIsSubmitting(true);
		try {
			await onSubmit(formData);
			if (!initialData) {
				// Reset form only for new job creation
				setFormData({
					title: "",
					company: "",
					applicationLink: "",
					status: "Applied",
				});
			}
			setErrors({});
		} catch (error) {
			// Error is handled by parent component
			console.error("Form submission error:", error);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleInputChange = (field: keyof CreateJobRequest, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
		// Clear error when user starts typing
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: undefined }));
		}
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<div>
				<label htmlFor="title" className="form-label">
					Job Title *
				</label>
				<input
					type="text"
					id="title"
					value={formData.title}
					onChange={(e) => handleInputChange("title", e.target.value)}
					className={`form-input ${
						errors.title ? "border-red-300 focus:ring-red-500" : ""
					}`}
					placeholder="e.g. Senior Frontend Developer"
					disabled={isSubmitting}
				/>
				{errors.title && (
					<p className="mt-1 text-sm text-red-600">{errors.title}</p>
				)}
			</div>

			<div>
				<label htmlFor="company" className="form-label">
					Company Name *
				</label>
				<input
					type="text"
					id="company"
					value={formData.company}
					onChange={(e) => handleInputChange("company", e.target.value)}
					className={`form-input ${
						errors.company ? "border-red-300 focus:ring-red-500" : ""
					}`}
					placeholder="e.g. TechCorp Inc."
					disabled={isSubmitting}
				/>
				{errors.company && (
					<p className="mt-1 text-sm text-red-600">{errors.company}</p>
				)}
			</div>

			<div>
				<label htmlFor="applicationLink" className="form-label">
					Application Link
				</label>
				<input
					type="url"
					id="applicationLink"
					value={formData.applicationLink}
					onChange={(e) => handleInputChange("applicationLink", e.target.value)}
					className={`form-input ${
						errors.applicationLink ? "border-red-300 focus:ring-red-500" : ""
					}`}
					placeholder="https://company.com/careers/job-id"
					disabled={isSubmitting}
				/>
				{errors.applicationLink && (
					<p className="mt-1 text-sm text-red-600">{errors.applicationLink}</p>
				)}
			</div>

			<div>
				<label htmlFor="status" className="form-label">
					Status
				</label>
				<select
					id="status"
					value={formData.status}
					onChange={(e) =>
						handleInputChange("status", e.target.value as JobStatus)
					}
					className="form-input"
					disabled={isSubmitting}
				>
					{JOB_STATUSES.map((status) => (
						<option key={status} value={status}>
							{status}
						</option>
					))}
				</select>
			</div>

			<div className="flex gap-3 pt-4">
				<button
					type="submit"
					disabled={isSubmitting}
					className="btn-primary flex-1 flex items-center justify-center gap-2"
				>
					{isSubmitting && <LoadingSpinner size="sm" />}
					{initialData ? "Update Job" : "Add Job"}
				</button>

				{onCancel && (
					<button
						type="button"
						onClick={onCancel}
						disabled={isSubmitting}
						className="btn-secondary"
					>
						Cancel
					</button>
				)}
			</div>
		</form>
	);
}
