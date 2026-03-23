import { Link } from "react-router"

export function MainNavLink() {
    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex justify-between h-16 items-center">
                <div className="shrink-0 font-bold text-blue-600 text-lg">
                    AdminApp
                </div>

                <div className="flex space-x-8">
                    <Link to="/user-form" 
                        className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200">
                        
                        Registro de Usuario
                    </Link>
                    <Link to="/users-list" 
                        className="text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200">
                        
                        Lista de Usuarios
                    </Link>
                </div>
                </div>
            </div>
        </nav>
    )
}