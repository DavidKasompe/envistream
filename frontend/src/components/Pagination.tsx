import React from 'react';
import { Pagination as MuiPagination } from '@mui/material';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <MuiPagination
      count={totalPages}
      page={currentPage}
      onChange={(_, value) => onPageChange(value)}
      color="primary"
      size="large"
      sx={{
        '& .MuiPaginationItem-root': {
          color: 'grey.300',
          bgcolor: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(4px)',
          transition: 'all 0.2s ease',
          '&:hover': {
            bgcolor: 'rgba(255,255,255,0.1)',
          },
          '&.Mui-selected': {
            bgcolor: 'primary.main',
            color: 'common.white',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
          },
        },
      }}
    />
  );
};
