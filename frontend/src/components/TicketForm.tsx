import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";
import { createTicket } from "../api/tickets";
import { TicketPriority, Ticket } from "../types";

interface Props {
  onCreated: (ticket: Ticket) => void;
}

const priorities: TicketPriority[] = ["Low", "Medium", "High"];

export function TicketForm({ onCreated }: Props) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("Low");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      toast({
        title: "Please fill in subject and message.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const ticket = await createTicket({ subject, message, priority });
      onCreated(ticket);
      setSubject("");
      setMessage("");
      setPriority("Low");
      toast({
        title: "Ticket created.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      const err = error as Error;
      toast({
        title: "Failed to create ticket.",
        description: err.message,
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <VStack align="stretch" spacing={4}>
        <FormControl isRequired>
          <FormLabel>Subject</FormLabel>
          <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Short summary" />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Message</FormLabel>
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe the issue in detail"
            rows={4}
          />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Priority</FormLabel>
          <Select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TicketPriority)}
          >
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </FormControl>
        <Button
          type="submit"
          colorScheme="blue"
          alignSelf="flex-start"
          isLoading={isSubmitting}
        >
          Submit Ticket
        </Button>
      </VStack>
    </Box>
  );
}
