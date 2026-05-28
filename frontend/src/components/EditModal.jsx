import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Input,
  Text,
  VStack,
  HStack,
  Flex,
  Portal,
} from "@chakra-ui/react";
import { useColorMode } from "./ui/color-mode";
import { useProductStore } from "../store/useProductStore";
import { LuX, LuCheck } from "react-icons/lu";

const EditModal = ({ product, isOpen, onClose }) => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const { updateProduct } = useProductStore();

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
  });
  const [status, setStatus] = useState({ msg: "", ok: null });
  const [loading, setLoading] = useState(false);

  // Sync form when product changes
  useEffect(() => {
    if (product) {
      setForm({ name: product.name, price: product.price, image: product.image });
      setStatus({ msg: "", ok: null });
    }
  }, [product]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setLoading(true);
    const result = await updateProduct(product._id, form);
    setStatus({ msg: result.message, ok: result.success });
    setLoading(false);
    if (result.success) {
      setTimeout(() => onClose(), 900);
    }
  };

  if (!isOpen || !product) return null;

  const bg = isDark ? "#1A1A1A" : "#F5F0E8";
  const surface = isDark ? "#242424" : "#EEEADE";
  const border = isDark ? "#2D2D2D" : "#DDD6C8";
  const label = isDark ? "#999" : "#7A7060";
  const text = isDark ? "#F5F0E8" : "#1A1A1A";
  const accent = "#C8A96E";

  return (
    <Portal>
      {/* Overlay */}
      <Box
        position="fixed"
        inset={0}
        bg="blackAlpha.600"
        zIndex={200}
        onClick={onClose}
        backdropFilter="blur(4px)"
      />

      {/* Modal panel */}
      <Box
        position="fixed"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        zIndex={201}
        bg={bg}
        border={`1px solid ${border}`}
        borderRadius="none"
        p={8}
        w={{ base: "90vw", md: "480px" }}
        boxShadow="0 32px 80px rgba(0,0,0,0.25)"
      >
        {/* Header */}
        <Flex justify="space-between" align="flex-start" mb={6}>
          <Box>
            <Text
              fontSize="xs"
              letterSpacing="0.12em"
              color={accent}
              fontWeight="600"
              mb={1}
            >
              EDITING PRODUCT
            </Text>
            <Text
              fontFamily="'Playfair Display', serif"
              fontSize="2xl"
              fontWeight="700"
              color={text}
              lineHeight={1.2}
            >
              {product.name}
            </Text>
          </Box>
          <Box
            as="button"
            onClick={onClose}
            color={label}
            _hover={{ color: text }}
            transition="color 0.2s"
            mt={1}
          >
            <LuX size={20} />
          </Box>
        </Flex>

        {/* Form */}
        <VStack gap={4} align="stretch">
          {[
            { label: "Product Name", name: "name", placeholder: "e.g. Marble Table Lamp" },
            { label: "Price (USD)", name: "price", placeholder: "e.g. 299" },
            { label: "Image URL", name: "image", placeholder: "https://..." },
          ].map((field) => (
            <Box key={field.name}>
              <Text fontSize="xs" letterSpacing="0.08em" color={label} mb={1} fontWeight="600">
                {field.label.toUpperCase()}
              </Text>
              <Input
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                bg={surface}
                border={`1px solid ${border}`}
                borderRadius="none"
                color={text}
                _placeholder={{ color: label }}
                _focus={{ borderColor: accent, boxShadow: "none" }}
                px={4}
                py={5}
                fontSize="sm"
              />
            </Box>
          ))}
        </VStack>

        {/* Status message */}
        {status.msg && (
          <Text
            mt={4}
            fontSize="sm"
            color={status.ok ? "#6DBD8A" : "#E05A4E"}
            fontWeight="500"
          >
            {status.ok ? "✓ " : "✗ "}
            {status.msg}
          </Text>
        )}

        {/* Actions */}
        <HStack mt={6} gap={3}>
          <Button
            onClick={handleSubmit}
            loading={loading}
            flex={1}
            bg={accent}
            color="#1A1A1A"
            borderRadius="none"
            fontWeight="700"
            letterSpacing="0.06em"
            fontSize="xs"
            py={6}
            _hover={{ bg: "#B8996E", transform: "translateY(-1px)" }}
            transition="all 0.2s"
          >
            <LuCheck style={{ marginRight: "6px" }} />
            SAVE CHANGES
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            flex={1}
            borderColor={border}
            color={text}
            borderRadius="none"
            fontWeight="600"
            letterSpacing="0.06em"
            fontSize="xs"
            py={6}
            _hover={{ bg: surface }}
          >
            CANCEL
          </Button>
        </HStack>
      </Box>
    </Portal>
  );
};

export default EditModal;
