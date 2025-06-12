import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import React from 'react';

// Throttle utility function for better performance
const throttle = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

export const useCategoryScroll = (categories, search) => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name || '');
    const observerRef = useRef(null);
    const isManualScrollRef = useRef(false);
    const scrollTimeoutRef = useRef(null);
    const lastSelectedRef = useRef(selectedCategory);

    const categoryRefs = useMemo(() => {
        const refs = {};
        categories.forEach(cat => {
            refs[cat.name] = React.createRef();
        });
        return refs;
    }, [categories]);

    // Throttled category selection to prevent excessive updates
    const throttledSetCategory = useMemo(
        () => throttle((categoryName) => {
            if (categoryName !== lastSelectedRef.current && !isManualScrollRef.current) {
                setSelectedCategory(categoryName);
                lastSelectedRef.current = categoryName;
            }
        }, 100),
        []
    );

    const changeCategory = useCallback((category) => {
        // Immediately prevent observer interference
        isManualScrollRef.current = true;
        
        // Clear any existing timeouts
        if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
        }
        
        // Update selection immediately for responsive UI
        setSelectedCategory(category);
        lastSelectedRef.current = category;
        
        const ref = categoryRefs[category];
        if (ref?.current) {
            // Use requestAnimationFrame for smoother scrolling
            requestAnimationFrame(() => {
                ref.current.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start',
                    inline: 'nearest'
                });
            });
            
            // Reset manual scroll flag after animation
            scrollTimeoutRef.current = setTimeout(() => {
                isManualScrollRef.current = false;
            }, 800);
        } else {
            // Reset immediately if no ref found
            isManualScrollRef.current = false;
        }
    }, [categoryRefs]);

    // Optimized intersection observer setup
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
                // Skip if manually scrolling
                if (isManualScrollRef.current) return;

                const visibleEntries = entries.filter(entry => entry.isIntersecting);
                
                if (visibleEntries.length > 0) {
                    // Find most visible section
                    const mostVisible = visibleEntries.reduce((prev, current) => 
                        current.intersectionRatio > prev.intersectionRatio ? current : prev
                    );

                    const categoryName = mostVisible.target.getAttribute('data-category');
                    if (categoryName) {
                        throttledSetCategory(categoryName);
                    }
                }
            },
            {
                root: null,
                rootMargin: '-20% 0px -40% 0px',
                threshold: [0.1, 0.5, 0.9] // Simplified thresholds for better performance
            }
        );

        // Observe category sections
        Object.entries(categoryRefs).forEach(([categoryName, ref]) => {
            if (ref.current) {
                observerRef.current.observe(ref.current);
            }
        });
    }, [categoryRefs, throttledSetCategory, search]);

    // Setup observer with proper cleanup
    useEffect(() => {
        if (search.trim() === '') {
            // Use requestIdleCallback if available, otherwise setTimeout
            if (window.requestIdleCallback) {
                const idleId = requestIdleCallback(setupObserver, { timeout: 100 });
                return () => window.cancelIdleCallback(idleId);
            } else {
                const timeoutId = setTimeout(setupObserver, 50);
                return () => clearTimeout(timeoutId);
            }
        }
        
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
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