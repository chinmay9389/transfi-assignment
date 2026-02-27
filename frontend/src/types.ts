export type TicketPriority = "Low" | "Medium" | "High";
export type TicketStatus = "NEW" | "INVESTIGATING" | "RESOLVED";

export interface Ticket {
  _id: string;
  subject: string;
  message: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
}
