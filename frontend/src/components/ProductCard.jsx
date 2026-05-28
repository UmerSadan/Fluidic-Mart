import { useState } from "react";
import {
  Box,
  Text,
  Image,
  Flex,
  IconButton,
  Badge,
} from "@chakra-ui/react";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { useColorMode } from "./ui/color-mode";
import { useProductStore } from "../store/useProductStore";
import EditModal from "./EditModal";

const ProductCard = ({ product }) => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const { deleteProduct } = useProductStore();
  const [editOpen, setEditOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const bg = isDark ? "#1A1A1A" : "#F5F0E8";
  const surface = isDark ? "#242424" : "#EEEADE";
  const border = isDark ? "#2D2D2D" : "#DDD6C8";
  const text = isDark ? "#F5F0E8" : "#1A1A1A";
  const sub = isDark ? "#888" : "#8A8070";
  const accent = "#C8A96E";

  const handleDelete = async () => {
    setDeleting(true);
    await deleteProduct(product._id);
    setDeleting(false);
  };

  // Format price as currency if numeric
  const displayPrice = isNaN(product.price)
    ? product.price
    : `$${parseFloat(product.price).toLocaleString("en-US", {
        minimumFractionDigits: 2,
      })}`;

  return (
    <>
      <Box
        bg={bg}
        border={`1px solid ${border}`}
        overflow="hidden"
        role="group"
        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        _hover={{
          transform: "translateY(-6px)",
          boxShadow: isDark
            ? "0 20px 60px rgba(0,0,0,0.5)"
            : "0 20px 60px rgba(0,0,0,0.12)",
          borderColor: accent,
        }}
        position="relative"
      >
        {/* Image wrapper */}
        <Box overflow="hidden" h="240px" bg={surface}>
          <Image
            src={product.image}
            alt={product.name}
            w="100%"
            h="100%"
            objectFit="cover"
            transition="transform 0.5s ease"
            _groupHover={{ transform: "scale(1.06)" }}
            fallback={
              <Flex h="240px" align="center" justify="center" bg={surface}>
                <Text fontSize="xs" color={sub} letterSpacing="0.1em">
                  NO IMAGE
                </Text>
              </Flex>
            }
          />
        </Box>

        {/* Card body */}
        <Box p={5}>
          {/* Category badge (decorative) */}
          <Badge
            bg="transparent"
            color={accent}
            border={`1px solid ${accent}`}
            borderRadius="none"
            fontSize="9px"
            letterSpacing="0.14em"
            fontWeight="700"
            px={2}
            py={1}
            mb={3}
          >
            PRODUCT
          </Badge>

          {/* Name */}
          <Text
            fontFamily="'Playfair Display', serif"
            fontSize="lg"
            fontWeight="700"
            color={text}
            lineHeight={1.3}
            mb={1}
            noOfLines={2}
          >
            {product.name}
          </Text>

          {/* Divider line */}
          <Box h="1px" bg={border} my={3} />

          {/* Price + Actions row */}
          <Flex align="center" justify="space-between">
            <Text
              fontSize="xl"
              fontWeight="800"
              color={text}
              letterSpacing="-0.02em"
            >
              {displayPrice}
            </Text>

            <Flex gap={2}>
              <IconButton
                aria-label="Edit product"
                size="sm"
                variant="outline"
                borderColor={border}
                color={text}
                borderRadius="none"
                _hover={{ bg: accent, borderColor: accent, color: "#1A1A1A" }}
                transition="all 0.2s"
                onClick={() => setEditOpen(true)}
              >
                <LuPencil size={14} />
              </IconButton>

              <IconButton
                aria-label="Delete product"
                size="sm"
                variant="outline"
                borderColor={border}
                color={text}
                borderRadius="none"
                _hover={{ bg: "#E05A4E", borderColor: "#E05A4E", color: "white" }}
                transition="all 0.2s"
                onClick={handleDelete}
                loading={deleting}
              >
                <LuTrash2 size={14} />
              </IconButton>
            </Flex>
          </Flex>
        </Box>
      </Box>

      <EditModal
        product={product}
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
      />
    </>
  );
};

export default ProductCard;
