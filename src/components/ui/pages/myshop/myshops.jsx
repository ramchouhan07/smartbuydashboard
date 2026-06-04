import { useEffect, useRef, useState } from "react";
import { Button } from "../../button";
import { Card } from "../../card";
import groceryshop from '@/assets/groceryshop.png'
// const data = [
//     {
//         "id": 1,
//         "name": "Fresh Mart",
//         "category": "Grocery",
//         "image": groceryshop,
//         "location": "Mumbai"
//     },
//     {
//         "id": 2,
//         "name": "Daily Needs Store",
//         "category": "Grocery",
//         "image": groceryshop,
//         "location": "Delhi"
//     },
//     {
//         "id": 3,
//         "name": "Green Basket",
//         "category": "Grocery",
//         "image": groceryshop,
//         "location": "Bangalore"
//     },
//     {
//         "id": 4,
//         "name": "Super Veggies",
//         "category": "Grocery",
//         "image": groceryshop,
//         "location": "Pune"
//     },
//     {
//         "id": 5,
//         "name": "City Grocery Hub",
//         "category": "Grocery",
//         "image": groceryshop,
//         "location": "Hyderabad"
//     }
// ]
import { useNavigate } from "react-router-dom";
export default function Myshop() {

    const navigate = useNavigate()

    const [shopdata, setShopdata] = useState([])

    const deleteshop = async (id) => {
        try {
            const res = await fetch(`http://localhost:8000/api/v1/shops/delete/${id}`, {
                method: "DELETE"
            });

   alert("shop deleted successfully")
            setData((prev) => prev.filter((item) => item._id !== id));
         

        } catch (error) {
            console.error("Error deleting shop:", error);
        }
    };


    useEffect(() => {
        const fetchshop = async () => {
            try {
                const res = await fetch("http://localhost:8000/api/shops");
                const data = await res.json();
                console.log("API Response:", res);
                console.log("Fetched shop data:", data);
                setShopdata(data);
            } catch (error) {
                console.error("Error fetching shop data:", error);
            }
        };

        fetchshop();
    }, []);


    return (
        <Card className=' grid grid-cols-1 m-4 p-4 ml-20 w-fit'>
            <div className=" flex justify-between">
                <h1 className="text-red-600 font-medium text-2xl">ɱყ ʂɧơ℘ʂ</h1>
                <Button onClick={() => navigate('/addshop')} className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded">
                    + add shop
                </Button>
            </div>
            <div className="grid sm:grid-cols-4 gap-8">
                {shopdata.map((item) => {
                    return <Card className='w-full '>
                        <img src={item.shopImage}
                            className="h-36 w-full" />
                        <h1 className="text-lg font-semibold text-gray-900 m-0 ml-4"> {item.title} </h1>
                        <h2 className="text-sm font-medium text-green-600 m-0 ml-4"> {item.category} </h2>
                        <p className="text-xs text-gray-500  ml-4 overflow-hidden size-full">   {item.description}    </p>
                        <p className="text-xs text-gray-500  ml-4">add.   {item.address}   </p>
                        <div className="flex justify-between">
                            <Button onClick={() => navigate(`/addproducts/${item._id}`)}>add products</Button>

                            <Button onClick={() => deleteshop(item._id)}>delete shop</Button>

                        </div>
                    </Card>
                })}
            </div>
        </Card>
    )
}













