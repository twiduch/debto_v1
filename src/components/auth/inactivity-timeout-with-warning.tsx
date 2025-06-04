'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { INACTIVITY_TIMEOUT, INACTIVITY_WARNING_TIME } from '@/lib/constants';

interface InactivityTimeoutWithWarningProps {
  timeout?: number; // total timeout in milliseconds
  warningTime?: number; // warning time before logout in milliseconds
  logoutPath?: string;
}

const InactivityTimeoutWithWarning = ({ 
  timeout = INACTIVITY_TIMEOUT,
  warningTime = INACTIVITY_WARNING_TIME,
  logoutPath = '/auth/logout' 
}: InactivityTimeoutWithWarningProps) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);
  const isCleanedUp = useRef(false);
  const isInWarningMode = useRef(false);

  console.log('InactivityTimeoutWithWarning mounted with timeout:', timeout, 'warning:', warningTime);

  const logout = useCallback(() => {
    if (isCleanedUp.current) return;
    window.location.href = logoutPath;
  }, [logoutPath]);

  const clearAllTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (warningTimeoutRef.current) {
      clearTimeout(warningTimeoutRef.current);
      warningTimeoutRef.current = null;
    }
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  }, []);

  const startCountdown = useCallback(() => {
    if (isCleanedUp.current) return;
    setCountdown(Math.floor(warningTime / 1000));
    
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (isCleanedUp.current) return prev;
        console.log('Countdown:', prev);
        if (prev <= 1) {
          logout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [warningTime, logout]);

  const resetTimeout = useCallback(() => {
    if (isCleanedUp.current) return;
    clearAllTimeouts();
    setShowWarning(false);
    isInWarningMode.current = false;

    warningTimeoutRef.current = setTimeout(() => {
      if (isCleanedUp.current) return;
      isInWarningMode.current = true;
      setShowWarning(true);
      startCountdown();
    }, timeout - warningTime);

    timeoutRef.current = setTimeout(() => {
      if (isCleanedUp.current) return;
      logout();
    }, timeout);
  }, [timeout, warningTime, logout, clearAllTimeouts, startCountdown]);

  const handleStayLoggedIn = useCallback(() => {
    if (isCleanedUp.current) return;
    setShowWarning(false);
    isInWarningMode.current = false;
    resetTimeout();
  }, [resetTimeout]);

  const handleActivity = useCallback(() => {
    if (isCleanedUp.current) return;
    if (isInWarningMode.current) {
      return;
    }
    resetTimeout();
  }, [resetTimeout]);

  useEffect(() => {
    isCleanedUp.current = false;
    
    const events = [
      'mousedown',
      'mousemove',
      'keypress',
      'scroll',
      'touchstart',
      'click',
    ];

    events.forEach(event => {
      document.addEventListener(event, handleActivity, true);
    });

    resetTimeout();

    return () => {
      isCleanedUp.current = true;
      
      events.forEach(event => {
        document.removeEventListener(event, handleActivity, true);
      });

      clearAllTimeouts();
    };
  }, []);

  return (
    <Dialog open={showWarning} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Session Timeout Warning</DialogTitle>
          <DialogDescription>
            Your session will expire in {countdown} seconds due to inactivity. 
            Click &ldquo;Stay Logged In&rdquo; to continue your session.
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={logout}>
            Logout Now
          </Button>
          <Button onClick={handleStayLoggedIn}>
            Stay Logged In
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InactivityTimeoutWithWarning; 