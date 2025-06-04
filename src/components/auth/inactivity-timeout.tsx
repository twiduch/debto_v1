'use client';

import { useEffect, useRef, useCallback } from 'react';
import { INACTIVITY_TIMEOUT } from '@/lib/constants';

interface InactivityTimeoutProps {
  timeout?: number; // timeout in milliseconds
  logoutPath?: string;
}

const InactivityTimeout = ({ 
  timeout = INACTIVITY_TIMEOUT,
  logoutPath = '/auth/logout' 
}: InactivityTimeoutProps) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = useCallback(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      // Redirect to logout
      window.location.href = logoutPath;
    }, timeout);
  }, [timeout, logoutPath]);

  useEffect(() => {
    // List of events that indicate user activity
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
    ];

    // Reset timeout on any activity
    const handleActivity = () => {
      resetTimeout();
    };

    // Add event listeners
    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    // Set initial timeout
    resetTimeout();

    // Cleanup function
    return () => {
      // Remove event listeners
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });

      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [resetTimeout]);

  // This component doesn't render anything
  return null;
};

export default InactivityTimeout; 