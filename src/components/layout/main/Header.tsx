'use client';

import Link from "next/link";
import Image from "next/image";
import Banner from "@/components/layout/main/Banner";
import { nav } from "@/config/routes/nav";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50">
            <Banner />
            <div className="bg-secondary py-4">
                <div className="container flex justify-between items-center">
                    <Link href="/">
                        <Image src="/svg/logotipo-soluzn.svg" alt="Logo" width={200} height={100} />
                    </Link>
                    <nav className="flex gap-2 text-white">
                        {nav.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.label} href={item.href || "#"}
                                    className={`hover:text-primary hover:border-primary hover:border-b-2 px-4 py-2 transition-all ease-in-out border-b-2 ${isActive ? "text-primary border-primary" : "border-transparent"}`}>
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </header>
    );
}