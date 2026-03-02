"use client";
import Link from 'next/link';
import {useAuth} from '@/context/auth';
import {useRouter} from 'next/navigation';
import {AiFillLayout,
    AiOutlineLogin,
    AiOutlineLogout,
    AiOutlineUserAdd,
    AiOutlineDashboard
} from 'react-icons/ai'

export default function TopNav(){
    const {auth, setAuth} = useAuth();
    const router = useRouter();

    const logout=()=>{
        setAuth(null);
        localStorage.removeItem("auth");
        router.push("/login");
    };

    return (
        <nav className="nav d-flex justify-content-between p-2 shadow mb-2 ">
            <Link className='nav-link d-flex align-items-center' href='/'>
            <AiFillLayout /><span className='mx-1'>Home</span></Link>
            
            {auth?.token?
            (<>
            <Link className='nav-link d-flex align-items-center' href={`${auth?.user?.role==="Admin"? "/admin":"/user"}`}><AiOutlineDashboard /><span className='mx-1'>Dashboard</span></Link>
            <a onClick={logout} className='nav-link pointer'> <AiOutlineLogout /><span className='mx-1'>Logout</span></a>
            </>)
            :
            (<>
            <Link className='nav-link d-flex align-items-center' href='/login'><AiOutlineLogin /><span className='mx-1'>Login</span></Link>
            <Link className='nav-link d-flex align-items-center' href='/register'><AiOutlineUserAdd /><span className='mx-1'>Register</span></Link>
            </>)}
            
            
        </nav>
    );

}