# Mini Job Tracker

A full-stack job application tracking system built with Next.js, TypeScript, and AI-powered job analysis.

## Features

- Add, edit, and delete job applications
- Track application status (Applied, Interviewing, Rejected, Offer)
- AI-powered job description analysis
- Responsive design with Tailwind CSS
- Local JSON file storage

## Setup

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open http://localhost:3000

## API Endpoints

- GET /api/jobs - Get all jobs
- POST /api/jobs - Create new job
- PUT /api/jobs/:id - Update job
- DELETE /api/jobs/:id - Delete job
- POST /api/analyze - Analyze job description

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Local JSON storage
- OpenAI API integration (mock implementation included)
