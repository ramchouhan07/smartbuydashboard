

import {
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useState } from "react"

// Local columns definition
const columns = [
    {
        accessorKey: "id",
        header: "ID",
    },
    {
        accessorKey: "name",
        header: "Product Name",
    },
    {
        accessorKey: "category",
        header: "Category",
    },
    {
        accessorKey: "price",
        header: "Price",
        cell: ({ getValue }) => `$${getValue()}`,
    },
    {
        accessorKey: "quantity",
        header: "Quantity",
    },
    {
        accessorKey: "status",
        header: "Status",
    },
    {
        accessorKey: "amount",
        header: "Amount",
    }
]

// Local mock data
const data = [
    {
        id: "1",
        name: "Wireless Headphones",
        category: "Electronics",
        price: "79.99",
        quantity: "2",
        status: "in order",
        amount: "COD"
    },
    {
        id: "2",
        name: "USB-C Cable",
        category: "Accessories",
        price: "12.99",
        quantity: "2",
        amount: "recieved",
        status: "delivered",
    },
    {
        id: "3",
        name: "Phone Case",
        category: "Accessories",
        price: "24.99",
        quantity: "2",
        status: "pending",
        amount: "pending"
    },
    {
        id: "4", 
        name: "Screen Protector",
        category: "Accessories",
        price: "9.99",
        quantity: "2",
        status: "Active",
        amount: "COD"
    },
    {
        id: "5",
        name: "External SSD",
        category: "Electronics",
        price: "129.99",
        quantity: "2",
        status: "Low Stock",
        amount: "recieved"
    },
]

export default function OrderList() {
   
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className="overflow-hidden rounded-md border w-3xl m-8">
            <Table className="w-full">

                {/* Header */}
                <TableHeader>
                    <TableRow>
                         <TableHead>id</TableHead>
                        <TableHead>product</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>delevary status</TableHead>
                    </TableRow>
                </TableHeader>

                {/* Body */}
                <TableBody>
                    {data.length > 0 ? (
                        data.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{item.id}</TableCell>
                                <TableCell>{item.name}</TableCell>


                                <TableCell
                                    className={`${item.amount === "recieved"
                                            ? "bg-green-200"
                                            : item.amount === "COD"
                                                ? "bg-red-200"
                                                : "bg-amber-200"
                                        }`}
                                >
                                    {item.amount}
                                </TableCell>

                                {/* Status Dropdown */}
                                <TableCell>
                                    <select
                                     className={`${item.status === "in order"
                                            ? "bg-green-200"
                                            : item.status === "pending"
                                                ? "bg-amber-200"
                                                : "bg-red-200"
                                        } border px-2 py-1 rounded`}
                                        defaultValue={item.status}
                                       
                                        onChange={(e) =>
                                            console.log(`Order ${item.id} status changed to:`, e.target.value)
                                           
                                        }
                                    >
                                        <option value="in order">in order</option>
                                        <option value="pending">Pending</option>
                                        <option value="delivered">delivered</option>
                                    </select>
                                </TableCell>

                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={3} className="text-center h-24">
                                No results.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>

            </Table>
        </div>
    );
}