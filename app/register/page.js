"use client";
import { useState,useEffect} from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {useRouter} from "next/navigation";
import {useAuth} from "@/context/auth";

export default function RegisterPage(){
    //context
    const {setAuth} = useAuth();
    //state


    const [name,setName] = useState("Ryan");
    const [email,setEmail] = useState("ryan@gmail.com");
    const [password , setPassword] = useState("1234567");
    const [loading , setLoading] = useState(false);

    const router = useRouter(); 
    // console.log("auth in register =>",auth);

    const handleSubmit = async (e)=>{
        e.preventDefault();
        console.log(name, email ,password);
        try{
            setLoading(true);
            const {data}= await axios.post(`${process.env.NEXT_PUBLIC_API}/register`,{
                name,
                email,
                password
            });
            console.log("register =>",data);
            localStorage.setItem("auth", JSON.stringify(data));
            setAuth(data);

            setLoading(false);
            toast.success("Registered Successfully.");
            router.push("/");


        }
        catch(err){
            console.log(err);
            setLoading(false);
            toast.error(err?.response?.data?.error || "Something went wrong");

        }
    }   
    return (
        <div className="container">
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="row">
                <h2 className="mb-3">Register</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" 
                    value= {name} 
                    onChange={(e)=>setName(e.target.value)} 
                    placeholder="Enter your name" 
                    className="form-control mb-3"/> 

                    <input type="email" 
                    value= {email} 
                    onChange={(e)=>setEmail(e.target.value)} 
                    placeholder="Enter your email" 
                    className="form-control mb-3"/> 

                    <input type="password" 
                    value= {password} 
                    onChange={(e)=>setPassword(e.target.value)} 
                    placeholder="Enter your password" 
                    className="form-control mb-3"/> 

                    <button className="btn btn-primary" disabled={loading || !name || !email || !password}>
                        {loading ?'Loading...': 'Submit'}
                    </button>
                </form>
                </div>
            </div>
        </div>
    );
}