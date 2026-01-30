import { Grid, Typography } from '@mui/material';
import ProductCard from './ProductCard';

const ProductList = ({ products = [] }) => {
  if (!products.length) {
    return (
      <Typography align="center" sx={{ mt: 4 }}>
        No products found.
      </Typography>
    );
  }

  return (
    <Grid container spacing={3}>
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductList;
