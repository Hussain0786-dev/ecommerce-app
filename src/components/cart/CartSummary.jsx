import { Paper, Typography, Button, Divider, Box } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartTotal } from '../../redux/slices/cartSlice';
import { clearCart } from '../../redux/slices/cartSlice';
import { toast } from 'react-toastify';

const CartSummary = () => {
  const dispatch = useDispatch();
  const total = useSelector(selectCartTotal);
  const itemsCount = useSelector((state) => state.cart.items.length);

  const handleCheckout = () => {
    toast.success('Order placed successfully!');
    dispatch(clearCart());
  };

  return (
    <Paper elevation={3} sx={{ p: 3, position: 'sticky', top: 80 }}>
      <Typography variant="h5" gutterBottom>
        Order Summary
      </Typography>
      
      <Divider sx={{ my: 2 }} />
      
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography>Items ({itemsCount})</Typography>
          <Typography>${total.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography>Shipping</Typography>
          <Typography>FREE</Typography>
        </Box>
      </Box>
      
      <Divider sx={{ my: 2 }} />
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h6">Total</Typography>
        <Typography variant="h6" color="primary">
          ${total.toFixed(2)}
        </Typography>
      </Box>
      
      <Button
        fullWidth
        variant="contained"
        size="large"
        onClick={handleCheckout}
        disabled={itemsCount === 0}
      >
        Place Order
      </Button>
    </Paper>
  );
};

export default CartSummary;