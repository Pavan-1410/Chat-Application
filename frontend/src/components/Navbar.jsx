import React, { useState } from 'react';
import {useAuthStore } from '../store/useAuthStore';
import { Home, HomeIcon, LogOut, MessageSquare, Settings, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from "react-hot-toast";



const Navbar = () => {

  const [onHomePage, setONHomePage] = useState(true);
  const {logout, authUser} = useAuthStore();

  const handleLogout = () => {
  toast((t) => (
    <div className="w-52.5 text-sm">
      <p className="mb-2">Are you sure you want to logout?</p>

      <div className="flex gap-2">
        <button
          onClick={() => {
            logout();
            toast.dismiss(t.id);
          }}
          className="px-3 py-1 rounded-md bg-green-500 text-white text-xs font-medium hover:bg-green-600"
        >
          Yes
        </button>

        <button
          onClick={() => toast.dismiss(t.id)}
          className="px-3 py-1 rounded-md bg-zinc-200 text-zinc-700 text-xs font-medium hover:bg-zinc-300"
        >
          Cancel
        </button>
      </div>
    </div>
  ));
};

  return <>
    <header 
      className='bg-base-100 border-b border-base-300 fixed w-full top-0 z-40 backdrop-blur-lg'>
                <div className='container mx-auto px-4 h-16'>
        <div className='flex items-center justify-between h-full'>
          <div className='flex items-center gap-8'>
            <Link to="/" className='flex items-center gap-2.5 hover:opacity-80 transition-all'>
              <div className='w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center'>
                <MessageSquare className='w-5 h-5 text-primary'/>
              </div>
              <div className='text-lg font-bold'>
                Chatty
              </div>
            </Link>
          </div>
          <div className='flex items-center gap-2'>
            {/* <Link to="/setting" className='btn btn-sm gap-2 transition-colors'>
            <Settings className='size-4'/>
            <span className='hidden sm:inline'>Setting</span>
            </Link> */}

            {authUser && (
              <>
              
              {onHomePage ? <Link to="/profile"
              onClick={() => setONHomePage(!onHomePage)}
              className='btn btn-sm gap-2 '>
              <User className='size-5'/>
              <span className='hidden sm:inline'>Profile</span>
              </Link>  : <Link to="/"
              onClick={() => setONHomePage(!onHomePage)}
              className='btn btn-sm gap-2 '>
              <Home className='size-5'/>
              <span className='hidden sm:inline'>Home</span>
              </Link>
              }


              <button className='flex  items-center btn btn-sm gap-2' onClick={handleLogout}>
                <LogOut className='size-5'/>
                <span className='hiddne sm:inline'>Logout</span>
              </button>
              </>
            )
            }

          </div>
        </div>
      </div>
    </header>
  </>
};

export default Navbar;