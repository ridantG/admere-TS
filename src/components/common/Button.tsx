type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({ children, variant = "primary" }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-secondary text-white hover:opacity-90"
      : "bg-white text-primary border border-primary";

  return (
    <button
      className={`px-6 py-3 rounded-full font-medium transition ${styles}`}
    >
      {children}
    </button>
  );
}
