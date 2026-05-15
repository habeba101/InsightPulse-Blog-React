import { useContext, useState, useEffect } from "react";
import Joi from "joi";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";
import { addProfile, updateProfile } from "../../Axios Api/axios";

const schema = Joi.object({
  id: Joi.number().required(),
  username: Joi.string().required(),
  email: Joi.string().required(),
  bio: Joi.string().required(),
  authorAvatar: Joi.string().required(),
});
export default function Account(props) {
  const navigate = useNavigate();
  const { posts, profiles } = props;

  const { user } = useContext(AuthContext);
  const [updateMessage, setUpdateMessage] = useState("");
  const [addMessage, setAddMessage] = useState("");

  const profile = profiles.find((prof) => prof.id == user.id);
  const userPosts = posts.filter((post) => post.author === user.username);

  const [formData, setFormData] = useState({
    id: user.id,
    username: user.username || "",
    email: user.email || "",
    bio: profile?.bio || "",
    authorAvatar: profile?.authorAvatar || "",
  });
  const [formErrors, setFormErrors] = useState({
    bio: null,
    authorAvatar: null,
  });

  useEffect(() => {
    if (profile && user) {
      setFormData({
        id: user?.id,
        username: user?.username || "",
        email: user?.email || "",
        bio: profile?.bio || "",
        authorAvatar: profile?.authorAvatar || "",
      });
    }
  }, [profile?.bio, profile?.authorAvatar]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      bio: null,
      authorAvatar: null,
    };

    const { value, error } = schema.validate(formData, { abortEarly: false });

    if (error) {
      error.details.forEach((err) => {
        newErrors[err.path[0]] = err.message;
      });
    } else {
      if (profile) {
        const update = await updateProfile(value);
        setUpdateMessage(update);
      } else {
        const add = await addProfile(value);
        setAddMessage(add);
      }
    }

    setFormErrors(newErrors);
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className='z bg4 py-10'>
        <div className='flex flex-col mx-20'>
          <h1 className='font-bold text-4xl'>Profile Infromation</h1>
          <p className='t5 my-3'>
            Manage your public identity and account setting
          </p>
        </div>
        <fieldset className='border border-base-300 rounded-box mx-20 my-10 bg-white p-8'>
          <form className='flex flex-col gap-5' onSubmit={handleSubmit}>
            <div className='grid grid-cols-2 gap-4'>
              <div className='flex flex-col gap-1.5'>
                <label
                  htmlFor='username'
                  className='text-sm font-medium text-black'>
                  Username
                </label>
                <input
                  type='text'
                  id='username'
                  name='username'
                  className='input input-bordered w-full'
                  value={formData.username}
                  readOnly
                />
              </div>
              <div className='flex flex-col gap-1.5'>
                <label
                  htmlFor='email'
                  className='text-sm font-medium text-black'>
                  Email
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  className='input input-bordered w-full'
                  value={formData.email}
                  readOnly
                />
              </div>
            </div>
            <div className='flex flex-col gap-1.5'>
              <label
                htmlFor='authorAvatar'
                className='text-sm font-medium text-black'>
                Avatar URL
              </label>
              <input
                type='text'
                id='authorAvatar'
                name='authorAvatar'
                placeholder='https://example.avatar'
                className='input input-bordered w-full'
                value={formData.authorAvatar}
                onChange={handleChange}
              />
            </div>
            <div className='flex flex-col gap-1.5'>
              <label htmlFor='bio' className='text-sm font-medium text-black'>
                Bio
              </label>
              <textarea
                id='bio'
                name='bio'
                placeholder='Tell us a little about yourself...'
                className='w-full min-h-35 resize-y px-3.5 py-3 text-sm rounded-lg border border-gray-300 bg-white'
                value={formData.bio}
                onChange={handleChange}
              />
            </div>

            <button className='btn btn-neutral self-start'>Save changes</button>
          </form>
        </fieldset>
        <div>
          <div className='flex justify-between my-10 mx-20'>
            <h1>My recent Posts</h1>
            <div>{userPosts?.length || 0} &nbsp; posts total</div>
          </div>
          {userPosts?.map((post) => {
            return (
              <div className='mx-20' key={post.id}>
                <div className='card card-side bg-base-100 shadow-sm'>
                  <figure className='w-50 h-50'>
                    <img src={post.imageUrl} />
                  </figure>
                  <div className='card-body'>
                    <h2 className='card-title'>{post.title}</h2>
                    <p>{post.description}</p>
                    <div className='badge bg4 text-black'> {post.topic}</div>

                    <div className='card-actions justify-end'>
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
                  </div>
                </div>
              </div>
            );
          })}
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

      {(addMessage && (
        <div className='toast toast-top toast-end my-20'>
          <div className='alert alert-success text-white'>
            <span> {addMessage}</span>
          </div>
        </div>
      )) ||
        (updateMessage && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-success text-white'>
              <span> {updateMessage}</span>
            </div>
          </div>
        )) ||
        (formErrors.bio && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {formErrors.bio}</span>
            </div>
          </div>
        )) ||
        (formErrors.authorAvatar && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {formErrors.authorAvatar}</span>
            </div>
          </div>
        ))}
    </>
  );
}
