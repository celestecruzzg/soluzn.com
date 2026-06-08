'use client';

import Lenguage from "@/components/layout/Lenguage";
import Button from "@/components/ui/Button";

export default function Banner() {
    return (
        <section className="bg-white w-full py-4">
            <div className="container flex gap-6 justify-end items-center mx-auto">
                <Lenguage />
                <div className="flex gap-4">
                    <Button title="Track & Trace" className="bg-secondary"/>
                    <Button title="Cotizar proyecto" className="bg-primary"/>
                </div>
            </div>
        </section>
    );
}