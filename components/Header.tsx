import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b">
      <nav className="max-w-5xl mx-auto flex justify-between p-4">
        <div className="text-xl font-bold">JR Forsyth</div>

        <div className="flex gap-6 text-sm">
          <Link href="/" className="hover:text-blue-500">Home</Link>
          <Link href="/projects" className="hover:text-blue-500">Projects</Link>
          <Link href="/resume" className="hover:text-blue-500">Resume</Link>
          <Link href="/about" className="hover:text-blue-500">About</Link>
        </div>
      </nav>
    </header>
  );
}