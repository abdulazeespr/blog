import Link from "next/link";


export default function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
        href={href}
        className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
    >
      {children}    
    </Link>
  );
}