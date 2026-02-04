import { Heading, Stack, Text } from "@chakra-ui/react";
import { Card } from "./Card";

export function KpiCard({ title, value, delta, negative }) {
  return (
    <Card>
      <Stack gap="2">
        <Text fontSize="sm" color="gray.600">
          {title}
        </Text>

        <Heading size="lg">{value}</Heading>

        <Text fontSize="sm" color={negative ? "red.500" : "green.500"}>
          {delta}
        </Text>
      </Stack>
    </Card>
  );
}
