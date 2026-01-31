import Link from "next/link";


export default function about(){
    return (
        <div>
            <h1>Dashboard</h1>
            <p>This is the dashboard page of our application.</p>
            <Link href="/">Go to Home</Link>
        </div>
    );
}