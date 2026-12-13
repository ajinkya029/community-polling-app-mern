import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Poll from "../models/Poll.js";

dotenv.config();
if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required in .env");

await mongoose.connect(process.env.MONGODB_URI);
try {
  await User.deleteMany({});
  await Poll.deleteMany({});
  const password = await bcrypt.hash("password123", 12);
  const [member, creator] = await User.create([
    { name: "Alex Morgan", email: "member@example.com", password },
    { name: "Taylor Reed", email: "creator@example.com", password }
  ]);
  await Poll.create([
    {
      question: "Which feature should we build next?",
      description: "Help shape the community roadmap.",
      options: [
        { text: "Weekly discussion threads", votes: [member._id] },
        { text: "Community events", votes: [creator._id] },
        { text: "Member profiles", votes: [] }
      ],
      createdBy: creator._id
    },
    {
      question: "What is your preferred way to learn?",
      description: "Pick the format you find most useful.",
      options: [
        { text: "Short video lessons", votes: [member._id, creator._id] },
        { text: "Hands-on projects", votes: [member._id] },
        { text: "Articles and guides", votes: [] }
      ],
      createdBy: member._id
    },
    {
      question: "What time should our monthly meetup start?",
      options: [
        { text: "10:00 AM", votes: [] },
        { text: "2:00 PM", votes: [] },
        { text: "6:00 PM", votes: [] }
      ],
      createdBy: creator._id,
      isClosed: true
    }
  ]);
  console.log("Seed complete. Demo users: member@example.com / creator@example.com (password: password123)");
} finally {
  await mongoose.disconnect();
}
