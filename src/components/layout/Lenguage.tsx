'use client';

export default function Lenguage() {
    return (
        <div className="flex gap-2">
            <span>
                Es
            </span>
            <button className="bg-primary py-0.5 px-6 rounded-full relative cursor-pointer">
                <div className="w-5 h-5 bg-white rounded-full -ml-5.5"></div>
            </button>
            <span>
                En
            </span>
        </div>
    );
}