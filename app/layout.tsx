import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Mini Job Tracker",
	description: "Track your job applications with AI-powered insights",
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<body>
				<div className="min-h-screen bg-gray-50">
					<header className="bg-white shadow-sm border-b">
						<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
							<div className="flex justify-between items-center py-6">
								<h1 className="text-3xl font-bold text-gray-900">
									📋 Mini Job Tracker
								</h1>
								<p className="text-sm text-gray-600">Powered by AppEasy</p>
							</div>
						</div>
					</header>
					<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
						{children}
					</main>
				</div>
			</body>
		</html>
	);
}
