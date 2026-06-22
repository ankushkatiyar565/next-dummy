"use client"
import React, { useState } from 'react'

function Page() {
  const [file, setfile] = useState()

  async function onSubmit(e) {
    e.preventDefault()
    console.log(file);
    const data = new FormData()
    data.set('file',file)
    let result = await fetch("api/upload",{
      method:"POST",
      body:data
    })
    result = await result.json()
    console.log(result);
    if(result.success){
      alert("file uploaded")
    }
    
    
  }

  return (
    <div style={{ padding: '20px' }}>
      <form onSubmit={onSubmit}>
        <input 
        className='border px-3 py-2'
          onChange={(e) => setfile(e.target.files?.[0])}
          type="file" 
          name="file"  
        />
        <br /><br />
        
        {/* Ekdam normal HTML bina kisi Tailwind ke */}
        <button type='submit' className='bg-blue-400 px-3 py-2 rounded-xl cursor-pointer' >
          Upload image
        </button>
      </form>
    </div>
  )
}

export default Page