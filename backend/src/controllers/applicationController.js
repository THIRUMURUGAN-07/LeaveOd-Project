import path from "path";
import Application from "../models/Application.js";

const populateOptions = [
  { path: "student", select: "name email department role" },
  { path: "approvedByStaff", select: "name email role" },
  { path: "approvedByHod", select: "name email role" },
];

export const createApplication = async (req, res) => {
  const { startDate, endDate, numberOfDays, type, reason } = req.body;

  if (!startDate || !endDate || !numberOfDays || !type || !reason) {
    return res.status(400).json({ message: "Please fill all required fields" });
  }

  const documentUrl = req.file
    ? `/uploads/${path.basename(req.file.path)}`
    : "";

  const application = await Application.create({
    student: req.user._id,
    studentName: req.user.name,
    startDate,
    endDate,
    numberOfDays,
    type,
    reason,
    documentUrl,
  });

  const populated = await application.populate(populateOptions);
  return res.status(201).json(populated);
};

export const getApplications = async (req, res) => {
  const { status } = req.query;
  const query = {};

  if (req.user.role === "student") {
    query.student = req.user._id;
  }

  if (req.user.role === "staff") {
    query.staffStatus = status || "Pending";
  }

  if (req.user.role === "hod") {
    if ((status || "Pending") === "Pending") {
      query.staffStatus = "Approved";
      query.hodStatus = "Pending";
    } else {
      query.finalStatus = status;
    }
  }

  const applications = await Application.find(query)
    .populate(populateOptions)
    .sort({ createdAt: -1 });

  return res.json(applications);
};

export const getMyApplications = async (req, res) => {
  const applications = await Application.find({ student: req.user._id })
    .populate(populateOptions)
    .sort({ createdAt: -1 });

  return res.json(applications);
};

export const getApplicationStats = async (req, res) => {
  const [total, pending, approved, rejected, leaveCount, odCount] = await Promise.all([
    Application.countDocuments(),
    Application.countDocuments({ finalStatus: "Pending" }),
    Application.countDocuments({ finalStatus: "Approved" }),
    Application.countDocuments({ finalStatus: "Rejected" }),
    Application.countDocuments({ type: "Leave" }),
    Application.countDocuments({ type: "OD" }),
  ]);

  return res.json({
    total,
    pending,
    approved,
    rejected,
    leaveCount,
    odCount,
  });
};

export const reviewByStaff = async (req, res) => {
  const { status, remarks } = req.body;
  const application = await Application.findById(req.params.id);

  if (!["Approved", "Rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid review status" });
  }

  if (!application) {
    return res.status(404).json({ message: "Application not found" });
  }

  if (application.staffStatus !== "Pending") {
    return res.status(400).json({ message: "Staff review already completed" });
  }

  application.staffStatus = status;
  application.staffRemarks = remarks || "";
  application.approvedByStaff = req.user._id;

  if (status === "Rejected") {
    application.hodStatus = "Rejected";
    application.finalStatus = "Rejected";
  }

  await application.save();
  const populated = await application.populate(populateOptions);
  return res.json(populated);
};

export const reviewByHod = async (req, res) => {
  const { status, remarks } = req.body;
  const application = await Application.findById(req.params.id);

  if (!["Approved", "Rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid review status" });
  }

  if (!application) {
    return res.status(404).json({ message: "Application not found" });
  }

  if (application.staffStatus !== "Approved") {
    return res.status(400).json({ message: "Application must be staff approved first" });
  }

  if (application.hodStatus !== "Pending") {
    return res.status(400).json({ message: "HOD review already completed" });
  }

  application.hodStatus = status;
  application.hodRemarks = remarks || "";
  application.approvedByHod = req.user._id;
  application.finalStatus = status;

  await application.save();
  const populated = await application.populate(populateOptions);
  return res.json(populated);
};
