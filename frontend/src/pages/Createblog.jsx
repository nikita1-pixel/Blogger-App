import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {uploadFile, createBlog} from '../api/Api';

export const Createblog = () => {

    const blankBlog ={
        "title": "",
        "image": "",
        "post": "<p><br></p>",
        "category": ""

    }

    const [newBlog, setNewBlog] = useState(blankBlog);

    const handleupload= async (event )=>{
        let uploaded = await uploadFile(event.target.files[0])
        if(uploaded.path){
            setNewBlog({...newBlog,image:uploaded.path})
        }
    }


    const handleSubmit = async () =>{
        let createdBlog = await createBlog(newBlog);
        if(createdBlog.desc == 1){
             setNewBlog(blankBlog);
             alert('Blog Created Successfully')
           
        }
        
    }
    const menu =[
        {text:'Nature', path:'/'},
        {text:'Travel', path:'/'},
        {text:'Technology', path:'/'},
        {text:'Food', path:'/'}

    ]
  return (
    <div className='flex w-full items-center justify-center'>
        <div className="bg-slate-200 w-[60%] p-5 rounded-2xl">
            <h1 className='text-2xl mb-5'>Create Blog Page</h1>
            <div className="flex flex-col">
                {/* small tag to on display if the data is gettig or updated */}
                {/* <small>{JSON.stringify(newBlog)}</small> */}
                <label htmlFor="" className='ml-1 text-gray-500'>Title</label>
                    <input type='text' value={newBlog.title} onChange={(e) => setNewBlog({...newBlog,title:e.target.value})} className='h-10 border border-gray-300 rounded my-2 p-2 bg-white'/>
                    <label htmlFor="" className='ml-1 text-gray-500'>Category</label>
                    <select  value={newBlog.category} onChange={(e) => setNewBlog({...newBlog,category:e.target.value})} name='' id='' className='bg-white h-10 border border-gray-300 rounded my-2 p-2'>
                            <option value="" default disabled>Select Category </option>
                        {menu.map(x =>{
                            return(
                                <option value={x.text}>{x.text}</option>
                            )
                        })}
                    </select> 
                   <label htmlFor="" className='ml-1 text-gray-500'>Image</label>
                   <input onChange={(e)=> handleupload(e)} type="file" className='h-10  border-gray-300 rounded my-2 p-2'/>
                   <label htmlFor="" className='ml-1 text-gray-500'>Post</label>
                   <ReactQuill className='bg-white rounded mb-2 mt-2 editingaera' theme="snow" value={newBlog.post} onChange={(e)=> {setNewBlog({...newBlog,post:e})}} />

                
                   <button onClick={() => handleSubmit()} className="bg-slate-500  text-white w-[130px] h-8  mt-2 rounded-lg">Create Blog</button>
            </div>
        </div>
        
    </div>
  )
}

export default Createblog