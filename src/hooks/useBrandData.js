import { useState, useEffect } from 'react';
import { fetchBrandData, getBrandLogos, getBrandColors, getBrandFonts } from '../services/brandfetch';

/**
 * Custom hook to fetch and manage brand data
 * @param {string} domain - Domain to fetch brand data for
 * @returns {Object} Brand data and loading/error states
 */
export const useBrandData = (domain = 'reviveride.com') => {
    const [brandData, setBrandData] = useState(null);
    const [logos, setLogos] = useState(null);
    const [colors, setColors] = useState([]);
    const [fonts, setFonts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadBrandData = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await fetchBrandData(domain);
                setBrandData(data);
                setLogos(getBrandLogos(data));
                setColors(getBrandColors(data));
                setFonts(getBrandFonts(data));
            } catch (err) {
                setError(err.message);
                console.error('Failed to load brand data:', err);
            } finally {
                setLoading(false);
            }
        };

        if (domain) {
            loadBrandData();
        }
    }, [domain]);

    return {
        brandData,
        logos,
        colors,
        fonts,
        loading,
        error,
    };
};

