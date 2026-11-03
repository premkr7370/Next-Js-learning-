 
 function getReandomInit(count:number){
      return Math.floor(Math.random()*count)
}
 
 export default function ProductLayout({
      children,
      }: Readonly<{
            children: React.ReactNode;
      }>) 
      
      
      {

      const randInit=getReandomInit(2)
      if(randInit==1){
            throw new Error('Error loading layout')
      }
      return(
            <div>
                  <div>
                        <h1>New Arrivals</h1>
                  </div>
                  {children}


            </div>
      )
 }