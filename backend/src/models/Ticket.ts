import { Schema, model, Document } from "mongoose";

export type TicketPriority = "Low" | "Medium" | "High";
export type TicketStatus = "NEW" | "INVESTIGATING" | "RESOLVED";

export interface TicketDocument extends Document {
  subject: string;
  message: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: Date;
  updatedAt: Date;
}

const ticketSchema = new Schema<TicketDocument>(
  {
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true,
      default: "Low",
    },
    status: {
      type: String,
      enum: ["NEW", "INVESTIGATING", "RESOLVED"],
      required: true,
      default: "NEW",
    },
  },
  {
    timestamps: true,
  }
);

export const Ticket = model<TicketDocument>("Ticket", ticketSchema);
