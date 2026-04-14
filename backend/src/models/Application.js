import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    numberOfDays: {
      type: Number,
      required: true,
      min: 1,
    },
    type: {
      type: String,
      enum: ["Leave", "OD"],
      required: true,
    },
    reason: {
      type: String,
      required: true,
      trim: true,
    },
    documentUrl: {
      type: String,
    },
    staffStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    hodStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    finalStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    approvedByStaff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    approvedByHod: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    staffRemarks: {
      type: String,
      default: "",
    },
    hodRemarks: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
