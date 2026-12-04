interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    buttonColor?: string,
    textColor?: string,
    className?: string
}

export function Button({
    buttonColor = 'bg-white',
    textColor = 'text-pink-300',
    className = '',
    children,
    ...props
}: ButtonProps) {
    return (
        <button {...props} className={`${buttonColor} p-2 px-7 rounded-xl ${textColor} hover:cursor-pointer disabled:cursor-not-allowed ${className}`}>
            {children}
        </button>
    )
}