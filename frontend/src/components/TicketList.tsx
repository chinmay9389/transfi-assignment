import { Box, IconButton, Table, Tbody, Td, Th, Thead, Tooltip, Tr, useToast } from "@chakra-ui/react";
import { CheckIcon, SearchIcon } from "@chakra-ui/icons";
import { Ticket, TicketStatus } from "../types";
import { StatusBadge } from "./StatusBadge";
import { PriorityBadge } from "./PriorityBadge";
import { updateTicketStatus } from "../api/tickets";

interface Props {
  tickets: Ticket[];
  onUpdated: (ticket: Ticket) => void;
}

const nextStatus: Record<TicketStatus, TicketStatus | null> = {
  NEW: "INVESTIGATING",
  INVESTIGATING: "RESOLVED",
  RESOLVED: null,
};

export function TicketList({ tickets, onUpdated }: Props) {
  const toast = useToast();

  const handleAdvanceStatus = async (ticket: Ticket) => {
    const target = nextStatus[ticket.status];
    if (!target) return;
    try {
      const updated = await updateTicketStatus(ticket._id, { status: target });
      onUpdated(updated);
      toast({
        title: "Status updated.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      const err = error as Error;
      toast({
        title: "Failed to update status.",
        description: err.message,
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };

  return (
    <Box overflowX="auto">
      <Table size="sm" variant="simple">
        <Thead>
          <Tr>
            <Th>Subject</Th>
            <Th>Message</Th>
            <Th>Priority</Th>
            <Th>Status</Th>
            <Th>Created</Th>
            <Th textAlign="center">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {tickets.map((ticket) => (
            <Tr key={ticket._id}>
              <Td maxW="220px" whiteSpace="nowrap" textOverflow="ellipsis" overflow="hidden">
                {ticket.subject}
              </Td>
              <Td maxW="320px" whiteSpace="nowrap" textOverflow="ellipsis" overflow="hidden">
                {ticket.message}
              </Td>
              <Td>
                <PriorityBadge priority={ticket.priority} />
              </Td>
              <Td>
                <StatusBadge status={ticket.status} />
              </Td>
              <Td>
                {new Date(ticket.createdAt).toLocaleString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Td>
              <Td textAlign="center">
                {nextStatus[ticket.status] ? (
                  <Tooltip label={`Mark as ${nextStatus[ticket.status]}`} hasArrow>
                    <IconButton
                      aria-label="Advance status"
                      size="sm"
                      icon={nextStatus[ticket.status] === "INVESTIGATING" ? <SearchIcon /> : <CheckIcon />}
                      onClick={() => handleAdvanceStatus(ticket)}
                    />
                  </Tooltip>
                ) : (
                  "-"
                )}
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
}
