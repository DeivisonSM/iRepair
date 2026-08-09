export function Header() {
    return (
        <header className="p-8 flex flex-col justify-center rounded-3xl bg-linear-to-r from-sky-900 to-sky-800 text-white shadow-lg">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
                iRepair
            </h1>
            <p className="mt-2 text-lg font-medium text-sky-200">
                Dashboard de Ordens de Serviço 
            </p>
        </header>
    );
}