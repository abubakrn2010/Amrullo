
import { useState } from "react";
import type { FormEvent } from "react";

import {
  useAddcontactsMutation,
  useDeleteconMutation,
  useGetcontactsQuery,
  useGetfoldersQuery,
} from "@/store/rtodo";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Foldcell from "./Foldcell";

const Contacts = () => {
  const { data } = useGetcontactsQuery();
  const datac = useGetfoldersQuery();

  const [addcontact] = useAddcontactsMutation();
  const [deletecon] = useDeleteconMutation();

  const [open, setOpen] = useState(false);

  const handleAddcontact = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const newUcontact = {
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value,
      note: form.note.value,
      ...(form.select.value
        ? { folder_id: String(form.select.value) }
        : {}),
    };

    try {
      await addcontact(newUcontact).unwrap();

      form.reset();
      setOpen(false);
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deletecon(id).unwrap();
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  return (
    <div className="box-border min-h-screen w-full min-w-0 bg-slate-50 px-5 py-8 md:px-10 lg:px-12">
      <div className="flex w-full flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Contacts
          </h1>
          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Manage all your contacts and organize them into folders.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="h-12 shrink-0 rounded-xl bg-green-600 px-6 font-semibold hover:bg-green-700">
              + Add New Contact
            </Button>
          </DialogTrigger>

          <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-[450px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Add New Contact
              </DialogTitle>
              <DialogDescription>
                Enter the contact information below.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleAddcontact} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>
                <Input
                  name="name"
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>
                <Input name="phone" placeholder="+992..." />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="example@gmail.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Note
                </label>
                <Input name="note" placeholder="Additional information" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Folder
                </label>

                <select
                  name="select"
                  defaultValue=""
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-green-500"
                >
                  <option value="">No Folder</option>

                  {datac.data?.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </div>

              <DialogFooter>
                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Save Contact
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-8 grid w-full grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Contacts
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {data?.length ?? 0}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            All your saved contacts
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Folders
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {datac.data?.length ?? 0}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Your organized folders
          </p>
        </div>
      </div>

      <div className="mt-8 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5">
          <h2 className="text-xl font-semibold text-slate-900">
            All Contacts
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Overview of all your saved contacts.
          </p>
        </div>

        <div className="w-full overflow-x-auto">
          <Table className="w-full">
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="h-14 px-6">Name</TableHead>
                <TableHead className="h-14 px-6">Phone</TableHead>
                <TableHead className="h-14 px-6">Email</TableHead>
                <TableHead className="h-14 px-6">Notes</TableHead>
                <TableHead className="h-14 px-6">Folders</TableHead>
                <TableHead className="h-14 px-6 text-right">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.map((e) => (
                <TableRow
                  key={e.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  <TableCell className="px-6 py-5 font-semibold text-slate-900">
                    {e.name}
                  </TableCell>

                  <TableCell className="px-6 py-5">
                    {e.phone }
                  </TableCell>

                  <TableCell className="px-6 py-5">
                    {e.email }
                  </TableCell>

                  <TableCell className="max-w-[250px] truncate px-6 py-5">
                    {e.note }
                  </TableCell>

                  <TableCell className="px-6 py-5">
                    <Foldcell e={e} />
                  </TableCell>

                  <TableCell className="px-6 py-5 text-right">
                    <Button
                      size="sm"
                      variant="destructive"
                      className="rounded-lg"
                      onClick={() => handleDelete(e.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}

         
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
