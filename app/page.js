import Image from "next/image";
import axios from "axios";
import BlogCard from "@/components/blog/BlogCard";

async function fetchBlogs(){
    const {data} = await axios.get(`${process.env.API}/blogs`);
    console.log("API =", process.env.API);
    console.log(data);

    return data;
}

export const metadata={
    title:" Latest blogs on Wed Devlopment",
    description:"Programming blogs on React and next.js"
};


export default async function Home(){
    const blogs= await fetchBlogs();
    console.log("BLOG DATA =>", blogs);
    return (
        <div className="container">
            <h1>Home</h1>
            <div className="row" >
                {blogs.map((blog)=> <BlogCard blog={blog} key={blog._id}/>)}
            </div>
            
        </div>
    )
}
