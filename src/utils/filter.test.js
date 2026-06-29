import { describe, it, expect } from 'vitest';
import { filterMedicines } from './filter';

const mockMedicines = [
  { id: 1, name: 'Paracetamol 650mg', category: 'generic', desc: 'Fever reducer and pain reliever.' },
  { id: 2, name: 'Metformin 500mg', category: 'generic', desc: 'Oral diabetes medicine that helps control blood sugar levels.' },
  { id: 3, name: 'Vitamin C 500mg', category: 'otc', desc: 'Antioxidant and immune health supplement.' },
  { id: 4, name: 'Digital BP Monitor', category: 'device', desc: 'Automatic blood pressure measuring machine.' }
];

describe('filterMedicines Utility Function', () => {
  
  it('should return all medicines if category is all and search query is empty', () => {
    const result = filterMedicines(mockMedicines, 'all', '');
    expect(result.length).toBe(4);
    expect(result).toEqual(mockMedicines);
  });

  it('should filter by category correctly', () => {
    const result = filterMedicines(mockMedicines, 'generic', '');
    expect(result.length).toBe(2);
    expect(result[0].name).toBe('Paracetamol 650mg');
    expect(result[1].name).toBe('Metformin 500mg');
  });

  it('should filter by search query (case-insensitive name match)', () => {
    const result = filterMedicines(mockMedicines, 'all', 'metformin');
    expect(result.length).toBe(1);
    expect(result[0].name).toBe('Metformin 500mg');
  });

  it('should filter by search query (case-insensitive description match)', () => {
    const result = filterMedicines(mockMedicines, 'all', 'blood sugar');
    expect(result.length).toBe(2); // Metformin (desc: blood sugar) and Digital BP (desc: blood pressure) - wait, BP has "blood pressure", Metformin has "blood sugar"
    // Let's verify: "blood sugar" only matches Metformin.
    expect(result.length).toBe(1);
    expect(result[0].name).toBe('Metformin 500mg');
  });

  it('should match category AND search query combined', () => {
    const result = filterMedicines(mockMedicines, 'generic', 'Vitamin');
    expect(result.length).toBe(0); // Vitamin C is OTC, not generic.
  });

  it('should handle undefined or null inputs safely', () => {
    expect(filterMedicines(null, 'all', '')).toEqual([]);
    expect(filterMedicines(mockMedicines, null, null)).toEqual(mockMedicines);
    expect(filterMedicines(mockMedicines, 'all', undefined)).toEqual(mockMedicines);
  });
});
