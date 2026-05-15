import React, { useState, useContext } from "react";
import Joi from "joi";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { addPost, updatePost } from "../../Axios Api/axios";
const schema = Joi.object({
  id: Joi.number(),
  author: Joi.string().required(),
  authorAvatar: Joi.string().required(),
  title: Joi.string().required(),
  description: Joi.string().required(),
  imageUrl: Joi.string().required(),
  topic: Joi.string().required(),
});

export default function Post(props) {
  const location = useLocation();
  const postId = location?.state?.id || 0;
  const { posts, profiles } = props;
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const post = posts.find((p) => {
    return p.id === postId;
  });
  const profile = profiles.find((prof) => {
    return prof.id === user.id;
  });

  const [formData, setFormData] = useState({
    id: post?.id,
    author: user.username,
    authorAvatar: profile?.authorAvatar || "",
    title: post?.title || "",
    description: post?.description || "",
    imageUrl: post?.imageUrl || "",
    topic: post?.topic || "",
  });
  const [formErrors, setFormErrors] = useState({
    title: null,
    description: null,
    imageUrl: null,
    topic: null,
  });
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      title: null,
      description: null,
      imageUrl: null,
      topic: null,
    };

    const { value, error } = schema.validate(formData, { abortEarly: false });
    if (error) {
      error.details.forEach((err) => {
        newErrors[err.path[0]] = err.message;
      });
    } else {
      if (post) {
        await updatePost(value);
      } else {
        await addPost(value);
      }
      navigate("/home");
    }
    setFormErrors(newErrors);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className='flex flex-col items-center justify-center bg4'>
        <div className='m-auto text-center mt-20 '>
          <h1 className='font-bold text-black text-4xl'>
            Contribute to the Discourse
          </h1>
          <p className=' my-2'>
            Share your insights with our community of the thinkers and creators
          </p>
        </div>
        <fieldset className='fieldset bg-white border-base-300 rounded-box w-5xl border mx-auto my-10 py-5'>
          <form onSubmit={handleSubmit} className='mx-10'>
            <label
              htmlFor='title'
              className='label mx-3 font-bold text-black text-lg my-2'>
              Post Title
            </label>
            <input
              id='title'
              name='title'
              value={formData.title}
              onChange={handleChange}
              type='text'
              className='input mx-auto w-250 bg4'
              placeholder='A compelling title for your insight...'
            />
            <label
              htmlFor='description'
              className='label mx-3 font-bold text-black text-lg my-2'>
              Description
            </label>
            <textarea
              id='description'
              name='description'
              value={formData.description}
              onChange={handleChange}
              placeholder='Develop your thoughts here. High-quality discourse is encouraged.'
              className='textarea mx-auto w-250 h-60 bg4 '></textarea>

            <label
              htmlFor='imageUrl'
              className='label mx-3 font-bold text-black text-lg my-2'>
              Featured Image URL
            </label>
            <input
              id='imageUrl'
              name='imageUrl'
              value={formData.imageUrl}
              onChange={handleChange}
              type='text'
              className='input mx-auto w-250  bg4'
              placeholder='https://images.unsplash.com/photo...'
            />
            <label
              htmlFor='topic'
              className='label mx-3 font-bold text-black text-lg my-2'>
              Topic
            </label>
            <input
              id='topic'
              name='topic'
              value={formData.topic}
              onChange={handleChange}
              type='text'
              className='input mx-auto w-250  bg4'
              placeholder='Nature'
            />
            <div className='flex justify-end'>
              <button className='btn btn-neutral   my-10 mx-3 w-80'>
                Publish Post
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  strokeWidth={1.5}
                  stroke='currentColor'
                  className='size-6'>
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5'
                  />
                </svg>
              </button>
            </div>
          </form>
        </fieldset>
        <div className='text-center flex my-10'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            strokeWidth={1.5}
            stroke='currentColor'
            className='size-6'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M15.75 19.5 8.25 12l7.5-7.5'
            />
          </svg>

          <Link to='/home'>Discard and return Home </Link>
        </div>
      </div>

      {(formErrors.title && (
        <div className='toast toast-top toast-end my-20'>
          <div className='alert alert-error text-white'>
            <span> {formErrors.title}</span>
          </div>
        </div>
      )) ||
        (formErrors.description && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {formErrors.description}</span>
            </div>
          </div>
        )) ||
        (formErrors.imageUrl && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {formErrors.imageUrl}</span>
            </div>
          </div>
        )) ||
        (formErrors.topic && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {formErrors.topic}</span>
            </div>
          </div>
        ))}
    </>
  );
}
