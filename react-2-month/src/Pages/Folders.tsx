
import {
  useAddfolderMutation,
  useDeletefolderMutation,
  useGetfoldersQuery,
} from "@/store/rtodo";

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

const Folders = () => {
  let { data } = useGetfoldersQuery();
  let [addmutation] = useAddfolderMutation();
  const [deletefolder] = useDeletefolderMutation();

  let handleAdd = async (e) => {
    e.preventDefault();

    let newfolder = {
      name: e.target.name.value,
      color: e.target.color.value,
    };

    try {
      await addmutation(newfolder).unwrap();
    } catch (error) {
      console.error(error);
    }

    e.target.reset();
  };

  let handleDelete = async (id) => {
    try {
      await deletefolder(id).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen w-full min-w-0 bg-slate-50 px-5 py-8 md:px-10 lg:px-12">

      <div className="flex w-full flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Folders
          </h1>
          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Organize your contacts and manage your folders.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="h-12 shrink-0 rounded-xl bg-green-600 px-6 font-semibold hover:bg-green-700">
              + Add New Folder
            </Button>
          </DialogTrigger>

          <DialogContent className="rounded-2xl sm:max-w-[450px]">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Create New Folder
              </DialogTitle>
              <DialogDescription>
                Create a folder to organize your contacts.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleAdd} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Folder Name
                </label>
                <Input
                  type="text"
                  name="name"
                  placeholder="Enter folder name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Folder Color
                </label>
                <Input
                  type="color"
                  name="color"
                  defaultValue="#16a34a"
                  className="h-12 cursor-pointer p-1"
                />
              </div>

              <DialogFooter>
                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Create Folder
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Total Folders
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {data?.length ?? 0}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            All your created folders
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Available Colors
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            {new Set(data?.map((e) => e.color)).size || 0}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Different folder colors
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Folder Status
          </p>
          <h2 className="mt-3 text-3xl font-bold text-green-600">
            Active
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Your folders are ready to use
          </p>
        </div>

      </div>

      <div className="mt-8 w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-900">
            All Folders
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            View and manage all your created folders.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {data?.map((e) => {
            return (
              <div
                key={e.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div
                  className="h-2 w-full"
                  style={{ backgroundColor: e.color }}
                />

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${e.color}20`,
                        color: e.color,
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="25"
                        height="25"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      </svg>
                    </div>

                    <span
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: `${e.color}20`,
                        color: e.color,
                      }}
                    >
                      Folder
                    </span>
                  </div>

                  <h3 className="mt-5 truncate text-lg font-semibold text-slate-900">
                    {e.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <div
                      className="h-5 w-5 rounded-full border border-slate-200"
                      style={{ backgroundColor: e.color }}
                    />
                    <p className="text-sm text-slate-500">
                      {e.color}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Button
                      variant="destructive"
                      className="w-full rounded-lg"
                      onClick={() => handleDelete(e.id)}
                    >
                      Delete Folder
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}

        

        </div>
      </div>

    </div>
  );
};

export default Folders;
