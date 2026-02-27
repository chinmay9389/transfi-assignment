import { Router } from "express";
import {
  handleCreateTicket,
  handleListTickets,
  handleUpdateTicketStatus,
} from "../controllers/tickets.controller";

const router = Router();

router.post("/", handleCreateTicket);
router.get("/", handleListTickets);
router.patch("/:id", handleUpdateTicketStatus);

export default router;
