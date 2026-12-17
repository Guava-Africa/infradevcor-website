import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import shinyaPortrait from '@/public/Mrs Duduzile Ngwenya.jpeg';
import chibhamuPortrait from '@/public/board/moses-chibhamu.png';
import samudzimuPortrait from '@/public/board/benson-samudzimu.jpg';

export const metadata: Metadata = {
    title: 'The Board | Infradevcor',
};

const boardMembers = [
    { name: 'Mrs. Duduzile Shinya', title: 'Chairperson', portrait: shinyaPortrait },
    { name: 'Mr. Moses Chibhamu', title: 'Board Member', portrait: chibhamuPortrait },
    { name: 'Mr. Benson Samudzimu', title: 'Board Member', portrait: samudzimuPortrait },
];

export default function Board() {
    return (
        <main className="min-h-screen bg-stone-50">
            <Navbar />
            <div className="h-20" />

            <header className="heritage-band bg-linear-to-r from-blue-600 to-lime-600 px-4 py-20 text-center text-white">
                <h1 className="text-4xl font-bold md:text-5xl">The Board</h1>
            </header>

            <section aria-label="Board members" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {boardMembers.map(({ name, title, portrait }) => (
                        <article key={name} className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-200">
                            <div className="relative aspect-[5/4] bg-blue-50">
                                <Image
                                    src={portrait}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="border-t-4 border-lime-600 p-6">
                                <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
                                <p className="mt-2 font-semibold text-blue-800">{title}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
