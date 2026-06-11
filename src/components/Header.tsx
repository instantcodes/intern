import react from 'react';
function Header() {
    return (
        <header className="bg-blue-500 text-white p-4">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">Name</h1>
                <nav>
                    <ul className="flex space-x-4">
                        <li><a href="#" className="hover:underline">Home</a></li>
                        <li><a href="#" className="hover:underline">About</a></li>
                        <li><a href="#" className="hover:underline">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
export default Header;