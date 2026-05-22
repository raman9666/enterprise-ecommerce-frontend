import Button from "./Button";

type ConfirmModalProps = {
  isOpen: boolean;
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
};

const ConfirmModal = ({
  isOpen,
  title,
  message,
  onCancel,
  onConfirm,
}: ConfirmModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border dark:border-slate-700 p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-3 text-slate-900 dark:text-slate-100">
          {title}
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {message}
        </p>

        <div className="flex justify-end gap-3">
          <Button
            title="Cancel"
            type="button"
            className="bg-gray-500 hover:bg-gray-600"
            onClick={onCancel}
          />

          <Button
            title="Confirm"
            type="button"
            className="bg-red-600 hover:bg-red-700"
            onClick={onConfirm}
          />
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;