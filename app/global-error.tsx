'use client'
import "./globals.css"

export default function GlobalError(){
      return(
            
            <div className="bg-red-500 text-white p-4">
                  <h1>Something went wrong!</h1>
                  <button onClick={()=>window.location.reload()}>Reload</button>
            </div>
            
      )
}