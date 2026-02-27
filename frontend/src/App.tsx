import {
  Box,
  Container,
  Flex,
  Heading,
  Spinner,
  Stack,
  Text,
  useColorMode,
  useColorModeValue,
  IconButton,
} from "@chakra-ui/react";
import { MoonIcon, SunIcon } from "@chakra-ui/icons";
import { useEffect, useState } from "react";
import { Ticket } from "./types";
import { getTickets } from "./api/tickets";
import { TicketForm } from "./components/TicketForm";
import { TicketList } from "./components/TicketList";

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { colorMode, toggleColorMode } = useColorMode();

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getTickets();
        setTickets(data);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const handleCreated = (ticket: Ticket) => {
    setTickets((prev) => [ticket, ...prev]);
  };

  const handleUpdated = (ticket: Ticket) => {
    setTickets((prev) => prev.map((t) => (t._id === ticket._id ? ticket : t)));
  };

  const pageBg = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.900");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const headingColor = useColorModeValue("gray.900", "white");
  const subheadingColor = useColorModeValue("gray.600", "gray.300");
  const emptyStateColor = useColorModeValue("gray.500", "gray.400");

  return (
    <Box minH="100vh" bg={pageBg}>
      <Container maxW="6xl" py={8}>
        <Flex justify="space-between" align="center" mb={8}>
          <Box>
            <Heading size="lg" color={headingColor}>
              Merchant Support Dashboard
            </Heading>
            <Text color={subheadingColor} fontSize="sm">
              Create, track, and resolve merchant support inquiries.
            </Text>
          </Box>
          <IconButton
            aria-label="Toggle color mode"
            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
            onClick={toggleColorMode}
            variant="ghost"
          />
        </Flex>

        <Stack direction={{ base: "column", md: "row" }} spacing={8} align="flex-start">
          <Box
            flex="1"
            bg={cardBg}
            borderRadius="xl"
            p={6}
            boxShadow="xl"
            borderWidth="1px"
            borderColor={borderColor}
          >
            <Heading size="md" mb={4} color={headingColor}>
              New Support Inquiry
            </Heading>
            <TicketForm onCreated={handleCreated} />
          </Box>

          <Box
            flex="2"
            bg={cardBg}
            borderRadius="xl"
            p={6}
            boxShadow="xl"
            borderWidth="1px"
            borderColor={borderColor}
          >
            <Flex justify="space-between" align="center" mb={4}>
              <Heading size="md" color={headingColor}>
                Tickets
              </Heading>
              <Text fontSize="sm" color={subheadingColor}>
                {tickets.length} total
              </Text>
            </Flex>

            {isLoading ? (
              <Flex justify="center" py={8}>
                <Spinner size="lg" />
              </Flex>
            ) : tickets.length === 0 ? (
              <Text color={emptyStateColor}>No tickets yet. Create your first support inquiry.</Text>
            ) : (
              <TicketList tickets={tickets} onUpdated={handleUpdated} />
            )}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

export default App;

