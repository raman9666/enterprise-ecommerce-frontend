import type {
    ChangeEvent,
} from "react";

import type {
    UseFormRegisterReturn,
} from "react-hook-form";

type InputProps = {
    label?: string;
    type?: string;
    placeholder?: string;
    error?: string;

    registration?: UseFormRegisterReturn;

    value?: string;

    onChange?: (
        e: ChangeEvent<HTMLInputElement>
    ) => void;

    readOnly?: boolean;

    className?: string;
};

const Input = ({
    label,
    type = "text",
    placeholder,
    error,
    registration,
    value,
    onChange,
    readOnly = false,
    className = "",
}: InputProps) => {
    return (
        <div>
            {label && (
                <label className="block text-sm font-medium mb-1">
                    {label}
                </label>
            )}

            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                readOnly={readOnly}
                {...registration}
                className={`w-full border dark:border-slate-700 rounded-lg px-4 py-2 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 ${className}`}
            />

            {error && (
                <p className="text-red-600 text-sm mt-1">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;