"use client";

import { useEffect, useState } from "react";
import { restaurantInfo } from "../data/restaurantInfo";

export default function OpenStatusBadge() {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      // IST time (UTC+5:30)
      const options: Intl.DateTimeFormatOptions = { 
        timeZone: "Asia/Kolkata", 
        hour: "numeric", 
        minute: "numeric", 
        hour12: false 
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      const parts = formatter.formatToParts(now);
      const hourStr = parts.find(p => p.type === 'hour')?.value || "0";
      const minuteStr = parts.find(p => p.type === 'minute')?.value || "0";
      
      const hour = parseInt(hourStr, 10);
      const minute = parseInt(minuteStr, 10);
      
      const currentTime = hour + minute / 60;
      
      // 11:00 AM = 11.0
      // 10:30 PM = 22.5
      const openTime = 11.0;
      const closeTime = 22.5;

      setIsOpen(currentTime >= openTime && currentTime < closeTime);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  if (isOpen === null) return null; // Hydration safe

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm shadow-sm border border-muted mt-4">
      <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? "bg-green-500" : "bg-red-500"}`}></span>
      <span className="text-sm font-medium text-foreground">
        {isOpen ? `Open Now • Closes at 10:30 PM` : `Closed • Opens at 11:00 AM`}
      </span>
    </div>
  );
}
