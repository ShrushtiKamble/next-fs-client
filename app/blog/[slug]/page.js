import axios from "axios";
import parse from "html-react-parser";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Link from "next/link";

dayjs.extend(relativeTime);

async function fetchBlog(slug) {
    const {data} =await axios.get(`${process.env.NEXT_PUBLIC_API}/blog/${slug}`);
    
    return data;
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await fetchBlog(slug);

  return {
    title: blog.title,
    description: blog.content
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 60),
  };
}

export default async function BlogView({ params }) {
  const { slug } = await params;   // 👈 THIS is the missing line

  const blog = await fetchBlog(slug);

  return (
    <div className="container mb-5">
      <div className="row">
       <h1 className="bg-light p-5 rounded-5 text-center ">{blog.title}</h1>
      </div>
      <img src={`${process.env.API}/uploads/${blog.image}`}
      alt={blog.title}
      className="card-img-top shadow img-thumbnail p-3 mb-2 rounded-4" 
      style={{height:"400px",objectFit:"cover"}}
      />
      <div className="row">
        <p>Posted <b>{dayjs(blog.createdAt).fromNow()}</b> by{" "} 
            <b>{blog.postedBy.name}</b> in 
            <b> {blog.category}</b></p>
      </div>
      <div className="row">
        <div className="col card bg-light p-4 m-3">
            {parse(blog.content)}
        </div>
      
      </div>
      <div className="text-center m-4">
          <Link href="/">Back to Home</Link>
      </div>
    </div>
  );
}
