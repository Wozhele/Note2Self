import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const NavBar = () => {
    return (
        <header className="bg-base-300 border-b border-base-content/10">
            <div className="mx-auto max-w-6xl max-h-6 px-10 pt-4 py-2">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-primary font-serif tracking-tight">Note2Self</h1>
                    <h1 className="flex items-center gap-4"></h1>
                    <Link to={'/create'} className="btn btn-primary">
                        <PlusIcon className="size-5 " />
                        <span>New Note</span>
                    </Link>
                </div>
            </div>
        </header>
    );
};
export default NavBar; 