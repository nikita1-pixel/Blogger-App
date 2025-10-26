import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';


export const Createblog = () => {

    const [value, setValue] = useState('');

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
                <label htmlFor="" className='ml-1 text-gray-500'>Title</label>
                    <input type='text' className='h-10 border border-gray-300 rounded my-2 p-2 bg-white'/>
                    <label htmlFor="" className='ml-1 text-gray-500'>Category</label>
                    <select name='' id='' className='bg-white h-10 border border-gray-300 rounded my-2 p-2'>
                        {menu.map(x =>{
                            return(
                                <option value={x.text}>{x.text}</option>
                            )
                        })}
                    </select> 
                   <label htmlFor="" className='ml-1 text-gray-500'>Image</label>
                   <input type="file" className='h-10  border-gray-300 rounded my-2 p-2'/>
                   <label htmlFor="" className='ml-1 text-gray-500'>Post</label>
                   <ReactQuill className='bg-white rounded mb-2 mt-2 editingaera' theme="snow" value={value} onChange={setValue} />

                
                   <button className="bg-slate-500  text-white w-[130px] h-8  mt-2 rounded-lg">Create Blog</button>
            </div>
        </div>
        
    </div>
  )
}

export default Createblog