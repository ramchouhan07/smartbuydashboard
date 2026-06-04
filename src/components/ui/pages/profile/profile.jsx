import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Badge } from "@/components/ui/badge";
import { Camera, CheckCircle2, Lock, EyeOff } from "lucide-react";
import { file } from "zod";

export default function ProfileSettings() {
  return (
    <div className="max-w-6xl mx-auto p-6 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Profile Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your account information and preferences</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">2</span>
            <Button variant="ghost" size="icon">🔔</Button>
          </div>
          <div className="flex items-center gap-2">
             <Avatar className="h-9 w-9">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>RS</AvatarFallback>
            </Avatar>
            <div className="text-left">
              <p className="text-sm font-medium leading-none">Rajesh Sharma</p>
              <p className="text-xs text-muted-foreground">Retailer</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>RS</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Input 
                type= "file"
                variant="outline" size="sm" className="h-8 gap-2" placeholder='Change Photo'>
                  {/* <Camera className="h-4 w-4" /> Change Photo */}
                </Input>
                <p className="text-xs text-muted-foreground">JPG, PNG. Up to 2MB</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name <span className="text-red-500">*</span></Label>
                <Input defaultValue="Rajesh Sharma" />
              </div>
              <div className="space-y-2 pt-6">
                <Input disabled className="bg-slate-50" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue="sharma@email.com" />
                <Input defaultValue="+91 98765 43210" className="mt-2" />
              </div>
              <div className="space-y-2">
                <Label>Business Name <span className="text-red-500">*</span></Label>
                <Input defaultValue="Rajesh Retail Store" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Business Information</CardTitle>
            <CardDescription>Retailer since March 2024</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Business Type</Label>
              <Select defaultValue="grocery">
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grocery">Grocery & General Store</SelectItem>
                  <SelectItem value="pharmacy">Pharmacy</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>PAN Number</Label>
              <Input defaultValue="PANOE1234F" />
            </div>
            <div className="space-y-2">
              <Label>GST Number</Label>
              <Input defaultValue="27ABCDE1234F1Z5" />
            </div>
          </CardContent>
        </Card>

        {/* Change Password */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Change Password</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 items-end">
                <div className="space-y-2">
                    <Label>Current Password</Label>
                    <Input type="password" />
                </div>
                <Select>
                    <SelectTrigger className="w-full" />
                    <SelectContent />
                </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>New Password</Label>
                <Select>
                    <SelectTrigger className="w-full" />
                    <SelectContent />
                </Select>
              </div>
              <div className="relative pt-6">
                <Input type="password" />
                <Lock className="absolute right-3 top-9 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <div className="relative">
                    <Input type="password" />
                    <EyeOff className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <div className="pt-6">
                <Button className="w-full bg-[#334155] hover:bg-[#1e293b]">Update Password</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Status */}
        <div className="space-y-6">
            <Card>
            <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-full">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                    <h3 className="font-semibold text-green-700">Account Status</h3>
                    <p className="text-sm text-green-600 font-medium">Verified Account</p>
                    <p className="text-xs text-muted-foreground mt-1">Your account is verified and active</p>
                </div>
                </div>
                
                <div className="grid grid-cols-2 mt-6 gap-y-4">
                <div>
                    <p className="text-xs text-muted-foreground">Member since</p>
                    <p className="text-sm font-semibold">March 15, 2024</p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total Shops</p>
                    <p className="text-sm font-semibold">Total Orders</p>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground">Total Orders</p>
                    <p className="text-sm font-semibold">2,647 Orders</p>
                </div>
                </div>
            </CardContent>
            </Card>
            <Button className="w-full bg-[#334155] hover:bg-[#1e293b] h-12 text-lg">Update Profile</Button>
        </div>
      </div>
    </div>
  );
}