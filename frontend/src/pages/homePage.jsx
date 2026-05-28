import { useEffect } from "react";
import {
  Box,
  Text,
  SimpleGrid,
  Flex,
  Spinner,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { useColorMode } from "../components/ui/color-mode";
import { useProductStore } from "../store/useProductStore";
import ProductCard from "../components/ProductCard";
import { LuPackageOpen } from "react-icons/lu";

const HomePage = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const { products, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const bg = isDark ? "#111111" : "#F5F0E8";
  const text = isDark ? "#F5F0E8" : "#1A1A1A";
  const sub = isDark ? "#888" : "#8A8070";
  const accent = "#C8A96E";
  const border = isDark ? "#2D2D2D" : "#DDD6C8";

  return (
    <Box bg={bg} minH="calc(100vh - 65px)" px={{ base: 4, md: 10 }} py={12}>
      <Box maxW="1200px" mx="auto">

        {/* Header block */}
        <Box mb={12}>
          <Text
            fontSize="xs"
            letterSpacing="0.16em"
            color={accent}
            fontWeight="700"
            mb={2}
          >
            SINCE 1993
          </Text>
          <Text
            fontFamily="'Playfair Display', serif"
            fontSize={{ base: "3xl", md: "5xl" }}
            fontWeight="900"
            color={text}
            lineHeight={1.05}
            letterSpacing="-0.03em"
            mb={4}
          >
            ALL PRODUCTS
          </Text>
          <Box h="1px" w="60px" bg={accent} />
        </Box>

        {/* Product grid */}
        {products.length === 0 ? (
          <Flex direction="column" align="center" justify="center" py={24} gap={5}>
            <Box color={sub}>
              <LuPackageOpen size={56} strokeWidth={1} />
            </Box>
            <VStack gap={1}>
              <Text
                fontFamily="'Playfair Display', serif"
                fontSize="2xl"
                fontWeight="700"
                color={text}
              >
                No Products Yet
              </Text>
              <Text fontSize="sm" color={sub} maxW="320px" textAlign="center">
                Your collection is empty. Start by adding your first product.
              </Text>
            </VStack>
            <Link to="/create" style={{ textDecoration: "none" }}>
              <Box
                as="button"
                bg={accent}
                color="#1A1A1A"
                px={6}
                py={3}
                fontSize="xs"
                fontWeight="700"
                letterSpacing="0.1em"
                transition="all 0.2s"
                _hover={{ bg: "#B8996E", transform: "translateY(-2px)" }}
              >
                ADD FIRST PRODUCT
              </Box>
            </Link>
          </Flex>
        ) : (
          <>
            <Text fontSize="xs" color={sub} letterSpacing="0.06em" mb={6}>
              {products.length} {products.length === 1 ? "ITEM" : "ITEMS"} IN COLLECTION
            </Text>
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap={6}>
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </SimpleGrid>
          </>
        )}

        {/* Footer stripe */}
        <Box mt={20} pt={8} borderTop={`1px solid ${border}`}>
          <Flex justify="space-between" align="center" flexWrap="wrap" gap={4}>
            <Text
              fontFamily="'Playfair Display', serif"
              fontSize={{ base: "4xl", md: "6xl" }}
              fontWeight="900"
              color={isDark ? "#2D2D2D" : "#E0D8CC"}
              letterSpacing="-0.04em"
              lineHeight={1}
              userSelect="none"
            >
              JK Store
            </Text>
            <Text fontSize="xs" color={sub} letterSpacing="0.08em">
              MADE WITH MERN STACK
            </Text>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default HomePage;
