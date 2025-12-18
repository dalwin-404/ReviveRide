const BRANDFETCH_API_KEY = import.meta.env.VITE_BRANDFETCH_API_KEY || '';
const BRANDFETCH_BASE_URL = 'https://api.brandfetch.com/v2';

/**
 * Fetch brand information from Brandfetch API
 * @param {string} domain - The domain to fetch brand info for (e.g., 'reviveride.com')
 * @returns {Promise<Object>} Brand data including logos, colors, fonts, etc.
 */
export const fetchBrandData = async (domain) => {
    try {
        const response = await fetch(`${BRANDFETCH_BASE_URL}/brands/${domain}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${BRANDFETCH_API_KEY}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Brandfetch API error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching brand data:', error);
        throw error;
    }
};

/**
 * Search for brands by name
 * @param {string} query - Search query
 * @returns {Promise<Object>} Search results
 */
export const searchBrands = async (query) => {
    try {
        const response = await fetch(`${BRANDFETCH_BASE_URL}/search?q=${encodeURIComponent(query)}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${BRANDFETCH_API_KEY}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Brandfetch API error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error searching brands:', error);
        throw error;
    }
};

/**
 * Get brand logo URLs
 * @param {Object} brandData - Brand data from Brandfetch
 * @returns {Object} Object with different logo formats
 */
export const getBrandLogos = (brandData) => {
    if (!brandData?.logos || !Array.isArray(brandData.logos)) return null;

    // Brandfetch API structure: logos is an array of logo objects
    // Each logo has: image (string URL), type (string), format (string), theme (string)
    const logos = {};
    
    brandData.logos.forEach((logo) => {
        if (logo.image) {
            // Try to get the best logo based on type
            if (logo.type === 'icon' && !logos.icon) {
                logos.icon = logo.image;
            } else if (logo.type === 'logo' && !logos.logo) {
                logos.logo = logo.image;
            } else if (logo.type === 'symbol' && !logos.symbol) {
                logos.symbol = logo.image;
            }
            
            // If we don't have a logo yet, use the first available image
            if (!logos.logo && !logos.icon && !logos.symbol) {
                logos.logo = logo.image;
            }
        }
    });

    // Return the best available logo (prefer logo > icon > symbol)
    return {
        icon: logos.icon || null,
        logo: logos.logo || logos.icon || logos.symbol || null,
        symbol: logos.symbol || null,
    };
};

/**
 * Get brand colors
 * @param {Object} brandData - Brand data from Brandfetch
 * @returns {Array} Array of color objects
 */
export const getBrandColors = (brandData) => {
    return brandData?.colors || [];
};

/**
 * Get brand fonts
 * @param {Object} brandData - Brand data from Brandfetch
 * @returns {Array} Array of font objects
 */
export const getBrandFonts = (brandData) => {
    return brandData?.fonts || [];
};

