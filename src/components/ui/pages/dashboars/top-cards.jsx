import { Card } from "../../card";

export default function HeadCards({data}){
    return(
        
        <div className="grid grid-cols-4 justify-center w-full bg-transparent gap-4">
      {data.map((item, index) => (
        <div key={index} className="p-4 border rounded ">
          
          <img 
            src={item.icon} 
            alt={item.title} 
            className="w-full h-40 object-cover rounded bg-none"
          />
        <div className="flex justify-between m-2">
                 <h1 className="">{item.title}</h1>
                 <h1 >{item.ammount}</h1>

        </div>

         

        </div>
      ))}
    </div>
       
      
    )
}