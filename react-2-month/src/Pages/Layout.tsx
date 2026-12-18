
import { Link, Outlet, useLocation } from "react-router-dom";
import logo from "../Pages/img/Link.png";
import con from "../Pages/img/Container (7).png";
import con2 from "../Pages/img/Container (9).png";
import con3 from "../Pages/img/Container (10).png";
import con4 from "../Pages/img/Container (11).png";
import con5 from "../Pages/img/Container (12).png";
import logout from "../Pages/img/Link (1).png";
import back from "../Pages/img/Background.png";
import { useGetMeQuery } from "@/store/rtodo";

const Layout = () => {
  let { data } = useGetMeQuery();
  let location = useLocation();
  

  return (
    <div className="flex min-h-screen w-full bg-slate-50">

      <div className="fixed left-0 top-0 z-50 flex h-screen w-[256px] flex-col border-r border-slate-200 bg-white">

        <div className="flex h-[85px] shrink-0 items-center border-b border-slate-100 px-6">
          <img className="w-[150px] object-contain" src={logo} alt="" />
        </div>

        <div className="flex flex-1 flex-col p-4">

          <p className="mb-4 px-3 pt-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </p>

          <div className="flex flex-col gap-2">

            <div>
              <Link
                className={`flex items-center gap-3 rounded-xl p-3 text-[16px] font-medium transition ${
                  location.pathname === "/"
                    ? "bg-green-50 text-green-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-green-700"
                }`}
                to={"/"}
              >
                <img className="w-5" src={con3} alt="" />
                Overview
              </Link>
            </div>

            <div>
              <Link
                className={`flex items-center gap-3 rounded-xl p-3 text-[16px] font-medium transition ${
                  location.pathname === "/about"
                    ? "bg-green-50 text-green-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-green-700"
                }`}
                to={"/about"}
              >
                <img className="w-5" src={con} alt="" />
                Debts
              </Link>
            </div>

            <div>
              <Link
                className={`flex items-center gap-3 rounded-xl p-3 text-[16px] font-medium transition ${
                  location.pathname === "/contacts"
                    ? "bg-green-50 text-green-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-green-700"
                }`}
                to={"/contacts"}
              >
                <img className="w-5" src={con4} alt="" />
                Contacts
              </Link>
            </div>

            <div>
              <Link
                className={`flex items-center gap-3 rounded-xl p-3 text-[16px] font-medium transition ${
                  location.pathname === "/folders"
                    ? "bg-green-50 text-green-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-green-700"
                }`}
                to={"/folders"}
              >
                <img className="w-5" src={con5} alt="" />
                Folders
              </Link>
            </div>

            <div>
              <Link
                className="flex items-center gap-3 rounded-xl p-3 text-[15px] font-medium text-slate-600 transition hover:bg-slate-50 hover:text-green-700"
                to={"/about"}
              >
                <img className="w-5" src={con2} alt="" />
                User Profile / Settings
              </Link>
            </div>

          </div>

          <div className="mt-auto border-t border-slate-100 pt-5">

            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">

              <div className="flex min-w-0 items-center gap-3">
                <img
                  className="h-10 w-10 rounded-full object-cover"
                  src={back}
                  alt=""
                />

                <div className="min-w-0">
                  <h1 className="truncate text-sm font-semibold text-slate-900">
                    {data?.name}
                  </h1>

                  <p className="mt-1 text-xs text-slate-500">
                    Free Plan
                  </p>
                </div>
              </div>

              <button className="rounded-lg p-2 transition hover:bg-white">
                <img className="h-5 w-5 object-contain" src={logout} alt="" />
              </button>

            </div>
          </div>

        </div>
      </div>

      <div className="ml-[256px] min-h-screen w-[calc(100%-256px)] min-w-0 flex-1 bg-slate-50">
        <Outlet />
      </div>

    </div>
  );
};

export default Layout;
