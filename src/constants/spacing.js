/**
 * Spacing constants for consistent layout
 * Based on Tailwind spacing scale
 */
export const SPACING = {
  // Page-level spacing
  page: 'space-y-6',
  section: 'space-y-4',
  card: 'p-6',
  cardBody: 'p-4',
  
  // Component spacing
  buttonGroup: 'gap-2',
  formField: 'mb-4',
  formGroup: 'gap-4',
  
  // Grid spacing
  grid: 'gap-4',
  gridTight: 'gap-2',
  gridLoose: 'gap-6',
};

/**
 * Typography constants
 */
export const TYPOGRAPHY = {
  // Headings
  h1: 'text-2xl sm:text-3xl font-bold text-gray-900',
  h2: 'text-xl sm:text-2xl font-bold text-gray-900',
  h3: 'text-lg sm:text-xl font-semibold text-gray-900',
  h4: 'text-base sm:text-lg font-semibold text-gray-900',
  
  // Body text
  body: 'text-base text-gray-900',
  bodySmall: 'text-sm text-gray-600',
  bodyTiny: 'text-xs text-gray-500',
  
  // Labels
  label: 'text-sm font-medium text-gray-700',
  labelSmall: 'text-xs font-medium text-gray-600',
  
  // Descriptions
  description: 'text-gray-600 mt-1',
  descriptionSmall: 'text-sm text-gray-600 mt-1',
};

/**
 * Layout constants
 */
export const LAYOUT = {
  // Container widths
  container: 'max-w-7xl mx-auto',
  containerNarrow: 'max-w-4xl mx-auto',
  containerWide: 'max-w-6xl mx-auto',
  
  // Responsive grids
  grid1: 'grid grid-cols-1',
  grid2: 'grid grid-cols-1 sm:grid-cols-2',
  grid3: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  grid4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  
  // Flex layouts
  flexRow: 'flex flex-row items-center',
  flexCol: 'flex flex-col',
  flexBetween: 'flex items-center justify-between',
};

