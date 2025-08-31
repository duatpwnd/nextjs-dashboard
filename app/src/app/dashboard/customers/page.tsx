import Link from 'next/link';

export default function Page() {
    return <>
        <p>Customers Page</p>
        <Link href='/dashboard/invoice'>invoice page</Link>
    </>;
}