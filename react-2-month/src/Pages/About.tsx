import {
  useAddcontactsMutation,
  useAdddebtMutation,
  useDeletedebtMutation,
  useGetcontactsQuery,
  useGetdebtsQuery,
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

import DebtRow from "./Contactcell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const About = () => {
  let { data } = useGetdebtsQuery();
  let data1: { data } = useGetcontactsQuery();
  let datac: { data } = useGetfoldersQuery();

  let [adddebt] = useAdddebtMutation();
  let [deletedebt] = useDeletedebtMutation();
  let [addcontact] = useAddcontactsMutation();

  const [debtOpen, setDebtOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  let handleAdd = async (e) => {
    e.preventDefault();

    let newDebt = {
      contact_id: e.target.con.value,
      direction: e.target.dir.value,
      amount: Number(e.target.amount.value),
      currency: e.target.cur.value,
      description: e.target.note.value,
      due_date: e.target.duedate.value,
    };

    try {
      await adddebt(newDebt).unwrap();
      e.target.reset();
      setDebtOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  let handleDelte = async (id) => {
    try {
      await deletedebt(id);
    } catch (error) {
      console.error(error);
    }
  };

  let handleAddcontact = async (e) => {
    e.preventDefault();

    let newUcontact = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      email: e.target.email.value,
      note: e.target.note.value,
      folder_id: e.target.select.value,
    };

    try {
      await addcontact(newUcontact).unwrap();
      e.target.reset();
      setContactOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Debt Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your debts, contacts and payments in one place.
          </p>
        </div>

        <Dialog open={debtOpen} onOpenChange={setDebtOpen}>
          <DialogTrigger asChild>
            <Button className="h-11 rounded-xl bg-green-600 hover:bg-green-700">
              + Add New Debt
            </Button>
          </DialogTrigger>

          <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-[550px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Create New Debt
              </DialogTitle>
              <DialogDescription>
                Enter the details of your debt transaction.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-sm font-medium">Contact</label>

                  <Dialog open={contactOpen} onOpenChange={setContactOpen}>
                    <DialogTrigger asChild>
                      <Button
                        type="button"
                        variant="link"
                        className="h-auto p-0 text-green-600"
                      >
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
                            Email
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
                          <Input
                            name="note"
                            placeholder="Additional information"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium">
                            Folder
                          </label>
                          <select
                            name="select"
                            required
                            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                          >
                            <option value="">Select folder</option>
                            {datac?.data?.map((e) => {
                              return (
                                <option key={e.id} value={e.id}>
                                  {e.name}
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <DialogFooter>
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setContactOpen(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Save Contact
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>

                <select
                  name="con"
                  required
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">Select contact</option>
                  {data1?.data?.map((e) => {
                    return (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Debt Direction
                </label>
                <select
                  name="dir"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="they_owe_me">They owe me</option>
                  <option value="i_owe_them">I owe them</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Amount
                  </label>
                  <Input
                    name="amount"
                    type="number"
                    placeholder="0.00"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Currency
                  </label>
                  <select
                    name="cur"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                  >
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <Input name="note" placeholder="What is this debt for?" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Due Date
                </label>
                <Input name="duedate" type="date" required />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDebtOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700"
                >
                  Create Debt
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Debts</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {data?.length ?? 0}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Contacts</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {data1?.data?.length ?? 0}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Folders</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {datac?.data?.length ?? 0}
          </h2>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-slate-900">All Debts</h2>
          <p className="mt-1 text-sm text-slate-500">
            Overview of all your debt transactions.
          </p>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-[950px]">
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead>DIRECTION & TYPE</TableHead>
                <TableHead>COUNTERPARTY CONTACT</TableHead>
                <TableHead>DESCRIPTION / MEMO</TableHead>
                <TableHead>AMOUNT (USD)</TableHead>
                <TableHead>DUE DATE</TableHead>
                <TableHead>STATUS</TableHead>
                <TableHead className="text-right">ACTIONS</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {data?.map((e) => {
                return (
                  <TableRow key={e.id} className="hover:bg-slate-50">
                    <TableCell>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          e.direction === "they_owe_me"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {e.direction === "they_owe_me"
                          ? "They owe me"
                          : "I owe them"}
                      </span>
                    </TableCell>

                    <DebtRow e={e} />

                    <TableCell>{e.description}</TableCell>

                    <TableCell className="font-semibold">
                      {e.amount} {e.currency}
                    </TableCell>

                    <TableCell>{e.due_date}</TableCell>

                    <TableCell>
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        {e.status}
                      </span>
                    </TableCell>

                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger>
                            {" "}
                            <Button size="sm" variant="outline">
                              Edit
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>
                                Are you absolutely sure?
                              </DialogTitle>
                              <DialogDescription>
                                <form action="">
                                  <Input type="text" name="" id="" />
                                  <Input type="text" name="" id="" />
                                </form>
                              </DialogDescription>
                            </DialogHeader>
                          </DialogContent>
                        </Dialog>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelte(e.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default About;
