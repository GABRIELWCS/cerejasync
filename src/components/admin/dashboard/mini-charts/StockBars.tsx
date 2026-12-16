const STOCK_BARS = [35, 55, 45, 70, 90, 65, 80] as const;

export function StockBars() {
  return (
    <div className="flex h-16 items-end gap-2">
      {STOCK_BARS.map((height) => (
        <div
          key={height}
          className="w-3 rounded-full bg-gradient-to-t from-blue-600 to-blue-300 transition-all duration-300 group-hover:opacity-90"
          style={{
            height: `${height}%`,
          }}
        />
      ))}
    </div>
  );
}