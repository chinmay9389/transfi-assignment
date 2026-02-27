import { Badge } from "@chakra-ui/react";
import { TicketStatus } from "../types";

interface Props {
  status: TicketStatus;
}

const statusColorMap: Record<TicketStatus, string> = {
  NEW: "blue",
  INVESTIGATING: "orange",
  RESOLVED: "green",
};

export function StatusBadge({ status }: Props) {
  return (
    <Badge colorScheme={statusColorMap[status]} variant="subtle">
      {status}
    </Badge>
  );
}
