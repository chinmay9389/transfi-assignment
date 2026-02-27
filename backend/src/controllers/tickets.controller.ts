import { Request, Response, NextFunction } from "express";
import { createTicket, listTickets, updateTicketStatus } from "../services/tickets.service";
import { TicketPriority, TicketStatus } from "../models/Ticket";

const PRIORITIES: TicketPriority[] = ["Low", "Medium", "High"];
const STATUSES: TicketStatus[] = ["NEW", "INVESTIGATING", "RESOLVED"];

export async function handleCreateTicket(req: Request, res: Response, next: NextFunction) {
  try {
    const { subject, message, priority } = req.body;

    if (!subject || !message || !priority) {
      return res.status(400).json({ message: "subject, message and priority are required" });
    }

    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({ message: "Invalid priority value" });
    }

    const ticket = await createTicket({ subject, message, priority });
    return res.status(201).json(ticket);
  } catch (err) {
    next(err);
  }
}

export async function handleListTickets(_req: Request, res: Response, next: NextFunction) {
  try {
    const tickets = await listTickets();
    return res.json(tickets);
  } catch (err) {
    next(err);
  }
}

export async function handleUpdateTicketStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "status is required" });
    }

    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const updated = await updateTicketStatus(id, { status });

    if (!updated) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    return res.json(updated);
  } catch (err) {
    next(err);
  }
}
