import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import React from 'react';

export const useCategoryScroll = (categories, search) => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name || '');
    const [isScrolling, setIsScrolling] = useState(false);
    const observerRef = useRef(null);
    const scrollTimeoutRef = useRef(null);

    const categoryRefs = useMemo(() => {
        const refs = {};
        categories.forEach(cat => {
            refs[cat.name] = React.createRef();
        });
        return refs;
    }, [categories]);

    const changeCategory = (category) => {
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
            
            scrollTimeoutRef.current = setTimeout(() => {
                setIsScrolling(false);
            }, 1500);
        }
    };

    const observeSections = useCallback(() => {
        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(
            (entries) => {
                if (isScrolling) return;

                const visibleEntries = entries.filter(entry => entry.isIntersecting);
                
                if (visibleEntries.length > 0) {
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
                rootMargin: '-20% 0px -50% 0px',
                threshold: [0, 0.1, 0.25, 0.5, 0.75, 1.0] 
            }
        );

        Object.entries(categoryRefs).forEach(([categoryName, ref]) => {
            if (ref.current) {
                observerRef.current.observe(ref.current);
            }
        });
    }, [categoryRefs, selectedCategory, isScrolling]);

    useEffect(() => {
        if (search.trim() === '') {
            const timeoutId = setTimeout(() => {
                observeSections();
            }, 100);
            
            return () => clearTimeout(timeoutId);
        }
        
        return () => {
            if (observerRef.current) {
                observerRef.current.disconnect();
            }
        };
    }, [observeSections, search]);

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