/**
 * Filters the medicines catalog based on category and search query keywords.
 * @param {Array} medicines list of medicine items.
 * @param {string} category active category filter.
 * @param {string} search search input keyword.
 * @returns {Array} filtered medicines.
 */
export function filterMedicines(medicines, category, search) {
  if (!Array.isArray(medicines)) return [];
  
  const normalizedSearch = (search || '').trim().toLowerCase();
  
  return medicines.filter(med => {
    // 1. Category Matching
    const matchesCategory = !category || category === 'all' || med.category === category;
    
    // 2. Search Keyword Matching (Name and Description)
    const matchesSearch = !normalizedSearch || 
      (med.name || '').toLowerCase().includes(normalizedSearch) ||
      (med.desc || '').toLowerCase().includes(normalizedSearch);
      
    return matchesCategory && matchesSearch;
  });
}
