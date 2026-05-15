import Joi from "joi";
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { LoginUserReq } from "../../Axios Api/axios";
import { AuthContext } from "../Provider/AuthProvider";
const schema = Joi.object({
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required(),
  password: Joi.string().required(),
});

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useContext(AuthContext);
  let [message, setmessage] = useState("");
  let [errorMessage, setErrorMessage] = useState("");

  const [login, setLogin] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [formErrors, setFormErrors] = useState({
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
      const res = await LoginUserReq(value);
      if (res.status === 200) {
        setmessage("Successful Login");
        loginUser(
          { id: res.id, username: res.name, email: res.email },
          res.token,
        );

        setTimeout(() => {
          navigate("/home");
        }, 1000);
      } else if (res.status) setErrorMessage("Wrong Email or Password");
      else {
        setErrorMessage(res);
      }
    }
    setFormErrors(newErrors);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className='flex items-center justify-center bg4'>
        <fieldset className='fieldset bg-white border-base-300 rounded-box w-lg border my-10 '>
          <div>
            <img
              src='https://lh3.googleusercontent.com/aida-public/AB6AXuDuqF_WnbwVB5gTbRRj-uYxRKDDoyCOq2ilda403kc-tRbg7EVC8wUTNAO5dxZ6x83gv565g0O6soQS4tAE3uPfrxjE8O5P-2q6dvmm81FvQHSqejqssTjighq9g4xZFjoPsg4y2K2ZKC0L3ENRbxRAzuAjPAhFKnJlbVF_IFJdF8Rwwh16cEQP77inlr22ChyU_d-cmVquylPnBD71iXSGAzdwq6_PVBzuaYnMna7TSEc_xbYNp_sVl4w8ys9XnG4NAu92Hm13QWs'
              className=' w-200 h-30 grayscale '
            />
          </div>

          <div className='mx-3'>
            <h1 className='text-black text-5xl my-4 font-bold'>Welcome Back</h1>
            <p className='text-black mx-2 my-5'>
              Sign in to join the conversation on InsightPulse.
            </p>
            <form onSubmit={handleSubmit}>
              <label
                htmlFor='email'
                className='label mx-5 font-bold text-black text-lg'>
                Email
              </label>
              <input
                value={formData.email}
                onChange={handleChange}
                name='email'
                id='email'
                type='email'
                className='input mx-5 my-2 w-110 bg4 '
                placeholder='Email'
              />

              <label
                htmlFor='password'
                className='label mx-5 font-bold text-black text-lg'>
                Password
              </label>
              <input
                value={formData.password}
                onChange={handleChange}
                id='password'
                type='password'
                name='password'
                className='input mx-5 my-2 w-110 bg4'
                placeholder='Password'
              />

              {login && (
                <div className='toast toast-top toast-end my-20'>
                  <div className='alert alert-error text-white'>
                    <span> {login}</span>
                  </div>
                </div>
              )}

              <button className='btn btn-neutral w-110 mx-5 my-5'>Login</button>
            </form>
          </div>
        </fieldset>
      </div>

      <div>
        {(formErrors.email && (
          <div className='toast toast-top toast-end my-20'>
            <div className='alert alert-error text-white'>
              <span> {formErrors.email}</span>
            </div>
          </div>
        )) ||
          (formErrors.password && (
            <div className='toast toast-top toast-end my-20'>
              <div className='alert alert-error text-white'>
                <span> {formErrors.password}</span>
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
      </div>
    </>
  );
}
