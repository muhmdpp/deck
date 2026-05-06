import fs from "fs/promises";
import path from "path";

const projectsDirectory = path.join(process.cwd(), "public", "projects");

export async function getProjects() {
  try {
    const folders = await fs.readdir(projectsDirectory);
    const projects = [];

    for (const folder of folders) {
      const projectPath = path.join(projectsDirectory, folder, "project.json");
      try {
        const fileContents = await fs.readFile(projectPath, "utf8");
        projects.push(JSON.parse(fileContents));
      } catch (err) {
        // Skip if project.json doesn't exist
      }
    }

    return projects.sort((a, b) => new Date(b.updated) - new Date(a.updated));
  } catch (error) {
    console.error("Error reading projects:", error);
    return [];
  }
}

export async function getProjectBySlug(slug) {
  try {
    const projectPath = path.join(projectsDirectory, slug, "project.json");
    const fileContents = await fs.readFile(projectPath, "utf8");
    return JSON.parse(fileContents);
  } catch (error) {
    return null;
  }
}

export async function getFeedbackBySlug(slug) {
  try {
    const feedbackPath = path.join(projectsDirectory, slug, "feedback.json");
    const fileContents = await fs.readFile(feedbackPath, "utf8");
    return JSON.parse(fileContents);
  } catch (error) {
    return [];
  }
}
