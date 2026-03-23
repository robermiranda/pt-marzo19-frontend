import { useState } from "react";
import type { ChangeEvent } from "react";
import { MainNavLink } from "./nav-link";


export function UserForm () {

    const [nombre, setNombre] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [message, setMessage] = useState<string>('')

    function handleNombreChange (e: ChangeEvent<HTMLInputElement>) {
        setNombre(e.target.value)
    }

    function handleEmailChange (e: ChangeEvent<HTMLInputElement>) {
        setEmail(e.target.value)
    }

    function handlePasswordChange (e: ChangeEvent<HTMLInputElement>) {
        setPassword(e.target.value)
    }

    async function handleSubmit() {
        
        const boxMessage: HTMLElement | null = document.getElementById('message');

        if ( ! boxMessage) {
            return <p>boxMessage is null</p>
        }

        // Resetear estilos del mensaje
        boxMessage.className = "mt-4 text-center text-sm font-medium"

        const datos = {
            nombre,
            email,
            password
        }

        try {
        // Cambia esta URL por la de tu servidor local
        const respuesta = await fetch('/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
            setMessage("¡Registro exitoso!")
            setNombre('')
            setEmail('')
            setPassword('')
        }
        else {
            setMessage(resultado.error || "Error al registrar")
            boxMessage.classList.add('text-red-600');
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error: unknown) {
        setMessage("No se pudo conectar con el servidor.")
        boxMessage.classList.add('text-red-600');
        }
    }

    return (
        <>
        <MainNavLink />
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Crear Cuenta</h2>
            
            <form id="user-form" className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                    <input type="text" id="nombre" required 
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        placeholder="Ej. Juan Pérez"
                        value={nombre}
                        onChange={handleNombreChange}/>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
                    <input type="email" id="email" required 
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={handleEmailChange}/>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                    <input type="password" id="password" required minLength={6}
                    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="••••••••"
                    value={password}
                    onChange={handlePasswordChange}/>
                </div>

                <button type="button"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md shadow-md transform active:scale-95 transition-all duration-150"
                    onClick={handleSubmit}>

                    Registrarse
                </button>
            </form>

            <div id="message" className="mt-4 text-center text-sm font-medium hidden">
                {message}
            </div>
        </div>
    </div>
    </>
    )
}