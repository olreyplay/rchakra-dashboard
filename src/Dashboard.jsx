import { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Input,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Card } from "./components/Card";
import { KpiCard } from "./components/KpiCard";

const activitySeed = [
  {
    id: 1,
    type: "signup",
    title: "New user signed up",
    status: "New",
    time: "2m ago",
  },
  {
    id: 2,
    type: "payment",
    title: "Payment processed",
    status: "Success",
    time: "12m ago",
  },
  {
    id: 3,
    type: "error",
    title: "API error spike detected",
    status: "Warning",
    time: "35m ago",
  },
  {
    id: 4,
    type: "upgrade",
    title: "Plan upgraded to Pro",
    status: "Success",
    time: "1h ago",
  },
  {
    id: 5,
    type: "login",
    title: "Suspicious login blocked",
    status: "Warning",
    time: "3h ago",
  },
];

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all"); // all | success | warning | new

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activitySeed
      .filter((item) => (q ? item.title.toLowerCase().includes(q) : true))
      .filter((item) =>
        filter === "all" ? true : item.status.toLowerCase() === filter,
      );
  }, [query, filter]);

  return (
    <Box bg="gray.50" minH="100vh" color="gray.900">
      <Header />

      <Flex>
        <Sidebar />

        <Box flex="1">
          <Container py={{ base: "6", md: "10" }}>
            <Stack gap="8">
              {/* Top row */}
              <Stack gap="3">
                <Heading size="md">Overview</Heading>
                <Text color="gray.600">
                  Track key metrics and recent activity in a responsive layout.
                </Text>
              </Stack>

              {/* KPI grid */}
              <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="6">
                <KpiCard title="Users" value="12,430" delta="+12%" />
                <KpiCard title="Revenue" value="$9,840" delta="+8%" />
                <KpiCard title="Sessions" value="34,210" delta="+18%" />
                <KpiCard title="Errors" value="23" delta="-4%" negative />
              </SimpleGrid>

              {/* Activity */}
              <Card>
                <Stack gap="5">
                  <HStack justify="space-between" flexWrap="wrap" gap="3">
                    <Stack gap="1">
                      <Heading size="sm">Recent activity</Heading>
                      <Text fontSize="sm" color="gray.600">
                        Search and filter events (client-side).
                      </Text>
                    </Stack>

                    <HStack gap="3" flexWrap="wrap">
                      <Input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search activity…"
                        w={{ base: "full", sm: "260px" }}
                        bg="white"
                        _focus={{
                          borderColor: "brand.500",
                          boxShadow: "0 0 0 3px rgba(47,107,255,0.25)",
                        }}
                      />

                      <HStack
                        bg="gray.50"
                        borderWidth="1px"
                        borderRadius="lg"
                        p="1"
                      >
                        <FilterButton
                          label="All"
                          active={filter === "all"}
                          onClick={() => setFilter("all")}
                        />
                        <FilterButton
                          label="New"
                          active={filter === "new"}
                          onClick={() => setFilter("new")}
                        />
                        <FilterButton
                          label="Success"
                          active={filter === "success"}
                          onClick={() => setFilter("success")}
                        />
                        <FilterButton
                          label="Warning"
                          active={filter === "warning"}
                          onClick={() => setFilter("warning")}
                        />
                      </HStack>
                    </HStack>
                  </HStack>

                  <Stack gap="0">
                    {filtered.length === 0 ? (
                      <Box py="8">
                        <Text color="gray.600">No activity found.</Text>
                      </Box>
                    ) : (
                      filtered.map((item, idx) => (
                        <HStack
                          key={item.id}
                          justify="space-between"
                          py="3"
                          borderTopWidth={idx === 0 ? "0" : "1px"}
                        >
                          <Stack gap="0.5">
                            <Text fontWeight="600">{item.title}</Text>
                            <Text fontSize="sm" color="gray.600">
                              {item.time}
                            </Text>
                          </Stack>

                          <Badge
                            variant="subtle"
                            colorPalette={
                              item.status === "Success"
                                ? "green"
                                : item.status === "Warning"
                                  ? "orange"
                                  : "brand"
                            }
                          >
                            {item.status}
                          </Badge>
                        </HStack>
                      ))
                    )}
                  </Stack>
                </Stack>
              </Card>
            </Stack>
          </Container>
        </Box>
      </Flex>
    </Box>
  );
}

function Header() {
  return (
    <Box bg="white" borderBottomWidth="1px">
      <Container py="4">
        <HStack justify="space-between" gap="3" flexWrap="wrap">
          <HStack gap="3">
            <Box w="10" h="10" borderRadius="lg" bg="brand.500" />
            <Stack gap="0">
              <Text fontWeight="800">Pulse Dashboard</Text>
              <Text fontSize="sm" color="gray.600">
                Analytics & activity
              </Text>
            </Stack>
          </HStack>

          <HStack gap="3">
            <Button
              variant="outline"
              color="gray.100"
              borderColor="gray.300"
              _hover={{ bg: "gray.50", color: "gray.900" }}
              _active={{ bg: "gray.100" }}
            >
              Export
            </Button>

            <Button
              bg="brand.500"
              color="white"
              _hover={{ bg: "brand.600" }}
              _active={{ bg: "brand.700" }}
            >
              Create report
            </Button>
          </HStack>
        </HStack>
      </Container>
    </Box>
  );
}

function Sidebar() {
  return (
    <Box
      display={{ base: "none", md: "block" }}
      w="260px"
      bg="white"
      borderRightWidth="1px"
      minH="calc(100vh - 72px)"
      p="4"
    >
      <Stack gap="2">
        <Text fontSize="sm" color="gray.600" fontWeight="700">
          Navigation
        </Text>

        <NavItem active>Overview</NavItem>
        <NavItem>Reports</NavItem>
        <NavItem>Users</NavItem>
        <NavItem>Settings</NavItem>
      </Stack>
    </Box>
  );
}

function NavItem({ children, active }) {
  return (
    <Box
      px="3"
      py="2"
      borderRadius="lg"
      cursor="pointer"
      bg={active ? "brand.500" : "transparent"}
      color={active ? "white" : "gray.800"}
      _hover={{ bg: active ? "brand.600" : "gray.50" }}
      _active={{ bg: active ? "brand.700" : "gray.100" }}
      transition="background 0.15s"
    >
      <Text fontWeight={active ? "700" : "600"}>{children}</Text>
    </Box>
  );
}

function FilterButton({ label, active, onClick }) {
  return (
    <Button
      size="sm"
      onClick={onClick}
      bg={active ? "brand.500" : "transparent"}
      color={active ? "white" : "gray.800"}
      borderWidth="1px"
      borderColor={active ? "brand.500" : "gray.300"}
      _hover={{
        bg: active ? "brand.600" : "gray.100",
        color: active ? "white" : "gray.900",
      }}
      _active={{
        bg: active ? "brand.700" : "gray.200",
      }}
    >
      {label}
    </Button>
  );
}
