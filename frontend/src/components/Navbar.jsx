import { Box, Flex, Text, Button, HStack, IconButton } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { PiStorefrontBold } from "react-icons/pi";
import { LuSun, LuMoon, LuPlus } from "react-icons/lu";
import { useColorMode } from "./ui/color-mode";

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";

  return (
    <Box
      as="nav"
      position="sticky"
      top={0}
      zIndex={100}
      bg={isDark ? "rgba(18,18,18,0.92)" : "rgba(245,240,232,0.92)"}
      backdropFilter="blur(12px)"
      borderBottom={isDark ? "1px solid #2D2D2D" : "1px solid #E0D8CC"}
      px={{ base: 4, md: 10 }}
      py={4}
    >
      <Flex align="center" justify="space-between" maxW="1200px" mx="auto">
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <HStack gap={2}>
            <Box
              bg={isDark ? "#C8A96E" : "#1A1A1A"}
              borderRadius="sm"
              p="5px"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <PiStorefrontBold
                size={18}
                color={isDark ? "#1A1A1A" : "#F5F0E8"}
              />
            </Box>
            <Text
              fontFamily="'Playfair Display', serif"
              fontSize="xl"
              fontWeight="800"
              letterSpacing="-0.02em"
              color={isDark ? "#F5F0E8" : "#1A1A1A"}
              lineHeight={1}
            >
              JK store
            </Text>
          </HStack>
        </Link>

        {/* Right side actions */}
        <HStack gap={3}>
          <Link to="/create" style={{ textDecoration: "none" }}>
            <Button
              size="sm"
              bg={isDark ? "#C8A96E" : "#1A1A1A"}
              color={isDark ? "#1A1A1A" : "#F5F0E8"}
              _hover={{
                bg: isDark ? "#B8996E" : "#333",
                transform: "translateY(-1px)",
              }}
              transition="all 0.2s"
              borderRadius="sm"
              fontWeight="600"
              letterSpacing="0.04em"
              fontSize="xs"
              px={4}
            >
              <LuPlus style={{ marginRight: "6px" }} />
              ADD PRODUCT
            </Button>
          </Link>

          <IconButton
            aria-label="Toggle color mode"
            onClick={toggleColorMode}
            size="sm"
            variant="outline"
            borderColor={isDark ? "#2D2D2D" : "#C8C0B4"}
            color={isDark ? "#C8A96E" : "#1A1A1A"}
            _hover={{ bg: isDark ? "#2D2D2D" : "#EDE8DE" }}
            borderRadius="sm"
          >
            {isDark ? <LuSun /> : <LuMoon />}
          </IconButton>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Navbar;
