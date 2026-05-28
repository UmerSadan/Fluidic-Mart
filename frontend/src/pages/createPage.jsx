import { useState } from "react";
import {
  Box,
  Text,
  Input,
  VStack,
  Flex,
  Image,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { useColorMode } from "../components/ui/color-mode";
import { useProductStore } from "../store/useProductStore";
import { LuArrowLeft, LuCheck } from "react-icons/lu";

const CreatePage = () => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const { createProduct } = useProductStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", price: "", image: "" });
  const [status, setStatus] = useState({ msg: "", ok: null });
  const [loading, setLoading] = useState(false);

  const bg = isDark ? "#111111" : "#F5F0E8";
  const surface = isDark ? "#1A1A1A" : "#EEEADE";
  const border = isDark ? "#2D2D2D" : "#DDD6C8";
  const text = isDark ? "#F5F0E8" : "#1A1A1A";
  const sub = isDark ? "#888" : "#8A8070";
  const accent = "#C8A96E";

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await createProduct(form);
    setStatus({ msg: result.message, ok: result.success });
    setLoading(false);
    if (result.success) {
      setTimeout(() => {
        navigate("/");
      }, 1200);
    }
  };

  const fields = [
    { label: "Product Name", name: "name", placeholder: "e.g. Marble Table Lamp", type: "text" },
    { label: "Price (USD)", name: "price", placeholder: "e.g. 299", type: "number" },
    { label: "Image URL", name: "image", placeholder: "https://example.com/image.jpg", type: "url" },
  ];

  return (
    <Box bg={bg} minH="calc(100vh - 65px)" px={{ base: 4, md: 10 }} py={12}>
      <Box maxW="1200px" mx="auto">

        {/* Back link */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <Flex align="center" gap={2} mb={10} color={sub} _hover={{ color: text }} transition="color 0.2s" w="fit-content">
            <LuArrowLeft size={14} />
            <Text fontSize="xs" letterSpacing="0.1em" fontWeight="600">
              BACK TO COLLECTION
            </Text>
          </Flex>
        </Link>

        <Flex gap={16} direction={{ base: "column", lg: "row" }} align={{ lg: "flex-start" }}>

          {/* Left — Form */}
          <Box flex={1}>
            {/* Heading */}
            <Text
              fontSize="xs"
              letterSpacing="0.16em"
              color={accent}
              fontWeight="700"
              mb={2}
            >
              NEW LISTING
            </Text>
            <Text
              fontFamily="'Playfair Display', serif"
              fontSize={{ base: "3xl", md: "4xl" }}
              fontWeight="900"
              color={text}
              lineHeight={1.05}
              letterSpacing="-0.03em"
              mb={2}
            >
              ADD A PRODUCT
            </Text>
            <Box h="1px" w="60px" bg={accent} mb={10} />

            {/* Form */}
            <Box as="form" onSubmit={handleSubmit}>
              <VStack gap={6} align="stretch">
                {fields.map((field) => (
                  <Box key={field.name}>
                    <Text
                      fontSize="xs"
                      letterSpacing="0.1em"
                      color={sub}
                      fontWeight="700"
                      mb={2}
                    >
                      {field.label.toUpperCase()}
                    </Text>
                    <Input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      bg={surface}
                      border={`1px solid ${border}`}
                      borderRadius="none"
                      color={text}
                      _placeholder={{ color: sub, fontSize: "sm" }}
                      _focus={{ borderColor: accent, boxShadow: "none", bg: isDark ? "#242424" : "#F5F0E8" }}
                      px={4}
                      py={6}
                      fontSize="sm"
                      transition="all 0.2s"
                    />
                  </Box>
                ))}

                {/* Status message */}
                {status.msg && (
                  <Box
                    p={4}
                    border={`1px solid ${status.ok ? "#6DBD8A" : "#E05A4E"}`}
                    bg={status.ok ? "rgba(109,189,138,0.08)" : "rgba(224,90,78,0.08)"}
                  >
                    <Text
                      fontSize="sm"
                      color={status.ok ? "#6DBD8A" : "#E05A4E"}
                      fontWeight="500"
                    >
                      {status.ok ? "✓ " : "✗ "}
                      {status.msg}
                    </Text>
                  </Box>
                )}

                {/* Submit */}
                <Box
                  as="button"
                  type="submit"
                  bg={loading ? sub : accent}
                  color="#1A1A1A"
                  py={5}
                  fontWeight="800"
                  letterSpacing="0.1em"
                  fontSize="sm"
                  border="none"
                  cursor={loading ? "not-allowed" : "pointer"}
                  transition="all 0.2s"
                  _hover={!loading ? { bg: "#B8996E", transform: "translateY(-2px)" } : {}}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  gap={2}
                  disabled={loading}
                  w="100%"
                >
                  {loading ? "SAVING..." : (
                    <>
                      <LuCheck size={16} />
                      ADD TO COLLECTION
                    </>
                  )}
                </Box>
              </VStack>
            </Box>
          </Box>

          {/* Right — Live preview */}
          <Box
            flex={1}
            display={{ base: "none", lg: "block" }}
            position="sticky"
            top="90px"
          >
            <Text
              fontSize="xs"
              letterSpacing="0.1em"
              color={sub}
              fontWeight="700"
              mb={4}
            >
              LIVE PREVIEW
            </Text>

            <Box
              bg={surface}
              border={`1px solid ${border}`}
              overflow="hidden"
            >
              {/* Preview image */}
              <Box h="280px" bg={isDark ? "#2D2D2D" : "#E0D8CC"} overflow="hidden">
                {form.image ? (
                  <Image
                    src={form.image}
                    alt="Preview"
                    w="100%"
                    h="100%"
                    objectFit="cover"
                    fallback={
                      <Flex h="280px" align="center" justify="center">
                        <Text fontSize="xs" color={sub} letterSpacing="0.1em">
                          INVALID URL
                        </Text>
                      </Flex>
                    }
                  />
                ) : (
                  <Flex h="100%" align="center" justify="center" direction="column" gap={2}>
                    <Text fontSize="xs" color={sub} letterSpacing="0.1em">
                      IMAGE PREVIEW
                    </Text>
                    <Text fontSize="9px" color={isDark ? "#555" : "#B0A898"} letterSpacing="0.08em">
                      PASTE A URL ABOVE
                    </Text>
                  </Flex>
                )}
              </Box>

              {/* Preview details */}
              <Box p={5}>
                <Text
                  fontFamily="'Playfair Display', serif"
                  fontSize="xl"
                  fontWeight="700"
                  color={form.name ? text : sub}
                  lineHeight={1.3}
                  mb={3}
                >
                  {form.name || "Product Name"}
                </Text>
                <Box h="1px" bg={border} mb={3} />
                <Text
                  fontSize="2xl"
                  fontWeight="800"
                  color={form.price ? text : sub}
                  letterSpacing="-0.02em"
                >
                  {form.price
                    ? isNaN(form.price)
                      ? form.price
                      : `$${parseFloat(form.price).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
                    : "$0.00"}
                </Text>
              </Box>
            </Box>
          </Box>
        </Flex>

      </Box>
    </Box>
  );
};

export default CreatePage;
