import Link from "next/link";
import { FcReading } from "react-icons/fc";

export default function BlogCard({blog}){
    return (
        <div className='col-6 mb-3' key={blog._id}>
            <div className='p-3 card'>
                <img src={`${process.env.API}/uploads/${blog.image}`} alt={blog.title}
                style={{height:"200px", objectFit:"cover"}}
                className="card-img-top shadow" />
            </div>
            <div className="card-body">
                <Link href={`/blog/${blog.slug}`}> <h5 className="card-title">{blog.title}</h5></Link>
                <p className="card-text">
                    {blog.content.replace(/<>.+^[]/g," ").substring(0,60)}...
                </p>
                <FcReading className="h2" />
                <Link href={`/blog/${blog.slug}`}>
                Read more
                </Link>
            </div>
        </div>
    )
}