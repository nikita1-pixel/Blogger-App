import React from 'react'
import { Blogcard } from '../components/Blogcard'
import { useEffect } from 'react'
import { getBlogs } from '../api/Api'
import { useState } from 'react'

export const Home = () => {


    const [blogs, setBlogs] = useState(null);


    useEffect(() => {
        async function fetchdata() {
            const allBlogs = await getBlogs()
             setBlogs(allBlogs.data)
        }
        fetchdata();
    },[]);


    const data=[
        {
        title:'BLOG TITLE',
        image:'https://picsum.photos/207/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/204/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/208/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/205/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/203/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/201/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/207/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/206/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
    {
        title:'BLOG TITLE',
        image:'https://picsum.photos/204/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
     {
        title:'BLOG TITLE',
        image:'https://picsum.photos/205/300',
        description:'BLOG DESCRIPTION',
        creation:'24 jan, 2024',
        comments:'0'
    },
]
  return (
    <div>
        <p>{JSON.stringify(blogs)}</p>
        <div className='grid sm-grid-col-2 md:grid-cols-3 gap-5'>
           {data.map(x =>{
            return<Blogcard blogdata={x}/>
           })}
            
        </div>
    </div>
  )
}

export default Home

