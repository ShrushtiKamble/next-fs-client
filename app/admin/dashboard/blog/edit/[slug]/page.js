import axios from "axios";
import BlogEditForm from "@/components/blog/BlogEditForm";

async function fetchBlog(slug) {
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API}/blog/${slug}`);
    return data;
}




export default async function BlogEdit(params){
    console.log("params:",params);
    const blog = await fetchBlog(params.slug);

    return (
        <div className="container mb-5">
            <div className="row">
                <h2 className="bg-light p-5 rounded-5">Blog Edit</h2>
            </div>
            <div className="row">
                <div className="col">
                    <img src={`${process.env.NEXT_PUBLIC_API}/uploads/${blog.image}`} alt={blog.title} 
                    style={{height:'200px',objectFit:'cover'}}
                    className="img img-fluid card-img-top img-thumbnail rounded-5 mb-2" />
                    {/* <pre>{JSON.stringify(blog,null,4)}</pre> */}
                    <BlogEditForm blog={blog} />
                </div>
            </div>
        </div>
    )
}