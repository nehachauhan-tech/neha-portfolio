import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects, github } from "../../projects";
import { author, pageMetadata } from "../../site";
import { ProjectData } from "../../structured-data";
import styles from "./project.module.css";

const notes = {
  "ai-interviewer": {
    topic: "Mock interview practice",
    question: "How does the interview adapt to my answers?",
    answer: "Pick a role and respond to the interviewer by typing or speaking. Gemini can ask a follow-up based on what you just said. That gives you a chance to explain a decision or fill in a detail you missed.",
    example: "Try a technical interview and describe how you’d design an API. Use the feedback to refine your answer, then practise explaining your database choice.",
    alt: "AI Interviewer home page showing a mock interview with an AI tech lead",
  },
  talker: {
    topic: "Voice and text chat",
    question: "Who can I talk to?",
    answer: "Choose an AI character or start an anonymous conversation with another person. Each AI character has a different backstory and speaking style. The app uses conversation history to keep track of what you’ve already discussed.",
    example: "Ask a character about their day, then follow up by voice about a detail in their reply. You can continue the conversation without repeating your first question.",
    alt: "Talker home page with character chat and anonymous conversation options",
  },
  linku: {
    topic: "Social profiles and photo sharing",
    question: "How can I personalise my profile?",
    answer: "LinkU brings profiles, photo posts and discovery into one social app. The theme picker lets you try different colour schemes without reloading the page. I used Next.js for the interface and Supabase for sign-in.",
    example: "Open the theme preview before signing up. Switch between a light and a dark theme to see how each one changes the contrast of the same text and controls.",
    alt: "LinkU home page with options to join the community and preview themes",
  },
};

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

async function getProject({ params }: Props) {
  const { id } = await params;
  const project = projects.find(item => item.id === id);
  if (!project) notFound();
  return { project, note: notes[project.id] };
}

export async function generateMetadata(props: Props) {
  const { project, note } = await getProject(props);
  return pageMetadata(
    project.name + " – " + note.topic + " | " + author,
    project.description,
    "/projects/" + project.id,
    { url: "/projects/" + project.id + "-hero.jpg", width: 1440, height: 900, alt: note.alt },
  );
}

export default async function ProjectPage(props: Props) {
  const { project, note } = await getProject(props);
  return (
    <main className={styles.page}>
      <ProjectData project={project} />
      <nav aria-label="Portfolio">
        <Link href="/">{author}</Link>
        <Link href="/#projects">← Selected projects</Link>
      </nav>
      <div className={styles.hero}>
        <div>
          <p className={styles.topic}>{note.topic}</p>
          <h1>{project.name}<span>.</span></h1>
          <p>{project.description}</p>
          <div className={styles.actions}>
            <a href={project.demo}>Live demo ↗</a>
            <a href={github + "/" + project.repo}>Source on GitHub ↗</a>
          </div>
        </div>
        <Image src={"/projects/" + project.id + "-hero.jpg"} width={1440} height={900}
          alt={note.alt} sizes="(max-width: 760px) 90vw, 50vw" preload />
      </div>
      <section className={styles.detail}>
        <div>
          <h2>{note.question}</h2>
          <p>{note.answer}</p>
          <p>{note.example}</p>
        </div>
        <div>
          <h2>Tech stack</h2>
          <p>{project.tools}</p>
          <p>Built by <Link href="/#about">{author}</Link>, a software engineer based in Mumbai, India.</p>
        </div>
      </section>
      <nav aria-label="More projects">
        {projects.filter(item => item !== project).map(item => (
          <Link key={item.id} href={"/projects/" + item.id}>{item.name} →</Link>
        ))}
      </nav>
    </main>
  );
}
