import { Router } from "express";
import mongoose from "mongoose";
import Poll from "../models/Poll.js";
import auth from "../middleware/auth.js";

const router = Router();
const isExpired = poll => poll.endsAt && new Date(poll.endsAt) <= new Date();
const serialize = poll => {
  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes.length, 0);
  const userId = poll._viewerId?.toString();
  return {
    id: poll._id,
    question: poll.question,
    description: poll.description,
    options: poll.options.map(option => ({
      id: option._id,
      text: option.text,
      votes: option.votes.length,
      percentage: totalVotes ? Math.round(option.votes.length / totalVotes * 100) : 0
    })),
    totalVotes,
    createdBy: poll.createdBy ? { id: poll.createdBy._id, name: poll.createdBy.name } : null,
    createdAt: poll.createdAt,
    endsAt: poll.endsAt,
    isClosed: poll.isClosed || Boolean(isExpired(poll)),
    voted: userId ? poll.options.some(o => o.votes.some(v => v.toString() === userId)) : false,
    canManage: userId && poll.createdBy?._id.toString() === userId
  };
};

router.get("/", async (req, res, next) => {
  try {
    const { search = "", status = "all" } = req.query;
    const query = search ? { question: { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } } : {};
    let polls = await Poll.find(query).populate("createdBy", "name").sort({ createdAt: -1 }).limit(100);
    if (status === "active") polls = polls.filter(p => !p.isClosed && !isExpired(p));
    if (status === "closed") polls = polls.filter(p => p.isClosed || isExpired(p));
    const viewer = req.headers.authorization?.startsWith("Bearer ") ? null : null;
    void viewer;
    res.json({ polls: polls.map(p => serialize(p)) });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Poll not found." });
    const poll = await Poll.findById(req.params.id).populate("createdBy", "name");
    if (!poll) return res.status(404).json({ message: "Poll not found." });
    res.json({ poll: serialize(poll) });
  } catch (error) { next(error); }
});

router.post("/", auth, async (req, res, next) => {
  try {
    const { question, description = "", options, endsAt = null } = req.body;
    const cleanOptions = Array.isArray(options) ? [...new Set(options.map(o => String(o).trim()).filter(Boolean))] : [];
    if (!question?.trim()) return res.status(400).json({ message: "A poll question is required." });
    if (cleanOptions.length < 2 || cleanOptions.length > 6) return res.status(400).json({ message: "Add between 2 and 6 unique options." });
    if (endsAt && new Date(endsAt) <= new Date()) return res.status(400).json({ message: "Closing date must be in the future." });
    const poll = await Poll.create({
      question: question.trim(), description: description.trim(),
      options: cleanOptions.map(text => ({ text })), createdBy: req.user._id,
      endsAt: endsAt || null
    });
    await poll.populate("createdBy", "name");
    res.status(201).json({ poll: serialize(poll) });
  } catch (error) { next(error); }
});

router.post("/:id/vote", auth, async (req, res, next) => {
  try {
    const { optionId } = req.body;
    const poll = await Poll.findById(req.params.id).populate("createdBy", "name");
    if (!poll) return res.status(404).json({ message: "Poll not found." });
    if (poll.isClosed || isExpired(poll)) return res.status(400).json({ message: "This poll is closed." });
    if (!poll.options.id(optionId)) return res.status(400).json({ message: "Choose a valid option." });
    if (poll.options.some(o => o.votes.some(v => v.equals(req.user._id)))) return res.status(409).json({ message: "You have already voted in this poll." });
    await Poll.updateOne(
      { _id: poll._id, "options.votes": { $ne: req.user._id } },
      { $addToSet: { "options.$[selected].votes": req.user._id } },
      { arrayFilters: [{ "selected._id": optionId }] }
    );
    const updated = await Poll.findById(poll._id).populate("createdBy", "name");
    res.json({ poll: serialize(updated) });
  } catch (error) { next(error); }
});

router.patch("/:id/close", auth, async (req, res, next) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) return res.status(404).json({ message: "Poll not found." });
    if (!poll.createdBy.equals(req.user._id)) return res.status(403).json({ message: "Only the poll creator can close it." });
    poll.isClosed = true;
    await poll.save();
    await poll.populate("createdBy", "name");
    res.json({ poll: serialize(poll) });
  } catch (error) { next(error); }
});

router.delete("/:id", auth, async (req, res, next) => {
  try {
    const poll = await Poll.findById(req.params.id);
    if (!poll) return res.status(404).json({ message: "Poll not found." });
    if (!poll.createdBy.equals(req.user._id)) return res.status(403).json({ message: "Only the poll creator can delete it." });
    await poll.deleteOne();
    res.json({ message: "Poll deleted." });
  } catch (error) { next(error); }
});

export default router;
