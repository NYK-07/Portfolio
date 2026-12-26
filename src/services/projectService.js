// Replace these bodies with fetch() calls when the backend exists.
import { projects } from '../data/projects';

export async function getProjects() {
  return projects;
}
export async function getProject(slug) {
  return projects.find((p) => p.slug === slug) ?? null;
}
