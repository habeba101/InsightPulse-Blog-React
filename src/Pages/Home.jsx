import React, { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
export default function Home(props) {
  const { user } = useContext(AuthContext);
  let { posts } = props;
  return (
    <>
      <div className='bg4 px-5 py-5'>
        <h1 className='text-6xl font-bold pt-10'>The contemporary Digest</h1>
        <p className='text-xl my-5'>
          Exploring the intersection of high-end design, sustainable technology,
          and intellectual discourse.
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 '>
          {posts.map((post) => (
            <div
              className='card bg-base-100 shadow-xl rounded-none'
              key={post.id}>
              <figure>
                <img src={post.imageUrl} />
              </figure>
              <div className='card-body'>
                <div className='badge badge-ghost'>{post.topic}</div>
                <h2 className='card-title'>{post.title}</h2>
                <p>{post.description}</p>
                <div className=''>
                  <div className='avatar'>
                    <div className='w-14 rounded-full'>
                      <img src={post.authorAvatar} />
                    </div>
                    <p className='m-auto mx-6'>{post.author}</p>
                  </div>
                </div>
                {user?.username === post.author && (
                  <div className=' card-actions justify-end'>
                    <button
                      className='btn  bg-white'
                      onClick={() => {
                        props.handleEdit(post.id);
                      }}>
                      Edit
                    </button>
                    <button
                      className='btn text-red-600  bg-white'
                      onClick={() => {
                        props.handleDelete(post.id);
                      }}>
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className='fab my-15'>
          <button className='btn w-15 h-15 bg-neutral'>
            <Link to='/post'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                strokeWidth={1.5}
                stroke='currentColor'
                className='size-6 text-white '>
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  d='M12 4.5v15m7.5-7.5h-15'
                />
              </svg>
            </Link>
          </button>
        </div>
      </div>
    </>
  );
}
