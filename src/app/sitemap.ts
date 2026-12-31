import type { MetadataRoute } from "next";
import { projects } from "./projects";
import { origin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: origin + "/" },
    ...projects.map(({ id }) => ({ url: origin + "/projects/" + id })),
  ];
}
