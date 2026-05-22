type EmptyStateProps = {
  title: string;
  description?: string;
};

const EmptyState = ({
  title,
  description,
}: EmptyStateProps) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border dark:border-slate-700 shadow-sm p-10 text-center">
      <h2 className="text-2xl font-bold mb-3 text-slate-900 dark:text-slate-100">
        {title}
      </h2>

      {description && (
        <p className="text-gray-500 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
};

export default EmptyState;