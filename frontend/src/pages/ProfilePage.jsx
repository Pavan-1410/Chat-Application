import React, { useState } from 'react';
import defaultProfilePic from '../store/image.png';
import { useAuthStore } from '../store/useAuthStore';
import { Camera, CameraIcon, Mail, User } from 'lucide-react';

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfilePic } = useAuthStore();
  const [selectedImage, setSelectedImage] = useState(null)

  const handleUpdateImage = (e)=>{
      const file = e.target.files[0]
      if(!file) return;
      // converting to base 64 format

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = async()=>{
        const base64Image = reader.result;
        setSelectedImage(base64Image)
        await updateProfilePic({profilePic : base64Image})
      }
  }
  return(
  <div className='dh-screen overflow-hidden'>
    <div className='max-w-2xl mx-auto p-4 py-4 h-full'>
      <div className='bg-base-300 rounded-xl p-6 space-y-8 h-full flex flex-col justify-center overflow-hidden'>
        <div className='text-center'>
          <h1 className='text-2xl font-semibold'>Profile</h1>
          <p className='mt-2'>Your Profile information</p>
        </div>
      {/* avatar of uploading image */}
      <div className='flex flex-col items-center gap-4'>
        <div className='relative flex flex-col items-center'>
          <div className='relative size-32'>
            <div className='size-32 rounded-full overflow-hidden bg-base-100'>
              <img src={selectedImage|| authUser?.profilepic || defaultProfilePic} alt="Profile Pic"
                className='size-32 rounded-full object-cover boarder-4'
                style={{ transform: 'scale(1.20)', transformOrigin: 'center' }}
              />
            </div>
            <label 
              // htmlFor='avtar-upload'
              className={`absolute bottom-1 right-1 bg-base-content hover:scale-105 p-2 rounded-full cursor-pointer transition-all duration-200 border border-base-300 ${isUpdatingProfile ? "animate-pulse pointer-events-none " : ""}`}
            >
              <Camera className='size-5 text-base-200'/>
              <input type="file"
                // id="avtar-upload"
                className='hidden'
                accept='image/*' 
                onChange={handleUpdateImage}
                disabled={isUpdatingProfile} />
            </label>
          </div>
          <p className='text-sm text-zinc-400 pt-4'>  
              {isUpdatingProfile? "Uploading..." :"Click the Camera Icon to Update Your Profile "}
          </p>
        </div>
        <div className='space-y-6 w-[70%]'>
          <div className='space-y-1.5'>
            <div className='text-sm text-zi flex items-center gap-2'>
              <User className='size-4'/>
              Full Name
            </div>
            <p className='px-4 py-2.5 bg-base-200 rounded-lg border '>{authUser?.fullname}</p>
          </div>
          <div className='space-y-1.5'>
            <div className='text sm text-zinc-400  flex items-center gap-2'>
              <Mail className='size-4'/>
              Email Address 
            </div>
            <p className='px-4 py-2.5 bg-base-200 rounded-lg border '>{authUser?.email}</p>

          </div>
        </div>
        <div className='mt-6 bg-base-300 rounded-xl p-6 w-[80%]'>
          <h2 className='text-lg font-medium mb-4'>Account Information</h2>
          <div className='space-y-3 text-sm'>
            <div className='flex items-center justify-between py-2 border-b border-zinc-700'>
              <span>Member Since</span>
              <span>{authUser?.createdAt?.split("T")[0] || 'N/A'}</span>
            </div>
            <div className='flex items-center justify-between py-2'>
              <span>Account Status</span>
              <span className='text-green-500'>Active</span>
            </div>
          </div>

        </div>

      </div>


      </div>
    </div>
   </div>
   
   )
};

export default ProfilePage;