
interface ButtonProps {
    className?: string;
    title: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

export default function Button(
    {
        title,
        className,
        onClick,
        type,
        disabled
    }: ButtonProps
) {
    return (
        <button className={`font-bold text-white py-2 px-6 cursor-pointer transition-all ease-in-out duration-200 rounded-full ${className} ${disabled ? 'opacity-50 cursor-not-allowed hover:scale-100' : ''}`}
            aria-label={title}
            onClick={onClick}
            type={type}
            disabled={disabled}>
            {title}
        </button>
    );
}