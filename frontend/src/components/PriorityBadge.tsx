import { Badge } from "@chakra-ui/react";
import { TicketPriority } from "../types";

interface Props {
  priority: TicketPriority;
}

const priorityColorMap: Record<TicketPriority, string> = {
  Low: "gray",
  Medium: "yellow",
  High: "red",
};

export function PriorityBadge({ priority }: Props) {
  return (
    <Badge colorScheme={priorityColorMap[priority]} variant="outline">
      {priority}
    </Badge>
  );
}
