import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import React from 'react';

export const useCategoryScroll = (categories, search) => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name || '');
    const observerRef = useRef(null);
    const isManualScrollRef = useRef(false);
    const scrollTimeoutRef = useRef(null);

    const categoryRefs = useMemo(() => {
        const refs = {};
        categories.forEach(cat => {
            refs[cat.name] = React.createRef();
        });
        return refs;
    }, [categories]);

    // Handle manual category selection from sidebar
    const changeCategory = useCallback((category) => {
        // Prevent observer from interfering during manual scroll
        isManualScrollRef.current = true;
        setSelectedCategory(category);
        
        // Clear any existing timeout
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }
        
        const ref = categoryRefs[category];
        if (ref?.current) {
            ref.current.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start',
                inline: 'nearest'
            });
            
            // Re-enable observer after scroll animation completes
            scrollTimeoutRef.current = setTimeout(() => {
                isManualScrollRef.current = false;
            }, 1000);
        } else {
            // Re-enable immediately if no ref found
            isManualScrollRef.current = false;
        }
    }, [categoryRefs]);

    // Setup intersection observer to detect which category is in view
    const setupObserver = useCallback(() => {
        // Clean up existing observer
        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        // Don't observe during search
        if (search.trim() !== '') {
            return;
        }

        observerRef.current = new IntersectionObserver(
            (entries) => {
                // Skip updates during manual scrolling
                if (isManualScrollRef.current) {
                    return;
                }

                // Find all visible sections
                const visibleSections = entries
                    .filter(entry => entry.isIntersecting)
                    .map(entry => ({
                        name: entry.target.getAttribute('data-category'),
                        ratio: entry.intersectionRatio,
                        top: entry.boundingClientRect.top
                    }))
                    .filter(section => section.name);

                if (visibleSections.length > 0) {
                    // Sort by intersection ratio (most visible first)
                    // If ratios are similar, prefer the one closer to top
                    visibleSections.sort((a, b) => {
                        const ratioDiff = b.ratio - a.ratio;
                        if (Math.abs(ratioDiff) < 0.1) {
                            // If intersection ratios are similar, prefer the one with smaller top value (closer to top)
                            return Math.abs(a.top) - Math.abs(b.top);
                        }
                        return ratioDiff;
                    });

                    const mostVisibleCategory = visibleSections[0].name;
                    
                    // Only update if the category actually changed
                    if (mostVisibleCategory !== selectedCategory) {
                        setSelectedCategory(mostVisibleCategory);
                    }
                }
            },
            {
                root: null,
                rootMargin: '-10% 0px -50% 0px', // Trigger when section is 10% from top and 50% from bottom
                threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0] // Multiple thresholds for better detection
            }
        );

        // Observe all category sections
        Object.entries(categoryRefs).forEach(([categoryName, ref]) => {
            if (ref.current) {
                observerRef.current.observe(ref.current);
            }
        });
    }, [categoryRefs, selectedCategory, search]);

    // Setup observer when not searching
    useEffect(() => {
        if (search.trim() === '') {
            // Small delay to ensure DOM elements are ready
            const timeoutId = setTimeout(() => {
                setupObserver();
            }, 100);
            
            return () => clearTimeout(timeoutId);
        } else {
            // Disconnect observer when searching
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        }
    }, [setupObserver, search]);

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