import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { IoPerson, IoLogOut, IoChevronDownSharp, 
    IoPeopleOutline, IoCalendarOutline, IoRestaurantOutline } from "react-icons/io5";
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

function NavbarAdmin() {
    const { user, logOut } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="bg-zinc-700 my-3 flex justify-between 
        py-5 px-10 rounded-lg">
            <Link to='/admin/panel'>
                <h1 className="text-2xl font-bold">Restaurante El Titanic - Admin</h1>
            </Link>
            <ul className="flex gap-x-2">
                <li>
                    <Menu>
                        <MenuButton className="inline-flex items-center gap-2 rounded-md bg-zinc-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-700 data-open:bg-gray-700">
                            Gestión
                            <IoChevronDownSharp size={30} className="fill-white/60" />
                        </MenuButton>

                        <MenuItems
                            transition
                            anchor="bottom end"
                            className="w-52 origin-top-right rounded-xl border border-white/5 bg-zinc-700 p-1 text-sm/6 text-white transition duration-100 
                                       ease-out [--anchor-gap:--spacing(1)] 
                                       focus:outline-none data-closed:scale-95 data-closed:opacity-0"
                        >
                            <MenuItem>
                                <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                                    onClick={() => { navigate('/admin/mesas') }}
                                >
                                    <IoRestaurantOutline size={30} className="fill-white/30" />
                                    Mesas
                                </button>
                            </MenuItem>
                            <MenuItem>
                                <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                                    onClick={() => { navigate('/admin/reservaciones') }}
                                >
                                    <IoCalendarOutline size={30} className="fill-white/30" />
                                    Reservaciones
                                </button>
                            </MenuItem>
                            <MenuItem>
                                <button className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                                    onClick={() => { navigate('/admin/clientes') }}
                                >
                                    <IoPeopleOutline size={30} className="fill-white/30" />
                                    Clientes
                                </button>
                            </MenuItem>
                            <div className="my-1 h-px bg-white/5" />
                            <MenuItem>
                                <button 
                                    className="group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10"
                                    onClick={async () => {
                                        await logOut();
                                        setTimeout(() => {
                                            navigate('/');
                                        }, 100);
                                    }}
                                >
                                    <IoLogOut size={30} className="fill-white/30" />
                                    Salir
                                </button>
                            </MenuItem>
                        </MenuItems>
                    </Menu>
                </li>
                <li className="ml-2 flex items-center">
                    <IoPerson size={30} /> {user.nombre || user.email}
                </li>
            </ul>
        </nav>
    )
}

export default NavbarAdmin