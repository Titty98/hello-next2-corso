import React from "react";
import Link from "next/link";

export const NavBar: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 z-10 flex w-full flex-col items-center gap-4 border-b bg-white/90 px-6 py-4 text-amber-900 backdrop-blur sm:flex-row sm:justify-center sm:gap-10">

            <Link href={"/"}>
                <div className={"text-2xl cursor-pointer"}>Home</div>
            </Link>

            <Link href={"/contacts"}>
                <div className={"text-2xl cursor-pointer"}>Contatti</div>
            </Link>

            <Link href={"/catalog"}>
                <div className={"text-2xl cursor-pointer"}>Catalogo</div>
            </Link>

        </nav>
    )
}
