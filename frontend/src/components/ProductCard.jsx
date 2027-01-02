import { Box, Heading, HStack, IconButton, Image, Text } from "@chakra-ui/react";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { useColorModeValue } from "./ui/color-mode";
import { useProductStore } from "../store/product.js";
import { toaster } from "./ui/toaster";

const ProductCard = ({ product }) => {
  const textColor = useColorModeValue("gray.600", "gray.200");
  const bg = useColorModeValue("white", "gray.800");

  const { deleteProduct } = useProductStore();

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
    toaster.create({
      title: success ? "Success" : "Error",
      description: message,
      type: success ? "success" : "error",
      closable: true,
    });
  };

  return (
    <Box
      shadow="lg"
      rounded="lg"
      overflow="hidden"
      transition="all 0.3s"
      _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
      bg={bg}
    >
      <Image
        src={product.image}
        alt={product.name}
        h={48}
        w="full"
        objectFit="cover"
      />

      <Box p={4}>
        <Heading as="h3" size="md" mb={2}>
            {product.name}
        </Heading>

        <Text fontWeight="bold" fontSize="xl" color={textColor} mb={4}>
            ${product.price}
        </Text>

        <HStack spacing={2}>
            <IconButton aria-label="Edit product" colorPalette="blue">
              <LuPencil />
            </IconButton>
            <IconButton aria-label="Delete product" onClick={() => handleDeleteProduct(product._id)} colorPalette="red">
              <LuTrash2 />
            </IconButton>
        </HStack>
      </Box>
    </Box>
  );
};

export default ProductCard;
