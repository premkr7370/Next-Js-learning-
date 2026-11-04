// 'use client'
// import "./globals.css"

// export default function GlobalError(){
//       return(
            
//             <div className="bg-red-500 text-white p-4">
//                   <h1>Something went wrong!</h1>
//                   <button onClick={()=>window.location.reload()}>Reload</button>
//             </div>
            
//       )
// }


'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-red-600">
            Something went wrong!
          </h2>

          <p>{error.message}</p>

          <button
            onClick={() => reset()}
            className="mt-4 rounded bg-black px-4 py-2 text-white"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
