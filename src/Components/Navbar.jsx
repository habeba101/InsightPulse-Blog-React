import React, { useContext } from "react";
import { Link } from "react-router";
import Login from "../Pages/Login";
import { AuthContext } from "../Provider/AuthProvider";
export default function Navbar(props) {
  const { user, token } = useContext(AuthContext);
  return (
    <>
      <div className='navbar bg-base-100 shadow-sm'>
        <div className='navbar-start'>
          <p className='text-xl font-bold mx-5'>
            <Link to='/'>InsightPulse</Link>
          </p>
          <ul className='flex'>
            {user && Object.keys(user).length > 0 && (
              <>
                <li className='t5 mx-3'>
                  <Link to='home'>Home</Link>
                </li>
                <li className='t5 mx-3'>
                  <Link to='account'>Account</Link>
                </li>
                <p>Hi {user.username}</p>
              </>
            )}
          </ul>
        </div>

        <div className='navbar-end gap-2'>
          {token ? (
            <button
              className='btn border-black bg-white '
              onClick={props.handleLogout}>
              Logout
            </button>
          ) : (
            <div className='flex'>
              <button className='btn border-0 bg-white'>
                <Link to='login'>Log in</Link>
              </button>
              <button className='btn bg1 text-white'>
                <Link to='register'>Register</Link>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
