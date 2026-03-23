import { useState, useEffect } from "react";
import { MainNavLink } from "./nav-link";

type Tuser = {
    id: number;
    nombre: string;
    email: string;
}

export function UsersList () {

    const [usuarios, setUsuarios] = useState<Tuser[]>([])

    useEffect(() => {
        async function fetchData () {
            //const res = await fetch('http://localhost:3001/users')
            const res = await fetch('/users')

            if ( ! res.ok) {
                console.error('Error en la respuesta del servidor');
            }

            const data = await res.json();

            setUsuarios(data.data)
        }

        fetchData()
        
    }, [])

    return (
        <>
        <MainNavLink />
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
            <div className="lg:w-full max-w-4xl bg-white rounded-xl shadow-md overflow-hidden">
                
                <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800">Usuarios Registrados</h2>
                <p className="text-sm text-gray-500">Lista detallada de la base de datos SQLite</p>
                </div>

                <div className="overflow-x-auto">
                <table className="lg:w-full text-left border-collapse">
                    <thead>
                    <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-semibold">
                        <th className="px-6 py-4">ID</th>
                        <th className="px-6 py-4">Nombre</th>
                        <th className="px-6 py-4">Correo Electrónico</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                    {
                        usuarios.length > 0 ? (
                            usuarios.map((user) => (
                            <tr key={user.id} className="hover:bg-blue-50 transition-colors">
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.id}</td>
                                <td className="px-6 py-4 text-sm text-gray-700">{user.nombre}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                            </tr>
                            ))
                        ) :
                        (
                            <tr>
                            <td colSpan={3} className="px-6 py-10 text-center text-gray-400 italic">
                                No hay usuarios registrados todavía.
                            </td>
                            </tr>
                        )
                    }
                    </tbody>
                </table>
                </div>
                
                <div className="px-6 py-3 bg-gray-50 text-right">
                <span className="text-xs text-gray-400">Total: {usuarios.length} registros</span>
                </div>
            </div>
        </div>
    </>
    )
}