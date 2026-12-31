import { contacts } from "./contacts";
import { projects, github } from "./projects";
import { author, homeTitle, homeDescription, origin, role, skills } from "./site";

const person = {
  "@type": "Person",
  "@id": origin + "/#neha",
  name: author,
  jobTitle: role,
  url: origin + "/",
};

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function ProfileData() {
  return <JsonLd data={{
    "@type": "ProfilePage",
    "@id": origin + "/#profile",
    url: origin + "/",
    name: homeTitle,
    description: homeDescription,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", name: author, url: origin + "/" },
    mainEntity: {
      ...person,
      image: origin + "/hero/neha.webp",
      address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: "Screenplayers Private Limited" },
      sameAs: [contacts.GitHub, contacts.LinkedIn, contacts.Instagram],
      knowsAbout: ["PERN stack", "AWS", "AI automation", ...Object.values(skills).flat()],
    },
    hasPart: projects.map(({ name, id, description }) => ({
      "@type": "WebPage", name, description, url: origin + "/projects/" + id,
    })),
  }} />;
}

export function ProjectData({ project }: { project: typeof projects[number] }) {
  const url = origin + "/projects/" + project.id;
  return <JsonLd data={{
    "@type": "WebPage",
    name: project.name,
    url,
    description: project.description,
    author: person,
    mainEntity: {
      "@type": "SoftwareSourceCode",
      "@id": url + "#code",
      name: project.name,
      description: project.description,
      author: person,
      image: origin + "/projects/" + project.id + "-hero.jpg",
      codeRepository: github + "/" + project.repo,
      url: project.demo,
      keywords: project.tools.split(" · "),
    },
  }} />;
}
