import { Ticket, TicketPriority, TicketStatus } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
const BASE_URL = `${API_BASE_URL}/api/tickets`;

export interface CreateTicketPayload {
  subject: string;
  message: string;
  priority: TicketPriority;
}

export interface UpdateTicketStatusPayload {
  status: TicketStatus;
}

export async function createTicket(payload: CreateTicketPayload): Promise<Ticket> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || "Failed to create ticket");
  }

  return res.json();
}

export async function getTickets(): Promise<Ticket[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch tickets");
  }
  return res.json();
}

export async function updateTicketStatus(
  id: string,
  payload: UpdateTicketStatusPayload
): Promise<Ticket> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || "Failed to update ticket");
  }

  return res.json();
}
