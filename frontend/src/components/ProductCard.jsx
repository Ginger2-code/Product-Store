import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  Heading,
  HStack,
  IconButton,
  Image,
  Input,
  Portal,
  Text,
  VStack,
} from "@chakra-ui/react";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import { useColorModeValue } from "./ui/color-mode";
import { useProductStore } from "../store/product.js";
import { toaster } from "./ui/toaster";

const ProductCard = ({ product }) => {
  const [updatedProduct, setUpdateProduct] = useState(product);
  const textColor = useColorModeValue("gray.600", "gray.200");
  const bg = useColorModeValue("white", "gray.800");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { deleteProduct, updateProduct } = useProductStore();

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
    toaster.create({
      title: success ? "Success" : "Error",
      description: message,
      type: success ? "success" : "error",
      closable: true,
    });
  };

  const handleUpdateProduct = async (pid, updatedProduct) => {
    const { success, message } = await updateProduct(pid, updatedProduct);
    toaster.create({
      title: success ? "Success" : "Error",
      description: message,
      type: success ? "success" : "error",
      closable: true,
    });
    if (success) setIsEditOpen(false);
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
          <IconButton
            aria-label="Edit product"
            onClick={() => setIsEditOpen(true)}
            colorPalette="blue"
          >
            <LuPencil />
          </IconButton>
          <IconButton
            aria-label="Delete product"
            onClick={() => handleDeleteProduct(product._id)}
            colorPalette="red"
          >
            <LuTrash2 />
          </IconButton>
        </HStack>
      </Box>

      <Dialog.Root
        open={isEditOpen}
        onOpenChange={(event) => setIsEditOpen(event.open)}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Update Product</Dialog.Title>
              </Dialog.Header>
              <Dialog.CloseTrigger />
              <Dialog.Body>
                <VStack spacing={4}>
                  <Input placeholder="Product Name" name="name" defaultValue={updatedProduct.name} 
                   onChange={(e) => setUpdateProduct({ ...updatedProduct, name: e.target.value })}
                  />
                  <Input placeholder="Price" name="price" type="number" defaultValue={updatedProduct.price} 
                   onChange={(e) => setUpdateProduct({ ...updatedProduct, price: parseFloat(e.target.value) })}
                  />
                  <Input placeholder="Image" name="image" defaultValue={updatedProduct.image} 
                   onChange={(e) => setUpdateProduct({ ...updatedProduct, image: e.target.value })}
                  />
                </VStack>
              </Dialog.Body>
              <Dialog.Footer>
                <Button colorPalette="blue" mr={3}
                  onClick={() => handleUpdateProduct(product._id, updatedProduct) }
                >
                  Update
                </Button>
                <Button variant="ghost" onClick={() => setIsEditOpen(false)}>
                  Cancel
                </Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Box>
  );
};

export default ProductCard;
