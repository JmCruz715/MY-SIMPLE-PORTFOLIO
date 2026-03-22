"use client";

import { useEffect, useState } from "react";

export function TimeBatterySection() {
  const [time, setTime] = useState("");
  const [battery, setBattery] = useState({ level: 100, charging: false });
  const [ping, setPing] = useState(0);

  useEffect(() => {
    // Update time every second (Philippines Time - GMT+8)
    const updateTime = () => {
      const now = new Date();
      const phTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Manila" }));
      const hours = phTime.getHours().toString().padStart(2, "0");
      const minutes = phTime.getMinutes().toString().padStart(2, "0");
      const seconds = phTime.getSeconds().toString().padStart(2, "0");
      setTime(`${hours}:${minutes}:${seconds}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Get battery status
    if ("getBattery" in navigator) {
      (navigator as Navigator & { getBattery: () => Promise<{ level: number; charging: boolean; addEventListener: (event: string, callback: () => void) => void }> })
        .getBattery()
        .then((bat) => {
          const updateBattery = () => {
            setBattery({ level: Math.round(bat.level * 100), charging: bat.charging });
          };
          updateBattery();
          bat.addEventListener("levelchange", updateBattery);
          bat.addEventListener("chargingchange", updateBattery);
        })
        .catch(() => {
          setBattery({ level: 85, charging: false });
        });
    } else {
      setBattery({ level: 85, charging: false });
    }

    // Simulate ping
    const pingInterval = setInterval(() => {
      setPing(Math.floor(Math.random() * 50) + 10);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(pingInterval);
    };
  }, []);

  const getBatteryColor = () => {
    if (battery.level <= 20) return "bg-gradient-to-r from-red-500 to-red-400";
    if (battery.level <= 50) return "bg-gradient-to-r from-yellow-400 to-yellow-300";
    return "bg-gradient-to-r from-green-400 to-teal-300";
  };

  return (
    <div className="text-center mb-[50px] animate-fade-up p-5" style={{ animationDelay: "1.2s" }}>
      {/* Time Display */}
      <div className="text-[17px] font-bold text-[var(--foreground)] tracking-wide animate-time-glow">
        {time || "00:00:00"}
      </div>

      {/* Ping */}
      <div className="text-[8px] font-semibold text-green-400 mt-1 mb-3 tracking-wide opacity-70">
        {ping}ms
      </div>

      {/* Time Label */}
      <div className="text-[6px] text-[var(--muted)] font-medium mb-[18px] uppercase tracking-[1.5px]">
        PHT (GMT+8)
      </div>

      {/* Battery */}
      <div className="inline-flex items-center gap-2.5 py-2.5 px-5 bg-[var(--background)] border border-[var(--border)] rounded-3xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.02]">
        <div className="relative w-[26px] h-[13px] border-2 border-[var(--foreground)] rounded flex items-center p-0.5">
          <div
            className={`h-full rounded-sm transition-all duration-500 animate-battery-pulse ${getBatteryColor()}`}
            style={{ width: `${battery.level}%` }}
          />
          <div className="absolute -right-[5px] top-1/2 -translate-y-1/2 w-[3px] h-[6px] bg-[var(--foreground)] rounded-r" />
        </div>
        <div className="text-[8px] font-bold text-[var(--foreground)] min-w-[42px] text-left">
          {battery.level}%{battery.charging ? " +" : ""}
        </div>
      </div>
    </div>
  );
}
