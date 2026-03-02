"use client";
import Link from "next/link";
import {useAuth} from "@/context/auth";


export default function AdminLayout({children}){
    const {auth} = useAuth();
    return (
       <>
       {auth?.token && auth?.user?.role==="Admin"? ( <div className="container-fluid">
            <div className="row">
                <div className="col-lg-3">
                    <nav className="nav d-flex justify-content-center bg-light m-2">
                        <Link className="nav-link" href="admin/dashboard/blog/create">
                        Create Blog
                        </Link>
                    </nav>
                </div>
                <div className="col-lg-9">{children}</div>
            </div>
        </div>):(
            <p className="d-flex justify-content-center align-itmes-center text-danger vh-100"> 
            Access Denied</p>
        )}
       </>
    );
}