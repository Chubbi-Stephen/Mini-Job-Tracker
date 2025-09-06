"use client";

import React, { useState } from "react";
import { JobAnalysis } from "@/app/types/job";
import { Brain, Lightbulb, FileText } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";

export default function JobAnalyzer() {
	const [jobDescription, setJobDescription] = useState("");
	const [analysis, setAnalysis] = useState<JobAnalysis | null>(null);
	const [isAnalyzing, setIsAnalyzing] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleAnalyze = async () => {
		if (!jobDescription.trim()) {
			setError("Please paste a job description to analyze");
			return;
		}

		setIsAnalyzing(true);
		setError(null);

		try {
			const response = await fetch("/api/analyze", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ description: jobDescription }),
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.error || "Failed to analyze job description");
			}

			const analysisResult = await response.json();
			setAnalysis(analysisResult);
		} catch (error) {
			console.error("Analysis error:", error);
			setError(
				error instanceof Error
					? error.message
					: "Failed to analyze job description"
			);
		} finally {
			setIsAnalyzing(false);
		}
	};

	const handleClear = () => {
		setJobDescription("");
		setAnalysis(null);
		setError(null);
	};

	const exampleJobDescription = `Senior Frontend Developer

We are looking for an experienced Frontend Developer to join our growing team. You will be responsible for developing user-facing web applications using React, TypeScript, and modern CSS frameworks.

Key Responsibilities:
- Develop responsive web applications using React and TypeScript
- Collaborate with designers and backend developers
- Implement best practices for performance and accessibility
- Mentor junior developers
- Participate in code reviews and technical discussions

Requirements:
- 5+ years of experience with JavaScript and React
- Strong knowledge of TypeScript, HTML, and CSS
- Experience with state management (Redux, Context API)
- Familiarity with testing frameworks (Jest, React Testing Library)
- Knowledge of build tools (Webpack, Vite)
- Strong problem-solving skills and attention to detail`;

	return (
		<div className="space-y-6">
			<div className="flex items-center gap-3 mb-4">
				<Brain className="text-primary-600" size={24} />
				<div>
					<p className="text-gray-600">
						Paste a job description below and get AI-powered insights to help
						optimize your application.
					</p>
				</div>
			</div>

			<div className="space-y-4">
				<div>
					<div className="flex justify-between items-center mb-2">
						<label htmlFor="jobDescription" className="form-label">
							Job Description *
						</label>
						<button
							type="button"
							onClick={() => setJobDescription(exampleJobDescription)}
							className="text-sm text-primary-600 hover:text-primary-700 underline"
						>
							Try example
						</button>
					</div>
					<textarea
						id="jobDescription"
						value={jobDescription}
						onChange={(e) => {
							setJobDescription(e.target.value);
							setError(null);
						}}
						className={`form-input min-h-[200px] resize-vertical ${
							error ? "border-red-300" : ""
						}`}
						placeholder="Paste the job description here..."
						disabled={isAnalyzing}
					/>
					{error && <p className="mt-1 text-sm text-red-600">{error}</p>}
				</div>

				<div className="flex gap-3">
					<button
						onClick={handleAnalyze}
						disabled={isAnalyzing || !jobDescription.trim()}
						className="btn-primary flex items-center gap-2"
					>
						{isAnalyzing && <LoadingSpinner size="sm" />}
						<Brain size={16} />
						{isAnalyzing ? "Analyzing..." : "Analyze Job Description"}
					</button>

					{(jobDescription || analysis) && (
						<button
							onClick={handleClear}
							disabled={isAnalyzing}
							className="btn-secondary"
						>
							Clear
						</button>
					)}
				</div>
			</div>

			{analysis && (
				<div className="space-y-6 border-t pt-6">
					<div className="grid md:grid-cols-2 gap-6">
						{/* Summary */}
						<div className="card bg-blue-50 border-blue-200">
							<div className="flex items-center gap-2 mb-3">
								<FileText className="text-blue-600" size={20} />
								<h3 className="text-lg font-semibold text-blue-900">
									Job Summary
								</h3>
							</div>
							<p className="text-blue-800 leading-relaxed">
								{analysis.summary}
							</p>
						</div>

						{/* Skills */}
						<div className="card bg-green-50 border-green-200">
							<div className="flex items-center gap-2 mb-3">
								<Lightbulb className="text-green-600" size={20} />
								<h3 className="text-lg font-semibold text-green-900">
									Skills to Highlight
								</h3>
							</div>
							<div className="space-y-2">
								{analysis.suggestedSkills.map((skill, index) => (
									<div
										key={index}
										className="flex items-center gap-2 p-2 bg-green-100 rounded-lg"
									>
										<span className="w-6 h-6 bg-green-600 text-white text-xs rounded-full flex items-center justify-center font-medium">
											{index + 1}
										</span>
										<span className="text-green-800 font-medium">{skill}</span>
									</div>
								))}
							</div>
						</div>
					</div>

					<div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
						<h4 className="font-semibold text-amber-800 mb-2">
							💡 Application Tips
						</h4>
						<ul className="text-sm text-amber-700 space-y-1">
							<li>
								• Incorporate these skills prominently in your resume summary
							</li>
							<li>
								• Provide specific examples of how you've used these skills in
								past projects
							</li>
							<li>
								• Consider mentioning relevant certifications or training in
								these areas
							</li>
							<li>
								• Tailor your cover letter to address the key requirements
								mentioned in the summary
							</li>
						</ul>
					</div>
				</div>
			)}
		</div>
	);
}
