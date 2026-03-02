"use client";
import Link from "next/link";
import {useAuth} from "@/context/auth";


export default function UserLayout({children}){
    const {auth} = useAuth();
    return (
       <>
       {auth?.token && auth?.user? ( <div className="container-fluid">
            <div className="row">
                
                <div className="col-lg-12">{children}</div>
            </div>
        </div>):(
            <p className="d-flex justify-content-center align-itmes-center text-danger vh-100"> 
            Access Denied</p>
        )}
       </>
    );
}