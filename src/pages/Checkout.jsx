import { Container, Typography, Grid, Box, Alert } from '@mui/material';
import { useSelector } from 'react-redux';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>

      {cartItems.length === 0 ? (
        <Alert severity="info" sx={{ mt: 3 }}>
          Your cart is empty. Start shopping to add items!
        </Alert>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          <Grid item xs={12} md={8}>
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </Grid>
          
          <Grid item xs={12} md={4}>
            <CartSummary />
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default Checkout;