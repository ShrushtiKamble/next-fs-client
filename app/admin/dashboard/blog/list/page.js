'use client';
import axios from 'axios';
import {useState, useEffect} from 'react';  
import Link from 'next/link';
import toast from 'react-hot-toast';
import {useAuth} from '@/context/auth';
import {BsTrash3} from 'react-icons/bs';



export default function BlogList(){
    //context
    const {auth} = useAuth();
    //state
    const [blogs, setBlogs] = useState([]);

    useEffect(()=>{
        loadblogs();
    },[]);

    const loadblogs = async()=>{
        const {data} = await axios.get(`${process.env.NEXT_PUBLIC_API}/blogs`);
        setBlogs(data);
    };
const handleDelete = async(slug)=>{ 
    try{
        const answer = window.confirm('Are you sure you want to delete this blog?');
        console.log("answer:",answer);
        if(answer){
            const {data} = await axios.delete(
                `${process.env.NEXT_PUBLIC_API}/blog/${slug}`,
            {
                headers:{
                    Authorization: auth?.token, 
                },
            });
            toast.success('Blog deleted successfully');
            loadblogs();
        }
        
    }
    catch(err){
        console.log(err);
        toast.error('Something went wrong. Try again.');
    }
};

return (
    <div className='container-fluid'>
        <div className='row'>
            <h1> All Blogs</h1>
        </div>
        <div className='row'>
            {blogs.map((blog)=>{
                <div key={blog._id}>
                    <div className='d-flex justify-content-between p-3 m-1 bg-light' >
                        <Link href={`/admin/dashboard/blog/edit/${blog.slug}`}>
                    {blog.title}
                    </Link>
                    <BsTrash3 className='text-danger pointer' 
                    onClick={()=>handleDelete(blog.slug)} /> 
                    </div>
                </div>

            })}
        </div>
    </div>
);
   
}