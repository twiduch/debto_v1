'use client';

import React, { useState, useEffect, useCallback } from 'react';

interface PaginationState<T> {
  items: T[];
  isLoading: boolean;
  nextCursor?: string | null;
  prevCursor?: string | null;
  hasMore: boolean;
}

interface PaginationProps<T> {
  items: T[];
  isLoading: boolean;
  hasMore: boolean;
  loadNext: () => Promise<void>;
  loadPrevious: () => Promise<void>;
  resetPagination: () => void;
}

interface WithCursorPaginationOptions<T> {
  fetchItems: (params: { 
    limit: number; 
    cursor?: string | null;
    isNext?: boolean; 
  }) => Promise<{
    data: T[];
    next_cursor?: string | null;
    prev_cursor?: string | null;
  }>;
  limit?: number;
}

/**
 * Higher-Order Component that adds cursor-based pagination to a component
 * @param Component The component to enhance with pagination
 * @param options Configuration options including fetch function
 * @returns A component with pagination props
 */
export function withCursorPagination<
  T,
  P extends PaginationProps<T>
>(
  Component: React.ComponentType<P>,
  options: WithCursorPaginationOptions<T>
) {
  const { fetchItems, limit = 10 } = options;

  return function WithPaginationComponent(props: Omit<P, keyof PaginationProps<T>>) {
    const [state, setState] = useState<PaginationState<T>>({
      items: [],
      isLoading: true,
      nextCursor: null,
      prevCursor: null,
      hasMore: false,
    });

    const loadInitialItems = useCallback(async () => {
      setState(prev => ({ ...prev, isLoading: true }));
      try {
        const response = await fetchItems({ limit });
        setState({
          items: response.data,
          isLoading: false,
          nextCursor: response.next_cursor,
          prevCursor: response.prev_cursor,
          hasMore: !!response.next_cursor,
        });
      } catch (error) {
        console.error('Error loading items:', error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    }, []);

    const loadNext = useCallback(async () => {
      if (!state.nextCursor || state.isLoading) return;

      setState(prev => ({ ...prev, isLoading: true }));
      try {
        const response = await fetchItems({ 
          limit, 
          cursor: state.nextCursor,
          isNext: true 
        });
        
        setState(prev => ({
          items: response.data,
          isLoading: false,
          nextCursor: response.next_cursor,
          prevCursor: response.prev_cursor || prev.prevCursor,
          hasMore: !!response.next_cursor,
        }));
      } catch (error) {
        console.error('Error loading next items:', error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    }, [state.nextCursor, state.isLoading]);

    const loadPrevious = useCallback(async () => {
      if (!state.prevCursor || state.isLoading) return;

      setState(prev => ({ ...prev, isLoading: true }));
      try {
        const response = await fetchItems({ 
          limit, 
          cursor: state.prevCursor,
          isNext: false 
        });
        
        setState(prev => ({
          items: response.data,
          isLoading: false,
          nextCursor: response.next_cursor || prev.nextCursor,
          prevCursor: response.prev_cursor,
          hasMore: !!response.next_cursor,
        }));
      } catch (error) {
        console.error('Error loading previous items:', error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    }, [state.prevCursor, state.isLoading]);

    const resetPagination = useCallback(() => {
      setState({
        items: [],
        isLoading: true,
        nextCursor: null,
        prevCursor: null,
        hasMore: false,
      });
      loadInitialItems();
    }, [loadInitialItems]);

    useEffect(() => {
      loadInitialItems();
    }, [loadInitialItems]);

    const paginationProps: PaginationProps<T> = {
      items: state.items,
      isLoading: state.isLoading,
      hasMore: state.hasMore,
      loadNext,
      loadPrevious,
      resetPagination,
    };

    return <Component {...(props as P)} {...paginationProps} />;
  };
}

export default withCursorPagination; 