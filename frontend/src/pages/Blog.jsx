import React from 'react'
import { getBlogbyid } from '../api/Api'
import { useParams } from 'react-router-dom'  
import { useEffect} from 'react'
import parse from 'html-react-parser';

export const Blog = () => {

  const apiURL = '//localhost:3000/';
  let {id} = useParams();

  const[blog, setBlog] = React.useState(null);
   useEffect(() => {
          async function fetchdata() {
              const allBlogs = await getBlogbyid(id);

               setBlog(allBlogs.data[0])
          }
          fetchdata();
      },[]);
  

  return (
    <div className='flex justify-center items-center'>
        { blog && <div className="flex flex-col w-[60%] overflow-hidden" >
        <h1 className='mt-1 text-3xl font-extrabold'>{blog.title}</h1>
        <div className='flex mt-4 mb-4'>
            <small>{blog.createdon}</small>
        </div>
        <img  className='rounded-lg'src={apiURL + blog.image} alt="" />
        <div>
           {parse (blog.post)}
        </div>
        </div>}
    </div>
  )
}

export default Blog
 