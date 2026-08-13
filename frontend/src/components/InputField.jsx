import React, { useRef } from 'react';
import { useChatStore } from '../store/useChatStore';
import { useState } from 'react';
import { Image, Send, X } from 'lucide-react';
import toast from 'react-hot-toast';
const InputField = () => {
  const [text,setText] = useState("");
  const [imagepreview, setImagepreview] = useState(null);
  const fileInputRef = useRef(null);
  const {sendMessage, isMessageSending} = useChatStore()

  const handleImageChange =(e)=>{
    const files = e.target.files[0];
    if(!files.type.startsWith("image/")){
      toast.error("Please Select an image file")
      return;
    }
        // 5 MB limit
    if (files.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5 MB");
        e.target.value = "";
        return;
    }
    const reader = new FileReader();
      reader.onloadend = ()=>{
        setImagepreview(reader.result)
      };
    reader.readAsDataURL(files);
    
  }

  const removeImage = ()=>{
    setImagepreview(null);
    if(fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleSendMessage = async(e)=>{
    e.preventDefault()

    if(isMessageSending) return
    if(!text.trim() && !imagepreview) return

    try {
      await sendMessage({
        text:text.trim(),
        image:imagepreview,
      })
      console.log(text)

      // clear 
      setText("")
      setImagepreview(null)

      if(fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      toast.error("message not send")
      console.log("failed to send message",error)
    }
  }

  return(
    <div className="p-4 w-full">
      {imagepreview && (
        <div className="mb-3 flex items-center gap-2">
          <div className="relative">
            <img
              src={imagepreview}
              alt="Preview"
              className="w-20 h-20 object-cover rounded-lg border border-zinc-700"
            />
            <button
              onClick={removeImage}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-base-300
              flex items-center justify-center"
              type="button"
            >
              <X className="size-3" />
            </button>
          </div>
        </div>
      )}
      {/* form */}
      <form onSubmit={handleSendMessage} className='flex items-center gap-2'>
        <div className='flex-1 flex items-center gap-2'>
            <input type="text"
            className='w-full input input-bordered rounded-lg input-sm sm:input-md' 
            value={text}
            onChange={(e)=>{setText(e.target.value)}}
            placeholder='Type your massage...'
            />

            <input type="file"
            accept='image/*' 
            className='hidden'
            ref = {fileInputRef}
            onChange={handleImageChange}
            />

            <button 
            type='button'
            className={`hidden sm:flex btn btn-circle ${imagepreview ? "text-emerald-50" : "text-zinc-400"}`}
            onClick= { ()=> fileInputRef.current?.click()}
            >
            <Image size={20}/>
            </button>
            <button 
            type='submit'
            className='btn btn-sm btn-circle'
            disabled = {!text.trim() && !imagepreview || isMessageSending}
            
            
            >
              <Send size={20}/>
            </button>
        </div>
      </form>


    </div>
  )
};

export default InputField;