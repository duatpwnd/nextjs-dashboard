import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "asd",
    description: "Gbbbbbb",
};

export default function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <header></header>
            {children}
            <footer></footer>
        </>
    );
}
