import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import React from 'react';

export const useCategoryScroll = (categories, search) => {
    const [selectedCategory, setSelectedCategory] = useState(categories[0]?.name || '');
    const [isScrolling, setIsScrolling] = useState(false);
    const observerRef = useRef(null);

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
        const ref = categoryRefs[category];
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
                setIsScrolling(false);
            }, 1000);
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
                    const topEntry = visibleEntries.reduce((top, current) => {
                        return current.boundingClientRect.top < top.boundingClientRect.top ? current : top;
                    });

                    const categoryName = topEntry.target.getAttribute('data-category');
                    if (categoryName && categoryName !== selectedCategory) {
                        setSelectedCategory(categoryName);
                    }
                }
            },
            {
                root: null,
                rootMargin: '-10% 0px -80% 0px',
                threshold: [0, 0.1, 0.5]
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
            observeSections();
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
        };
    }, []);

    return {
        selectedCategory,
        categoryRefs,
        changeCategory
    };
};