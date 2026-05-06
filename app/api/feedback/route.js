import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, message, projectSlug } = data;

    if (!name || !message || !projectSlug) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const feedbackPath = path.join(process.cwd(), "public", "projects", projectSlug, "feedback.json");
    
    let currentFeedback = [];
    try {
      const fileContents = await fs.readFile(feedbackPath, "utf8");
      currentFeedback = JSON.parse(fileContents);
    } catch (e) {
      // File doesn't exist, start with empty array
    }

    const newFeedback = {
      name,
      message,
      date: new Date().toISOString()
    };

    currentFeedback.unshift(newFeedback);

    await fs.writeFile(feedbackPath, JSON.stringify(currentFeedback, null, 2));

    return NextResponse.json({ success: true, feedback: newFeedback });
  } catch (error) {
    console.error("Error saving feedback:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
