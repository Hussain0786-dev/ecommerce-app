import { useEffect } from 'react';
import { Container, Typography, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchProducts,
  fetchCategories,
} from '../redux/slices/productsSlice';

import ProductList from '../components/products/ProductList';
import CategoryFilter from '../components/products/CategoryFilter';
import Pagination from '../components/products/Pagination';
import Loader from '../components/common/Loader';

const Home = () => {
  const dispatch = useDispatch();

  // ✅ SAFE selector with defaults to prevent crash
  const {
    items = [],
    currentPage = 1,
    selectedCategory = null,
    isLoading = false,
  } = useSelector((state) => state.products || {});

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchProducts({
        page: currentPage,
        category: selectedCategory,
      })
    );
  }, [dispatch, currentPage, selectedCategory]);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      <CategoryFilter />

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Loader />
        </Box>
      ) : (
        <>
          <ProductList products={items} />
          <Pagination />
        </>
      )}
    </Container>
  );
};

export default Home;
