// On desktop, three tools sit above the chip, 14 on each side and three below.
export const tools = {
  javascript: ["JavaScript", "Languages"],
  typescript: ["TypeScript", "Languages"],
  python: ["Python", "Languages"],
  react: ["React", "Frontend"],
  nextjs: ["Next.js", "Frontend"],
  native: ["React Native", "Mobile"],
  tailwind: ["Tailwind CSS", "Frontend"],
  threejs: ["Three.js", "Frontend"],
  motion: ["Framer Motion", "Frontend"],
  nodejs: ["Node.js", "Backend"],
  express: ["Express.js", "Backend"],
  rest: ["REST APIs", "Backend"],
  clerk: ["Clerk", "Backend"],
  postgres: ["PostgreSQL", "Data"],
  mysql: ["MySQL", "Data"],
  prisma: ["Prisma", "Data"],
  supabase: ["Supabase", "Data"],
  uploadthing: ["UploadThing", "Backend"],
  aws: ["AWS", "Cloud"],
  eks: ["EKS", "AWS"],
  ecs: ["ECS", "AWS"],
  ec2: ["EC2", "Cloud"],
  s3: ["S3", "Cloud"],
  docker: ["Docker", "DevOps"],
  kubernetes: ["Kubernetes", "DevOps"],
  terraform: ["Terraform", "DevOps"],
  cicd: ["CI/CD", "DevOps"],
  git: ["Git", "DevOps"],
  bedrock: ["Bedrock", "AI tools"],
  openai: ["OpenAI", "AI tools"],
  n8n: ["n8n", "AI automation"],
  claude: ["Claude", "AI tools"],
  gemini: ["Gemini", "AI tools"],
  antigravity: ["Antigravity", "AI tools"],
} as const;

export type Tool = keyof typeof tools;

// The desktop artwork uses a 1672 × 941 canvas. Mirror the side banks
// across the chip, with each row terminating at three separate pins.
function desktop(index: number) {
  if (index < 3) {
    const x = 671 + index * 165;
    return { x, y: 230, path: `M${x} 306V315l${(1 - index) * 74} 74V408` };
  }

  if (index >= 31) {
    const offset = index - 32;
    const x = 836 + offset * 240;
    const pin = 836 + offset * 76;
    return { x, y: 806, path: `M${x} 806V764L${pin} 676V628` };
  }

  const right = index >= 17;
  const mirror = (x: number) => right ? 1672 - x : x;
  const slot = (index - 3) % 14;
  const row = Math.floor(slot / 3) - 2;
  const column = slot % 3;
  const x = mirror(100 + column * 165);
  const y = 518 + row * 144;
  const lane = (column - 1) * 10;
  const pin = 518 + row * 39 + lane;
  const bend = (row < 0 ? 495 : 511) + (row < 0 ? 1 : -1) * (column - 1) * 11;
  const diagonal = Math.min(Math.abs(row) * 105, 706 - bend);
  const path = `M${x} ${y + lane}H${mirror(bend)}l${right ? -diagonal : diagonal} ${-Math.sign(row) * diagonal}V${pin}H${mirror(731)}`;
  return { x, y, path };
}

// Portrait uses vertical tracks between columns and horizontal branches
// behind the buttons, leaving clear space below each icon for its label.
function mobile(index: number) {
  if (index < 4) {
    const x = 50 + index * 100;
    return { x, y: 41, path: `M${x} 85V98L${200 + (index - 1.5) * 24} 142` };
  }
  const row = Math.floor((index - 4) / 5);
  const column = (index - 4) % 5;
  const x = 44 + column * 78;
  const y = 306 + row * 96;
  const lane = (row - 2.5) * 2.3;
  const offset = column < 3 ? -lane : lane;
  const channel = [9, 84, 162, 316, 391][column] + offset;
  const pin = 200 + (column - 2) * 18 + offset;
  const path = `M${x} ${y}H${channel}V${267 + lane}L${pin} ${222 + lane}V206`;
  return { x, y, path };
}

const bright = new Set<Tool>(["typescript", "react", "motion", "postgres", "openai", "aws", "terraform", "eks", "claude"]);

export const mobileHeight = 860;

export const sockets = (Object.keys(tools) as Tool[]).map((id, index) => ({
  id,
  desktop: desktop(index),
  mobile: mobile(index),
  bright: bright.has(id),
  delay: -((index * 37) % 48) / 10,
}));
