'use client'

interface ProgressBarProps {
  progress: number; // 0..1
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div
      className="remove-progress"
      style={{ width: `${progress * 100}%` }}
      aria-hidden
    />
  );
}
