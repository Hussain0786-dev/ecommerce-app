import { Pagination as MuiPagination, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setPage } from '../../redux/slices/productsSlice';
import { PRODUCTS_PER_PAGE } from '../../utils/constants';

const Pagination = () => {
  const dispatch = useDispatch();
  const {
    currentPage = 0,
    total = 0,
  } = useSelector((state) => state.products || {});

  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE);

  const handlePageChange = (event, page) => {
    dispatch(setPage(page - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!totalPages || totalPages <= 1) return null;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
      <MuiPagination
        count={totalPages}
        page={currentPage + 1}
        onChange={handlePageChange}
        color="primary"
        size="large"
      />
    </Box>
  );
};

export default Pagination;
