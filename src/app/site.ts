import type { Metadata } from "next";

// Use one stable public origin even on localhost and preview deployments.
export const origin = new URL(process.env.SITE_URL || "https://neha-portfolio-indol.vercel.app").origin;
export const author = "Neha Chauhan";
export const role = "Software Engineer";
export const homeTitle = `${author} | ${role} in Mumbai`;
export const homeDescription = "Neha Chauhan is a software engineer in Mumbai building PERN web apps, React Native mobile apps and AI workflows with n8n. She deploys services on AWS.";

export const skills = {
  Languages: ["JavaScript", "Python", "TypeScript"],
  "Web and mobile": ["React", "Next.js", "React Native", "Tailwind CSS", "Three.js", "Framer Motion"],
  "Backend and data": ["Node.js", "Express.js", "REST APIs", "PostgreSQL", "MySQL", "Prisma", "Supabase"],
  AWS: ["Amazon S3", "Amazon EKS", "Amazon ECS", "EC2"],
  DevOps: ["Docker", "Kubernetes", "Terraform", "CI/CD", "Git"],
  "AI and automation": ["Claude", "Gemini", "Google Antigravity", "n8n", "OpenAI API", "Amazon Bedrock"],
};

export function pageMetadata(title: string, description: string, path: string, image: {
  url: string; width: number; height: number; alt: string;
}): Metadata {
  const url = origin + path;
  const images = [{ ...image, url: origin + image.url }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", locale: "en_IN", siteName: author,
      title, description, url, images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
