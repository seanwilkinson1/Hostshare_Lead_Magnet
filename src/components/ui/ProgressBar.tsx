interface ProgressBarProps {
  step: number;
  totalSteps: number;
}

export function ProgressBar({ step, totalSteps }: ProgressBarProps) {
  const percentage = Math.round((step / totalSteps) * 100);

  return (
    <div className="border-b border-gray-200 bg-white py-4">
      <div className="mx-auto max-w-3xl px-4">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Step {step} of {totalSteps}
          </span>
          <span>{percentage}% complete</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-all duration-300"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
