'use client';

interface StatsProps {
  count: number; // Global count
  onlineUsers: number; // Presence count (mock for now)
}

export default function Stats({ count, onlineUsers }: StatsProps) {
  // Format number with commas or monospace padding
  const formattedCount = count.toLocaleString('en-US', { minimumIntegerDigits: 1 });

  return (
    <div className="flex flex-col items-center justify-center space-y-2 select-none">
      <div className="flex flex-col items-center">
        <h2 className="text-zinc-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">
          Global Operations
        </h2>
        <div className="relative">
          {/* Glitch effect container could go here */}
          <h1 className="text-6xl md:text-8xl font-mono font-bold tracking-tighter text-white tabular-nums drop-shadow-glow">
            {formattedCount}
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-2 text-zinc-600 text-sm font-mono mt-4">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <span>{onlineUsers} OPERATIVES ONLINE</span>
      </div>
    </div>
  );
}
