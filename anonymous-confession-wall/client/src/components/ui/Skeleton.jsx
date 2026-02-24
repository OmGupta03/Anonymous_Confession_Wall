const SkeletonCard = () => (
  <div className="bg-white dark:bg-dark-card rounded-2xl shadow-card p-6 animate-pulse_soft">
    <div className="h-3 bg-cream dark:bg-dark-border rounded w-full mb-3" />
    <div className="h-3 bg-cream dark:bg-dark-border rounded w-5/6 mb-3" />
    <div className="h-3 bg-cream dark:bg-dark-border rounded w-4/6 mb-6" />
    <div className="flex gap-2">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-6 w-10 bg-cream dark:bg-dark-border rounded-full" />
      ))}
    </div>
  </div>
);

export const SkeletonList = ({ count = 4 }) => (
  <div className="flex flex-col gap-4">
    {[...Array(count)].map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonCard;