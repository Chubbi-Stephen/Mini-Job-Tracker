import { JobAnalysis } from "@/app/types/job";

// Mock OpenAI analysis - replace with real OpenAI API call
export async function analyzeJobDescription(
	description: string
): Promise<JobAnalysis> {
	// Simulate API delay for realistic UX
	await new Promise((resolve) => setTimeout(resolve, 1500));

	const mockAnalysis: JobAnalysis = {
		summary: generateMockSummary(description),
		suggestedSkills: generateMockSkills(description),
	};

	return mockAnalysis;
}

function generateMockSummary(description: string): string {
	const words = description.toLowerCase();

	// Analyze key terms to generate contextual summaries
	if (words.includes("senior") || words.includes("lead")) {
		if (words.includes("react") || words.includes("frontend")) {
			return "This senior frontend role requires expertise in React and modern web technologies. The position involves leading UI/UX initiatives, mentoring junior developers, and architecting scalable frontend solutions for complex applications.";
		} else if (words.includes("backend") || words.includes("api")) {
			return "A senior backend engineering position focused on designing robust APIs and scalable server architecture. Responsibilities include system design, database optimization, and leading technical decisions for backend infrastructure.";
		}
	}

	if (
		words.includes("react") ||
		words.includes("frontend") ||
		words.includes("ui")
	) {
		return "This frontend development position focuses on building responsive user interfaces with React and modern JavaScript frameworks. The role involves collaborating with designers and backend teams to create seamless user experiences.";
	}

	if (
		words.includes("backend") ||
		words.includes("api") ||
		words.includes("server")
	) {
		return "A backend engineering role emphasizing server-side development, API design, and database management. The position requires building scalable systems and integrating with various third-party services.";
	}

	if (
		words.includes("fullstack") ||
		words.includes("full-stack") ||
		words.includes("full stack")
	) {
		return "This full-stack development position requires proficiency in both frontend and backend technologies. The role involves end-to-end application development, from user interface design to server architecture and database management.";
	}

	if (
		words.includes("data") ||
		words.includes("analytics") ||
		words.includes("scientist")
	) {
		return "A data-focused role involving analysis, machine learning, and insights generation. The position requires strong analytical skills, statistical knowledge, and the ability to translate complex data into actionable business intelligence.";
	}

	if (
		words.includes("mobile") ||
		words.includes("ios") ||
		words.includes("android")
	) {
		return "This mobile development position focuses on building native or cross-platform mobile applications. The role involves creating intuitive mobile experiences and optimizing for various device capabilities and constraints.";
	}

	if (
		words.includes("devops") ||
		words.includes("infrastructure") ||
		words.includes("cloud")
	) {
		return "A DevOps/Infrastructure role focused on cloud technologies, CI/CD pipelines, and system reliability. The position involves automating deployments, managing cloud resources, and ensuring high availability of applications.";
	}

	// Fallback generic summary
	return "This technology role offers opportunities for professional growth in a collaborative environment. The position requires strong technical skills, problem-solving abilities, and the capacity to work effectively in cross-functional teams.";
}

function generateMockSkills(description: string): string[] {
	const words = description.toLowerCase();
	const skillPool: { [key: string]: string[] } = {
		frontend: [
			"React",
			"JavaScript",
			"TypeScript",
			"HTML/CSS",
			"Vue.js",
			"Angular",
			"Sass/SCSS",
			"Webpack",
		],
		backend: [
			"Node.js",
			"Python",
			"Java",
			"REST APIs",
			"GraphQL",
			"Express.js",
			"Spring Boot",
			"Microservices",
		],
		database: [
			"SQL",
			"PostgreSQL",
			"MongoDB",
			"MySQL",
			"Redis",
			"Database Design",
			"Query Optimization",
		],
		cloud: [
			"AWS",
			"Azure",
			"Google Cloud",
			"Docker",
			"Kubernetes",
			"Terraform",
			"CI/CD",
			"Jenkins",
		],
		mobile: [
			"React Native",
			"Swift",
			"Kotlin",
			"Flutter",
			"iOS Development",
			"Android Development",
		],
		data: [
			"Python",
			"R",
			"SQL",
			"Machine Learning",
			"Data Analysis",
			"Pandas",
			"NumPy",
			"TensorFlow",
		],
		soft: [
			"Problem Solving",
			"Team Collaboration",
			"Communication",
			"Agile Methodologies",
			"Project Management",
			"Leadership",
		],
	};

	const relevantSkills: string[] = [];

	// Technical skills based on job description content
	if (words.includes("react"))
		relevantSkills.push(
			...skillPool.frontend.filter(
				(s) => s.includes("React") || s === "JavaScript" || s === "TypeScript"
			)
		);
	if (words.includes("vue")) relevantSkills.push("Vue.js", "JavaScript");
	if (words.includes("angular")) relevantSkills.push("Angular", "TypeScript");
	if (words.includes("frontend") || words.includes("ui"))
		relevantSkills.push(...skillPool.frontend.slice(0, 2));

	if (words.includes("node") || words.includes("express"))
		relevantSkills.push(
			...skillPool.backend.filter(
				(s) => s.includes("Node") || s.includes("Express")
			)
		);
	if (words.includes("python")) relevantSkills.push("Python");
	if (words.includes("java")) relevantSkills.push("Java", "Spring Boot");
	if (words.includes("backend") || words.includes("api"))
		relevantSkills.push(...skillPool.backend.slice(0, 2));

	if (
		words.includes("sql") ||
		words.includes("database") ||
		words.includes("postgres")
	)
		relevantSkills.push(...skillPool.database.slice(0, 2));
	if (words.includes("mongodb") || words.includes("nosql"))
		relevantSkills.push("MongoDB");

	if (words.includes("aws")) relevantSkills.push("AWS");
	if (words.includes("docker")) relevantSkills.push("Docker");
	if (words.includes("kubernetes")) relevantSkills.push("Kubernetes");
	if (words.includes("cloud") || words.includes("devops"))
		relevantSkills.push(...skillPool.cloud.slice(0, 2));

	if (
		words.includes("mobile") ||
		words.includes("ios") ||
		words.includes("android")
	) {
		relevantSkills.push(...skillPool.mobile.slice(0, 2));
	}

	if (
		words.includes("data") ||
		words.includes("analytics") ||
		words.includes("machine learning")
	) {
		relevantSkills.push(...skillPool.data.slice(0, 2));
	}

	// Always include relevant soft skills
	if (words.includes("senior") || words.includes("lead")) {
		relevantSkills.push("Leadership", "Team Collaboration");
	} else {
		relevantSkills.push("Problem Solving", "Team Collaboration");
	}

	if (words.includes("agile") || words.includes("scrum")) {
		relevantSkills.push("Agile Methodologies");
	}

	// Remove duplicates and limit to 3 most relevant
	const uniqueSkills = [...new Set(relevantSkills)];
	return uniqueSkills.slice(0, 3);
}

/*
// REAL OPENAI IMPLEMENTATION
// Uncomment this section and add your OpenAI API key to environment variables

export async function analyzeJobDescription(description: string): Promise<JobAnalysis> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a career advisor and resume expert helping job seekers analyze job descriptions. 
          Provide practical, actionable insights that will help candidates tailor their applications effectively.`
        },
        {
          role: 'user',
          content: `Please analyze this job description and provide:
1. A brief, insightful summary (2-3 sentences) highlighting the key responsibilities and requirements
2. Exactly 3 specific technical or professional skills that a candidate should prominently feature in their resume for this role

Job Description: ${description}

Please respond in valid JSON format:
{
  "summary": "Your insightful summary here",
  "suggestedSkills": ["skill1", "skill2", "skill3"]
}`
        }
      ],
      max_tokens: 400,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`OpenAI API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  
  if (!content) {
    throw new Error('No response content from OpenAI');
  }

  try {
    const parsed = JSON.parse(content);
    
    // Validate response structure
    if (!parsed.summary || !Array.isArray(parsed.suggestedSkills) || parsed.suggestedSkills.length !== 3) {
      throw new Error('Invalid response format from OpenAI');
    }
    
    return parsed;
  } catch (parseError) {
    console.error('Failed to parse OpenAI response:', content);
    // Fallback to mock analysis if parsing fails
    return generateFallbackAnalysis(description);
  }
}

function generateFallbackAnalysis(description: string): JobAnalysis {
  return {
    summary: "This role offers excellent opportunities for professional growth in a dynamic technology environment. The position requires strong technical capabilities and collaborative skills to deliver impactful solutions.",
    suggestedSkills: ["Problem Solving", "Technical Communication", "Adaptability"]
  };
}
*/
