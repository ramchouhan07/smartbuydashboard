import { Grid } from "lucide-react";
import { Card } from "../../card";
import { RevanueGraph } from "./revanue-graph";
import HeadCards from "./top-cards";
import { Store } from "lucide-react";
import earning from '@/assets/earning.png'
import order from '@/assets/orders.png'
import product from '@/assets/product.png'
import shop from '@/assets/shop.png'
import { ActiveUserGraph } from "./active-user-graph";

const data = [
  {
    title: 'Total Shops',
    icon: shop,
    ammount: 12
  },
  {
    title: 'Product',
    icon: product,
    ammount: 23
  },
  {
    title: 'Order',
    icon: order,
    ammount: 31
  },
  {
    title: 'Earning',
    icon: earning,
    ammount: 45000
  },

]

export default function Dashboard() {

  return (
    <>
      <Card className='grid grid-cols-1'>
        <div className="flex justify-between gap-4 m-4 ">
          <HeadCards data={data} />

        </div>
        <div className=' grid grid-cols-1 md:grid-cols-2 gap-4'>
          <RevanueGraph className=" " />
          <ActiveUserGraph />

        </div>


      </Card>


    </>
  )
}