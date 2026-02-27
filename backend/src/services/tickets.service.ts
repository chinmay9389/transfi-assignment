import { Ticket, TicketDocument, TicketPriority, TicketStatus } from "../models/Ticket";

export interface CreateTicketInput {
  subject: string;
  message: string;
  priority: TicketPriority;
}

export interface UpdateTicketStatusInput {
  status: TicketStatus;
}

export async function createTicket(input: CreateTicketInput): Promise<TicketDocument> {
  return Ticket.create(input);
}

export async function listTickets(): Promise<TicketDocument[]> {
  return Ticket.find().sort({ createdAt: -1 }).exec();
}

export async function updateTicketStatus(
  id: string,
  input: UpdateTicketStatusInput
): Promise<TicketDocument | null> {
  return Ticket.findByIdAndUpdate(id, { status: input.status }, { new: true }).exec();
}
