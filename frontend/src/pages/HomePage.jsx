import { Container, SimpleGrid } from "@chakra-ui/react";
import { VStack, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useProductStore } from "../store/product.js";
import ProductCard from "../components/ProductCard.jsx";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  console.log("products", products);

  return (
    <Container maxW="container.xl" px={12} pb={16}>
      <VStack spacing={8}>
        <Text
          fontSize={"25px"}
          fontWeight={"bold"}
          bgGradient="to-r"
          gradientFrom="cyan.400"
          gradientTo="blue.500"
          bgClip={"text"}
          textAlign={"center"}
          margin={"14px"}
        >
          Current Products 🚀
        </Text>

        <SimpleGrid
          columns={{ base: 1, md: 2, lg: 3 }}
          gap={{ base: 6, md: 8, lg: 10 }}
          w={{ base: "95%", md: "90%" }}
          mx="auto"
        >
          {products.map((product)=> (
            <ProductCard key={product._id} product={product} />
          ))}
        </SimpleGrid>
        {products.length === 0 && (
        <Text
          fontSize="xl"
          textAlign="center"
          fontWeight="bold"
          color="gray.500"
        >
          No products found 😔{" "}
          <Link to="/create">
            <Text as="span" color="blue.500" textDecoration="underline">
              Create a product
            </Text>
          </Link>
        </Text>
        )}
      </VStack>
    </Container>
  );
};

export default HomePage;
