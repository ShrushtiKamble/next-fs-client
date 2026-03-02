"use client";
import {useState} from "react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import axios from "axios";
import {useAuth} from "@/context/auth";
import {useRouter} from "next/navigation";
import toast from "react-hot-toast";


export default function BlogEditForm({blog}){
    //context
    const {auth } = useAuth();

    //state
    const [title, setTitle] =useState(blog.title);
    const [content, setContent] =useState(blog.content);
    const [category, setCategory] =useState(blog.category);
    const [image, setImage] =useState(null);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            console.log(title,content,category,image);
            const formData = new FormData();
            formData.append("title",title);
            formData.append("content",content);
            formData.append("category",category);
            formData.append("image",image);

            const {data} = await axios.post(`${process.env.NEXT_PUBLIC_API}/blog/${blog.slug}`,
                    formData,{
                        headers:{
                            Authorization: `${auth?.token}`,
                        },
                    }
            );
            toast.success("Blog updated successfully.");
            router.push("/admin");
            console.log("data:",data);
        }
        catch(err){
            console.log(err);
            toast.error(err.response.data.error);

        }
    }

    return (
        <>
        <input 
        type="text"
        className="form-control mb-2"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        placeholder="Enter blog title" />

        <ReactQuill theme="snow" value={content} onChange={setContent} className="mb-2" />
        <input 
        type="text"
        className="form-control mb-2"
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
        placeholder="Enter blog category" />

        <label className="btn btn-outline-secondary">
            Upload image
            <input type="file" onChange={(e)=>setImage(e.target.files[0])} accept="image/*" hidden/>
        </label>

        {image && (
            <img 
        src={URL.createObjectURL(image)}
        style={{maxWidth:"100%", marginTop:"10px"}}
         />
         )}

        <br/>
        <button onClick={handleSubmit} className='btn btn-primary mt-2'>Submit</button>
    
        </>
    )

}