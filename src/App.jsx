import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Button } from '@/components/ui/button'
import './App.css'
import { AppSidebar } from './components/ui/pages/dashboars/AppSideBar'
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './components/ui/pages/dashboars/dashboard'

import Myshop from './components/ui/pages/myshop/myshops'
import Addshop from './components/ui/pages/addshop/addshop-form'
import ProductList from './components/ui/pages/product/product-list'
import ProfileSettings from './components/ui/pages/profile/profile'
import OrderList from './components/ui/pages/orders/order-list'


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
 <BrowserRouter>
   <SidebarProvider>
     <div className='flex h-screen'>
       <AppSidebar />
      <main className='flex-1 overflow-auto'>
        <SidebarTrigger />
        <Routes>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route  path='/myshop' element={<Myshop />}/>
          <Route path='/addshop' element={<Addshop />}/>
          <Route path='/addproducts/:id' element={<ProductList />} />
          <Route path='/profile' element={<ProfileSettings />} />
          <Route path='/order' element={<OrderList />} />
        </Routes>
  
      </main>
     </div>
    </SidebarProvider>
 </BrowserRouter>

   </>
  )
}

export default App
