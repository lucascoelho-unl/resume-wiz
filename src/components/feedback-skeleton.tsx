export function FeedbackSkeleton() {
  return (
    <div className="space-y-6 py-2">
      {/* Title skeleton */}
      <div className="skeleton-bar h-5 w-48" />

      {/* Paragraph block */}
      <div className="space-y-2.5">
        <div className="skeleton-bar h-3.5 w-full" />
        <div className="skeleton-bar h-3.5 w-[93%]" />
        <div className="skeleton-bar h-3.5 w-[87%]" />
      </div>

      {/* Divider */}
      <div className="h-px bg-rule" />

      {/* Second section */}
      <div className="skeleton-bar h-5 w-36" />
      <div className="space-y-2.5">
        <div className="skeleton-bar h-3.5 w-[90%]" />
        <div className="skeleton-bar h-3.5 w-full" />
        <div className="skeleton-bar h-3.5 w-[82%]" />
        <div className="skeleton-bar h-3.5 w-[95%]" />
      </div>

      {/* Divider */}
      <div className="h-px bg-rule" />

      {/* Third section */}
      <div className="skeleton-bar h-5 w-44" />
      <div className="space-y-2.5">
        <div className="skeleton-bar h-3.5 w-[88%]" />
        <div className="skeleton-bar h-3.5 w-[75%]" />
      </div>
    </div>
  );
}
