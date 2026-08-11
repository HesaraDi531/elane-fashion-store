export const filterProducts = (products, filters = {}) => {
  return products.filter((p) => {
    if (filters.category && filters.category !== 'All' && p.category !== filters.category) return false;
    if (filters.gender && filters.gender !== 'All' && p.gender !== filters.gender) return false;
    if (filters.saleOnly && !p.sale) return false;
    if (filters.minPrice && p.price < filters.minPrice) return false;
    if (filters.maxPrice && p.price > filters.maxPrice) return false;
    if (filters.search) {
      const query = filters.search.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(query);
      const catMatch = p.category.toLowerCase().includes(query);
      const descMatch = p.description?.toLowerCase().includes(query);
      if (!nameMatch && !catMatch && !descMatch) return false;
    }
    return true;
  });
};

export const sortProducts = (products, sortBy = 'featured') => {
  const items = [...products];
  switch (sortBy) {
    case 'price-low':
      return items.sort((a, b) => a.price - b.price);
    case 'price-high':
      return items.sort((a, b) => b.price - a.price);
    case 'newest':
      return items.sort((a, b) => b.id - a.id);
    case 'rating':
      return items.sort((a, b) => b.rating - a.rating);
    default:
      return items;
  }
};