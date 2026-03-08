"use client";

interface ProgressBarProps {
  current: number; // 1-based
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div className="flex items-center gap-3 justify-center">
      {Array.from({ length: total }, (_, i) => {
        const step = i + 1;
        let cls = "progress-dot ";
        if (step < current) cls += "bg-yellow-400 shadow-[0_0_8px_rgba(249,168,37,0.8)]";
        else if (step === current) cls += "bg-pink-500 shadow-[0_0_10px_rgba(233,30,140,0.8)] scale-125";
        else cls += "bg-gray-200";

        return (
          <div key={step} className="flex items-center gap-3">
            <div className={cls} />
            {step < total && (
              <div
                className="h-0.5 w-8 rounded transition-all duration-500"
                style={{
                  background: step < current
                    ? "linear-gradient(90deg, #f9a825, #e91e8c)"
                    : "#e5e7eb",
                }}
              />
            )}
          </div>
        );
      })}
      <span
        className="ml-2 text-sm font-semibold"
        style={{ color: "#e91e8c" }}
      >
        {current}/{total}
      </span>
    </div>
  );
}
