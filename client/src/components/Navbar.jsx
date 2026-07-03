import { Search, Bell, Upload } from "lucide-react";

const Navbar = () => {
    return (
        <header className="sticky top-0 h-16 bg-gray-100 border-b border-zinc-800 flex items-center justify-between px-6">

            <h1 className="text-2xl font-bold text-red-600">
                StreamHub
            </h1>

            <div className="flex items-center">

                <input
                    placeholder="Search"
                    className="bg-gray-200 px-7 py-3 rounded-l-full w-96 outline-none"
                />

                <button className="bg-gray-300 px-5 py-3 rounded-r-full text-white">
                    <Search />
                </button>

            </div>

            <div className="flex items-center gap-5">

                <Upload />

                <Bell />

                <img
                    src="https://i.pravatar.cc/100"
                    className="w-10 h-10 rounded-full"
                />

            </div>

        </header>
    );
};

export default Navbar;