'use client';

import {useRouter} from "next/navigation"
import {startTransition} from "react"

export default function ProductError({error, reset}:{error:Error, reset:()=>void}) {
      const router = useRouter();
      const reload=()=>{
        startTransition(() => {
          router.refresh();
        });
      };
  return (
    <div>
      {error.message}
      <button onClick ={()=>reload()}>Reload</button>
    </div>
  );
}
