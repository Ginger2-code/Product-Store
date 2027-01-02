import { useState } from "react";
import {
  Container,
  VStack,
  Heading,
  Box,
  Input,
  Button,
} from "@chakra-ui/react";
import { useColorModeValue } from "../components/ui/color-mode";
import { toaster } from "../components/ui/toaster";

import { useProductStore } from "../store/product.js"

const CreatePage = () => {
  const formBackground = useColorModeValue("white", "gray.800");
  const inputBorderColor = useColorModeValue("gray.300", "gray.600");
  const formBorderColor = useColorModeValue("gray.200", "gray.700");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });
  const {createProduct} = useProductStore();

  const handleAddProduct = async () => {
    const {success, message} = await createProduct(newProduct);
    if(!success) {
      toaster.create({
        title: "Error",
        description: message,
        type: "error",
        closable: true,
      })
    } else {
      toaster.create({
        title: "Success",
        description: message,
        type: "success",
        closable: true,
      });
    }
    setNewProduct({ name: "", price: "", image: ""});
  }

  return (
    <Container maxW="6xl" px={4}>
      <VStack gap={10}>
        <Heading as="h1" fontSize={{ base: "3xl", md: "4xl" }} textAlign="center" mt={4}>
          Create New Product
        </Heading>

        <Box
          w="full"
          maxW="2xl"
          bg={formBackground}
          p={6}
          rounded="lg"
          shadow="lg"
          borderWidth="1px"
          borderColor={formBorderColor}
        >
          <VStack gap={4}>
            <Input
              placeholder='Product Name'
              borderWidth="1px"
              borderColor={inputBorderColor}
              name="name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
            <Input
              placeholder='Price'
              borderWidth="1px"
              borderColor={inputBorderColor}
              name="price"
              type="number"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
            <Input
              placeholder='Image URL'
              borderWidth="1px"
              borderColor={inputBorderColor}
              name="image"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
            />
            <Button colorPalette="blue" onClick={handleAddProduct} w="full">
              Add Product
            </Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default CreatePage;
