'use client';

import Switch from '@/components/Switch';
import Stats from '@/components/Stats';
import { clsx } from 'clsx';
import { useSwitchStore } from '@/store/useSwitchStore';
import { useEffect, useState } from 'react';

export default function Home() {
  const { isOn, count, onlineUsers } = useSwitchStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <main className={clsx(
      "relative min-h-screen flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ease-in-out",
      isOn ? "bg-pastel-gradient-on" : "bg-pastel-gradient-off"
    )}>
      
      {/* Decorative Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={clsx(
            "absolute -top-20 -left-20 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob transition-colors duration-700",
            isOn ? "bg-purple-300" : "bg-gray-200"
        )}></div>
        <div className={clsx(
            "absolute -bottom-20 -right-20 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 transition-colors duration-700",
            isOn ? "bg-yellow-300" : "bg-blue-200"
        )}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-12">
        <Stats count={count} onlineUsers={onlineUsers} />
        
        <div className="scale-125">
            <Switch />
        </div>

        <div className="text-center space-y-2 opacity-60">
            <p className="text-sm font-medium tracking-wide">
                {isOn ? "SYSTEM ACTIVE" : "SYSTEM IDLE"}
            </p>
        </div>
      </div>
    </main>
  );
}
