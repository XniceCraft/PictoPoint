import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import React from 'react';

export const useCategoryScroll = (categories, search) => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name || '');
    const [isScrolling, setIsScrolling] = useState(false);
    const observerRef = useRef(null);
    const scrollTimeoutRef = useRef(null);
    const isManualScrollRef = useRef(false);

    const categoryRefs = useMemo(() => {
        const refs = {};
        categories.forEach(cat => {
            refs[cat.name] = React.createRef();
        });
        return refs;
    }, [categories]);

    const changeCategory = useCallback((category) => {
        // Prevent observer from interfering during manual scroll
        isManualScrollRef.current = true;
        setIsScrolling(true);
        setSelectedCategory(category);
        
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }
        
        const ref = categoryRefs[category];
        if (ref && ref.current) {
            ref.current.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start',
                inline: 'nearest'
            });
            
            // Reset manual scroll flag after animation completes
            scrollTimeoutRef.current = setTimeout(() => {
                setIsScrolling(false);
                isManualScrollRef.current = false;
            }, 1000); // Reduced from 1500ms for better responsiveness
        }
    }, [categoryRefs]);

    const observeSections = useCallback(() => {
        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(
            (entries) => {
                // Don't update selection during manual scrolling or searching
                if (isManualScrollRef.current || isScrolling || search.trim() !== '') {
                    return;
                }

                const visibleEntries = entries.filter(entry => entry.isIntersecting);
                
                if (visibleEntries.length > 0) {
                    // Find the entry with the highest intersection ratio
                    const mostVisibleEntry = visibleEntries.reduce((prev, current) => {
                        return current.intersectionRatio > prev.intersectionRatio ? current : prev;
                    });

                    const categoryName = mostVisibleEntry.target.getAttribute('data-category');
                    if (categoryName && categoryName !== selectedCategory) {
                        setSelectedCategory(categoryName);
                    }
                }
            },
            {
                root: null,
                rootMargin: '-10% 0px -60% 0px', // Adjusted for better detection
                threshold: [0, 0.1, 0.3, 0.5, 0.7, 1.0] // Optimized thresholds
            }
        );

        // Observe all category sections
        Object.entries(categoryRefs).forEach(([categoryName, ref]) => {
            if (ref.current) {
                observerRef.current.observe(ref.current);
            }
        });
    }, [categoryRefs, selectedCategory, isScrolling, search]);

    // Setup observer when search is empty
    useEffect(() => {
        if (search.trim() === '') {
            // Small delay to ensure DOM is ready
            const timeoutId = setTimeout(() => {
                observeSections();
            }, 50); // Reduced delay
            
            return () => clearTimeout(timeoutId);
        } else {
            // Disconnect observer when searching
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        }
    }, [observeSections, search]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }
        };
    }, []);

    return {
        selectedCategory,
        categoryRefs,
        changeCategory
    };
};