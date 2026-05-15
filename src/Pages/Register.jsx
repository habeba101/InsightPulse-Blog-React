import Joi from "joi";
import React, { useState } from "react";
import { RegisterUser } from "../../Axios Api/axios";
const schema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required(),
  password: Joi.string().required(),
});
export default function Register() {
  let [message, setmessage] = useState("");
  let [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState({
    username: null,
    email: null,
    password: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      email: null,
      password: null,
    };

    const { value, error } = schema.validate(formData, { abortEarly: false });

    if (error) {
      error.details.forEach((err) => {
        newErrors[err.path[0]] = err.message;
      });
    } else {
      const res = await RegisterUser(value);
      if (res === 201) setmessage("Successful Register , Please Sign in");
      else setErrorMessage(res);
    }
    setFormErrors(newErrors);
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className='flex flex-col items-center justify-center bg4'>
        <div className='flex flex-col my-3'>
          <h1 className='m-auto my-5 text-5xl font-bold'>InsightPulse</h1>
          <p className='uppercase t6 m-auto'>Join the global discourse</p>
        </div>
        <fieldset className='fieldset bg-white border-base-300 rounded-box w-xl border my-10 '>
          <form onSubmit={handleSubmit}>
            <label
              htmlFor='username'
              className='label mx-6 font-bold text-black text-lg mt-10'>
              User Name
            </label>
            <input
              value={formData.username}
              onChange={handleChange}
              id='username'
              name='username'
              type='text'
              className='input mx-6 w-130 bg4 my-3 '
              placeholder='John Doe'
            />
            <label
              htmlFor='email'
              className='label mx-6 font-bold text-black text-lg'>
              Email
            </label>
            <input
              value={formData.email}
              onChange={handleChange}
              id='email'
              name='email'
              type='email'
              className='input mx-6 w-130 bg4 my-3'
              placeholder='name@insightpulse.com'
            />

            <label
              htmlFor='password'
              className='label mx-6 font-bold text-black text-lg'>
              Password
            </label>
            <input
              value={formData.password}
              onChange={handleChange}
              name='password'
              id='password'
              type='password'
              className='input mx-6 w-130 bg4 my-3'
              placeholder='Password'
            />
            <button className='btn btn-neutral w-130 mx-6 my-5'>Login</button>
          </form>
        </fieldset>
      </div>
      {(formErrors.username && (
        <div className='toast toast-top toast-end'>
          <div className='alert alert-error text-white'>
            <span>{formErrors.username}</span>
          </div>
        </div>
      )) ||
        (formErrors.email && (
          <div className='toast toast-top toast-end'>
            <div className='alert alert-error  text-white'>
              <span>{formErrors.email}</span>
            </div>
          </div>
        )) ||
        (formErrors.password && (
          <div className='toast toast-top toast-end'>
            <div className='alert alert-error text-white'>
              <span>{formErrors.password}</span>
            </div>
          </div>
        )) ||
        (message && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-success text-white'>
              <span> {message}</span>
            </div>
          </div>
        )) ||
        (errorMessage && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {errorMessage}</span>
            </div>
          </div>
        ))}
    </>
  );
}
