

export default function Button({ children }: { children: React.ReactNode }) {
  return (
    <button className="bg-foreground text-white px-1 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200">
      {children}
    </button>
  );
}