import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory } from '../../redux/slices/productsSlice';

const CategoryFilter = () => {
  const dispatch = useDispatch();
  const { categories = [], selectedCategory } = useSelector(
    (state) => state.products || {}
  );

  const handleCategoryChange = (event) => {
    const value = event.target.value === 'all' ? null : event.target.value;
    dispatch(setCategory(value));
  };

  return (
    <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel id="category-label">Category</InputLabel>

      <Select
        labelId="category-label"
        value={selectedCategory ?? 'all'}
        label="Category"
        onChange={handleCategoryChange}
      >
        <MenuItem value="all">All Categories</MenuItem>

        {categories.map((category) => {
          // ✅ SAFETY: force string
          const categoryName =
            typeof category === 'string'
              ? category
              : category?.name || category?.slug || '';

          if (!categoryName) return null;

          return (
            <MenuItem key={categoryName} value={categoryName}>
              {categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
};

export default CategoryFilter;
