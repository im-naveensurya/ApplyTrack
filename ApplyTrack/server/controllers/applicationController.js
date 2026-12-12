import { validationResult } from "express-validator";
import Application from "../models/Application.js";

export async function getApplications(req, res, next) {
  try {
    const { status, search, sort = "newest" } = req.query;
    const filter = { user: req.user._id };
    if (status && ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"].includes(status)) filter.status = status;
    if (search) filter.$or = [
      { companyName: { $regex: search, $options: "i" } },
      { role: { $regex: search, $options: "i" } }
    ];
    const sortOption = sort === "oldest" ? { appliedDate: 1 } : { appliedDate: -1 };
    const applications = await Application.find(filter).sort(sortOption);
    res.json({ applications });
  } catch (error) { next(error); }
}

export async function getApplication(req, res, next) {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json({ application });
  } catch (error) { next(error); }
}

export async function createApplication(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const application = await Application.create({ ...req.body, user: req.user._id });
    res.status(201).json({ application });
  } catch (error) { next(error); }
}

export async function updateApplication(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
    const allowed = ["companyName", "role", "location", "jobType", "status", "appliedDate", "interviewDate", "jobDescription", "notes"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json({ application });
  } catch (error) { next(error); }
}

export async function deleteApplication(req, res, next) {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!application) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application deleted successfully" });
  } catch (error) { next(error); }
}

export async function getStats(req, res, next) {
  try {
    const counts = await Application.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    const byStatus = Object.fromEntries(counts.map(item => [item._id, item.count]));
    const total = counts.reduce((sum, item) => sum + item.count, 0);
    res.json({ total, byStatus });
  } catch (error) { next(error); }
}
