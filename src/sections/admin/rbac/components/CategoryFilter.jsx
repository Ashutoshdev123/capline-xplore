/* eslint-disable react/prop-types */
import React from 'react';

import { Box, Chip } from '@mui/material';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => (
  <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
    {categories.map((category) => (
      <Chip
        key={category}
        label={category.toUpperCase()}
        onClick={() => onCategoryChange(category)}
        color={selectedCategory === category ? 'primary' : 'default'}
        variant={selectedCategory === category ? 'filled' : 'outlined'}
      />
    ))}
  </Box>
);

export default CategoryFilter;
