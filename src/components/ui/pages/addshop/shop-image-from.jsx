
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";

export default function ShopImageForm({ sendDataToParent }) {

    const [formData, setFormData] = useState({
  shopImage: "",
    opentime: "",
    closetime: "",
  })

const handleChange = (e) => {
  const { name, value, files } = e.target;

  setFormData({
    ...formData,
    [name]: files ? files[0] : value
  });
};

useEffect(() => {
  if (!formData.shopImage) return;

  const data = new FormData();
  data.append("shopImage", formData.shopImage);
  data.append("opentime", formData.opentime);
  data.append("closetime", formData.closetime);

  sendDataToParent(data);

}, [formData]);

    return (
        <Card className= ''>
          <div className  ="flex flex-col ml-4 items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-md">
  <h2 className="self-start mb-4 text-lg font-bold text-slate-800">Shop Image</h2>
  
  <label 
    htmlFor="dropzone-file" 
    className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-blue-100 rounded-xl bg-blue-50/30 cursor-pointer hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 group"
  >
    <div className="flex flex-col items-center justify-center pt-5 pb-6">
      <div className="mb-3 p-3 rounded-full bg-white shadow-sm border border-blue-50 group-hover:scale-110 transition-transform duration-200">
        <svg className="w-8 h-8 text-blue-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
        </svg>
      </div>
      
      <p className="mb-1 text-sm font-semibold text-slate-700">Upload Shop Photo</p>
      <p className="text-xs text-slate-500">
        Drag & drop or <span className="text-blue-600 font-medium">click to browse</span>
      </p>
      <p className="mt-2 text-[10px] uppercase tracking-wider font-bold text-slate-400">
        PNG, JPG up to 5MB
      </p>
    </div>
    
    <input id="dropzone-file" type="file" className="hidden" accept="image/*" name="shopImage" onChange={handleChange}/>
  </label>

  <div className="flex items-center mt-3 text-xs text-slate-500 italic">
    <svg className="w-3.5 h-3.5 mr-1.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.4１4 １.4１4l.7０７.7０７z" />
    </svg>
    Tip: Use a clear photo of your shop front 
  </div>
</div>



    <div className="max-w-xl space-y-4 p-4 bg-slate-50/50">
      
      {/* Card 1: Business Hours */}
      <Card className="border-none shadow-sm rounded-xl">
        <CardContent className="pt-3">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Business Hours</h3>
          
          <div className="grid grid-cols-2 `">
            {/* Opening Time */}
            <div className="space-y-2">
              <Label htmlFor="opening" className="text-slate-500 font-medium">
                Opening Time
              </Label>
              <div className="relative">
                <Input 
                 name="opentime" onChange={handleChange}
                  id="opening" 
                  type="text" 
                  placeholder="08:00 AM" 
                  className=" bg-white border-slate-200 focus-visible:ring-blue-500 h-11 w-1/2"
                />
                <Clock className="absolute right-32 top-3 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Closing Time */}
            <div className="space-y-2">
              <Label htmlFor="closing" className="text-slate-500 font-medium">
                Closing Time
              </Label>
              <div className="relative">
                <Input 
                 name="closetime" onChange={handleChange}
                  id="closing" 
                  type="text" 
                  placeholder="10:00 PM" 
                  className="pr-10 bg-white border-slate-200 focus-visible:ring-blue-500 h-11 w-1/2"
                />
                <Clock className="absolute right-32 top-3 h-5 w-5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  
        </Card>
    )
}