import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box,
  TextField,
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../redux/slices/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value) || 1;
    dispatch(updateQuantity({ id: item.id, quantity }));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <Card sx={{ display: 'flex', mb: 2 }}>
      <CardMedia
        component="img"
        sx={{ width: 120 }}
        image={item.thumbnail}
        alt={item.title}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Typography component="div" variant="h6">
            {item.title}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" component="div">
            ${item.price} each
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
            <TextField
              type="number"
              label="Quantity"
              value={item.quantity}
              onChange={handleQuantityChange}
              inputProps={{ min: 1 }}
              size="small"
              sx={{ width: 100 }}
            />
            <Typography variant="h6" color="primary">
              Total: ${(item.price * item.quantity).toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', pr: 2 }}>
        <IconButton onClick={handleRemove} color="error">
          <Delete />
        </IconButton>
      </Box>
    </Card>
  );
};

export default CartItem;