import { Box } from "@chakra-ui/react";

export function Card({ children, ...props }) {
  return (
    <Box
      bg="white"
      borderWidth="1px"
      borderRadius="xl"
      boxShadow="sm"
      p="5"
      {...props}
    >
      {children}
    </Box>
  );
}
