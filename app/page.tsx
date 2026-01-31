import Link from "next/link";
export default function Home() {
  return (
    <div>
      <h1>Welcome to Home page</h1>
      <Link href="/about">Go to About</Link> <Link href="/dashboard">Go to Dashboard</Link>
    </div>
  );
}
