import { LayoutDashboard ,HousePlug, HousePlus, ShoppingBasket, UserCog,ListOrdered} from "lucide-react"

export const navItem = [
    {
        name: 'main',
        item:[
            {
                 
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        isActive: true,
        access: ["ADMIN"]
      
            },
                {
                 
        title: "add shop",
        url: "/addshop",
        icon: HousePlus,
        isActive: true,
        access: ["ADMIN"]
      
            },
                {
                 
        title: "myshop",
        url: "/myshop",
        icon:  HousePlug,
        isActive: true,
        access: ["ADMIN"]
      
            },
                {
                 
        title: "prooduct",
        url: "/addproducts/:id",
        icon: ShoppingBasket,
        isActive: true,
        access: ["ADMIN"]
      
            },
                {
                 
        title: "profile",
        url: "/profile",
        icon:  UserCog,
        isActive: true,
        access: ["ADMIN"]
      
            },
                {
                 
        title: "order",
        url: "/order",
        icon:  ListOrdered,
        isActive: true,
        access: ["ADMIN"]
      
            }
        ]
    }
]