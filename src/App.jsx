import React from "react";
import 'remixicon/fonts/remixicon.css'

const App =() =>{
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center text-white">
      <div className="gap-6 flex flex-col items-center w-full max-w-md  rounded-2xl wshadow-xl backdrop-blur-xl border border border-slate-700 p-10">
        <img src="data:image/jpeg;base64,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"
         alt="avatr.png"
         className="w-32 h-32 rounded-full border-4 border-slate-700 object-cover" />

         <div className="text-center"> 
          <h1 className="font-medium text-3xl tracking-wide">Avatar Generator</h1>
          <p className="text-slate-300 font-bold">Generate Unlimted Avatars for your website</p>
         </div>


        <div className="w-full space-y-4">
          <select 
            className="bg-slate-900/60 w-full p-3 rounded-xl" 
            name="" 
            id="">
              <option value="male">Male</option>
          </select>

          <div className="bg-slate-900/60 w-full p-3 rounded-xl">
              https://test.com
            </div>
        </div>

        <div className="flex w-full gap-4">
          <button className="flex-1 bg-gradient-to-r from-rose-500 to-orange-600 font-medium rounded-lg py-2 hover:scale-105 transition-transform">
            <i className="ri-arrow-right-up-line mr-1"></i>
            Change
          </button>
            <button className="flex-1 bg-gradient-to-r from-green-500 to-cyan-600 font-medium rounded-lg py-2 hover:scale-105 transition-transform">
            <i className="ri-download-line mr-1"></i>
            Download
          </button>
            <button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-600 font-medium rounded-lg py-2 hover:scale-105 transition-transform">
            <i className="ri-file-copy-line mr-1"></i>
            Copy
          </button>
        </div>

      </div>
    </div>    
  )
}

export default App;