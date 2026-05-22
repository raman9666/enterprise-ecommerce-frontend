type ButtonProps = {
  title: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  className?: string;
};

const Button = ({
  title,
  type = "submit",
  onClick,
  className = "",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-60 ${className}`}
    >
      {title}
    </button>
  );
};

export default Button;