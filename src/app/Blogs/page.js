'use client'
import React from 'react'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
function page() {
 return ( 
 <div className="h-190 bg-amber-400 w-300  my-10 mx-auto font-bold text-4xl"> 
  <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-black text-white my-10 mx-10 ">Add Blog</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Blog</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1" >Discription</Label>
              <Input id="username-1" name="username"  />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-black text-white">Add</Button>
            </DialogClose>
           
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>

 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  <div className="bg-white rounded-md p-4 mx-10 my-10 flex flex-col w-full h-auto">
    <h1 className="text-2xl font-bold mb-2">Blog 1</h1>
    <p className="text-justify font-normal text-sm">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
      Lorem Ipsum has been the ...
    </p>
       <div className="flex gap-2">
              <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-gray-100 text-black px-3 py-1 mx-3 my-3 rounded text-sm ">Edit</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Blog?</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" defaultValue="Blog 1" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Discription</Label>
              <Input id="username-1" name="username" defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-black text-white">Upgrade</Button>
            </DialogClose>
           
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>

<AlertDialog>
  <AlertDialogTrigger><span className="bg-red-500 text-white px-3 py-1 mx-3 my-3 rounded text-sm ">
                Delete
              </span></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>localcost:3000 says</AlertDialogTitle>
      <AlertDialogDescription>
       Are you sure you want to delete this blog?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction className="bg-blue-700  text-white rounded-3xl">Ok</AlertDialogAction>
      <AlertDialogCancel className="rounded-3xl">Cancel</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
            </div>
    
  </div>
  <div className="bg-white rounded-md p-4 mx-10 my-10 flex flex-col w-full h-auto">
    <h1 className="text-2xl font-bold mb-2">Blog 2</h1>
    <p className="text-justify font-normal text-sm">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
      Lorem Ipsum has been the ...
    </p>
       <div className="flex gap-2">
                <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-gray-100 text-black px-3 py-1 mx-3 my-3 rounded text-sm ">Edit</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Blog?</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" defaultValue="Blog 2" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Discription</Label>
              <Input id="username-1" name="username" defaultValue=" Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-black text-white">Upgrade</Button>
            </DialogClose>
           
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
             <AlertDialog>
  <AlertDialogTrigger><span className="bg-red-500 text-white px-3 py-1 mx-3 my-3 rounded text-sm ">
                Delete
              </span></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>localcost:3000 says</AlertDialogTitle>
      <AlertDialogDescription>
       Are you sure you want to delete this blog?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction className="bg-blue-700  text-white rounded-3xl">Ok</AlertDialogAction>
      <AlertDialogCancel className="rounded-3xl">Cancel</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
            </div>
    
  </div>
  <div className="bg-white rounded-md p-4 mx-10 my-10 flex flex-col w-full h-auto">
    <h1 className="text-2xl font-bold mb-2">Blog 3</h1>
    <p className="text-justify font-normal text-sm">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
      Lorem Ipsum has been the ...
    </p>
       <div className="flex gap-2">
                <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-gray-100 text-black px-3 py-1 mx-3 my-3 rounded text-sm ">Edit</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Blog?</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" defaultValue="Blog 3" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Discription</Label>
              <Input id="username-1" name="username" defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-black text-white">Upgrade</Button>
            </DialogClose>
           
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
             <AlertDialog>
  <AlertDialogTrigger><span className="bg-red-500 text-white px-3 py-1 mx-3 my-3 rounded text-sm ">
                Delete
              </span></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>localcost:3000 says</AlertDialogTitle>
      <AlertDialogDescription>
       Are you sure you want to delete this blog?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction className="bg-blue-700  text-white rounded-3xl">Ok</AlertDialogAction>
      <AlertDialogCancel className="rounded-3xl">Cancel</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
            </div>
    
  </div>
  <div className="bg-white rounded-md p-4 mx-10 my-10 flex flex-col w-full h-auto">
    <h1 className="text-2xl font-bold mb-2">Blog 4</h1>
    <p className="text-justify font-normal text-sm">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
      Lorem Ipsum has been the ...
    </p>
       <div className="flex gap-2">
                <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-gray-100 text-black px-3 py-1 mx-3 my-3 rounded text-sm ">Edit</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Blog?</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" defaultValue="Blog 4" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Discription</Label>
              <Input id="username-1" name="username" defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-black text-white">Upgrade</Button>
            </DialogClose>
           
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
            <AlertDialog>
  <AlertDialogTrigger><span className="bg-red-500 text-white px-3 py-1 mx-3 my-3 rounded text-sm ">
                Delete
              </span></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>localcost:3000 says</AlertDialogTitle>
      <AlertDialogDescription>
       Are you sure you want to delete this blog?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction className="bg-blue-700  text-white rounded-3xl">Ok</AlertDialogAction>
      <AlertDialogCancel className="rounded-3xl">Cancel</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
            </div>
    
  </div>
  <div className="bg-white rounded-md p-4 mx-10 my-10 flex flex-col w-full h-auto">
    <h1 className="text-2xl font-bold mb-2">Blog </h1>
    <p className="text-justify font-normal text-sm">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
      Lorem Ipsum has been the ...
    </p>
       <div className="flex gap-2">
                <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="bg-gray-100 text-black px-3 py-1 mx-3 my-3 rounded text-sm ">Edit</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Blog?</DialogTitle>
            <DialogDescription>
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Title</Label>
              <Input id="name-1" name="name" defaultValue="Blog 5" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Discription</Label>
              <Input id="username-1" name="username" defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="bg-black text-white">Upgrade</Button>
            </DialogClose>
           
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
        <AlertDialog>
  <AlertDialogTrigger><span className="bg-red-500 text-white px-3 py-1 mx-3 my-3 rounded text-sm ">
                Delete
              </span></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>localcost:3000 says</AlertDialogTitle>
      <AlertDialogDescription>
       Are you sure you want to delete this blog?
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction className="bg-blue-700  text-white rounded-3xl">Ok</AlertDialogAction>
      <AlertDialogCancel className="rounded-3xl">Cancel</AlertDialogCancel>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>

            </div>
    
  </div>
 
</div>

 </div>
 )
}

export default page