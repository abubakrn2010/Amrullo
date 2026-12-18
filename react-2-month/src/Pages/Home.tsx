
import mon from "../Pages/img/Margin.png";
import note from "../Pages/img/Button - Notifications.png";
import { useGetdashQuery, useGetMeQuery } from "@/store/rtodo";
import cont from "../Pages/img/Container (13).png";
import cont1 from "../Pages/img/Container (14).png";
import bg from "../Pages/img/Background (1).png";
import bg1 from "../Pages/img/Background (2).png";
import bg2 from "../Pages/img/Background (3).png";

const Home = () => {
  let { data } = useGetMeQuery();
  let data1: { data } = useGetdashQuery();
  let iOwe = Number(data1.data?.totals?.i_owe_them ?? 0);
let theyOwe = Number(data1.data?.totals?.they_owe_me ?? 0);

let total = Number(data1.data?.counts?.total ?? 0);
let pending = Number(data1.data?.counts?.pending ?? 0);
let partial = Number(data1.data?.counts?.partial ?? 0);
let paid = Number(data1.data?.counts?.paid ?? 0);

let maxDebt = Math.max(iOwe, theyOwe, 1);

let pendingPercent = total ? (pending / total) * 100 : 0;
let partialPercent = total ? (partial / total) * 100 : 0;
let paidPercent = total ? (paid / total) * 100 : 0;

  console.log(data1);

  return (
    <div className="min-h-screen w-full min-w-0 bg-slate-50 px-5 py-6 md:px-8 lg:px-10">

      <div className="flex w-full flex-col justify-between gap-5 border-b border-slate-200 pb-5 lg:flex-row lg:items-center">

        <div>
          <p className="text-sm text-slate-500">
            Portfolio /{" "}
            <span className="font-semibold text-slate-900">
              Dashboard Overview of all 
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <img src={mon} alt="" className="h-5 w-5 object-contain" />
            <p className="text-sm text-slate-600">
              Base Currency:{" "}
              <span className="font-semibold text-slate-900">USD ($)</span>
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700">
            <span className="text-lg">+</span>
            Record Payment
          </button>

          <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm hover:bg-slate-50">
            <img src={note} alt="Notifications" className="h-7 w-7 object-contain" />
          </button>
        </div>
      </div>

      <div className="mt-7 flex w-full flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:flex-row xl:items-center">

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Welcome back, {data?.name}
          </h1>

          <p className="mt-2 text-sm text-slate-500 md:text-base">
            Here is your consolidated financial position for Wednesday, November 18, 2026.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
            <img src={cont} alt="" className="h-5 w-5 object-contain" />
            Create Debt
          </button>

          <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            <img src={cont1} alt="" className="h-5 w-5 object-contain" />
            Full Analytics
          </button>
        </div>
      </div>

      <div className="mt-8 w-full">

        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Financial Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A summary of your current financial position.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">

          <div className="flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <p className="whitespace-nowrap text-sm font-medium text-slate-500">
                Total Debt (I Owe)
              </p>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50">
                <img src={bg} alt="" className="h-7 w-7 object-contain" />
              </div>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              ${data1.data?.totals?.i_owe_them}
            </h2>

            <div className="mt-auto pt-4">
              <span className="inline-flex rounded-full bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                3 Active
              </span>
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <p className="whitespace-nowrap text-sm font-medium text-slate-500">
                Total Debt (They Owe)
              </p>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50">
                <img src={bg1} alt="" className="h-7 w-7 object-contain" />
              </div>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              ${data1.data?.totals?.they_owe_me}
            </h2>

            <div className="mt-auto pt-4">
              <span className="inline-flex rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                3 Active
              </span>
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <p className="whitespace-nowrap text-sm font-medium text-slate-500">
                Net Balance
              </p>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                <img src={bg2} alt="" className="h-7 w-7 object-contain" />
              </div>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              ${data1.data?.outstanding?.net_balance}
            </h2>

            <div className="mt-auto pt-4">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                +Active
              </span>
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <p className="whitespace-nowrap text-sm font-medium text-slate-500">
                Status Breakdown
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {data1.data?.counts?.total}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Total Entries
            </p>

            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                {data1.data?.counts?.pending} Pending
              </span>

              <span className="rounded-full bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700">
                {data1.data?.counts?.partial} Partial
              </span>

              <span className="rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                {data1.data?.counts?.paid} Paid
              </span>
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <p className="whitespace-nowrap text-sm font-medium text-slate-500">
                Total Contacts
              </p>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50">
                <img src={bg2} alt="" className="h-7 w-7 object-contain" />
              </div>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              {data1.data?.contacts_count}
            </h2>

            <div className="mt-auto pt-4">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                +Active
              </span>
            </div>
          </div>

        </div>
      </div>

<div className="mt-10 w-full">

  <div className="mb-6">
    <h2 className="text-2xl font-bold text-slate-900">
      Financial Analytics
    </h2>
    <p className="mt-1 text-sm text-slate-500">
      Detailed insights into your debts and financial activities.
    </p>
  </div>

  <div className="grid w-full grid-cols-1 gap-5 xl:grid-cols-2">

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h3 className="text-lg font-semibold text-slate-900">
        Debt Comparison
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Compare your outgoing and incoming debts.
      </p>

      <div className="mt-8 space-y-7">

        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              I Owe
            </span>
            <span className="font-bold text-slate-900">
              ${iOwe}
            </span>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-red-500 transition-all"
              style={{ width: `${(iOwe / maxDebt) * 100}%` }}
            />
          </div>
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              They Owe Me
            </span>
            <span className="font-bold text-slate-900">
              ${theyOwe}
            </span>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-green-500 transition-all"
              style={{ width: `${(theyOwe / maxDebt) * 100}%` }}
            />
          </div>
        </div>

      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">

        <div className="rounded-xl bg-red-50 p-4">
          <p className="text-xs text-red-600">Outgoing Debt</p>
          <h3 className="mt-2 text-xl font-bold text-red-700">
            ${iOwe}
          </h3>
        </div>

        <div className="rounded-xl bg-green-50 p-4">
          <p className="text-xs text-green-600">Incoming Debt</p>
          <h3 className="mt-2 text-xl font-bold text-green-700">
            ${theyOwe}
          </h3>
        </div>

      </div>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h3 className="text-lg font-semibold text-slate-900">
        Payment Status
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Distribution of all your debt entries.
      </p>

      <div className="mt-8">

        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-500">
              Total Entries
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              {total}
            </h2>
          </div>

          <span className="text-sm text-slate-400">
            Payment overview
          </span>
        </div>

        <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-blue-500"
            style={{ width: `${pendingPercent}%` }}
          />
          <div
            className="h-full bg-orange-400"
            style={{ width: `${partialPercent}%` }}
          />
          <div
            className="h-full bg-green-500"
            style={{ width: `${paidPercent}%` }}
          />
        </div>

        <div className="mt-8 space-y-5">

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-blue-500" />
              <span className="text-sm font-medium text-slate-600">
                Pending
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">
                {pendingPercent.toFixed(0)}%
              </span>
              <span className="w-8 text-right font-bold text-slate-900">
                {pending}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-orange-400" />
              <span className="text-sm font-medium text-slate-600">
                Partial
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">
                {partialPercent.toFixed(0)}%
              </span>
              <span className="w-8 text-right font-bold text-slate-900">
                {partial}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-slate-600">
                Paid
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">
                {paidPercent.toFixed(0)}%
              </span>
              <span className="w-8 text-right font-bold text-slate-900">
                {paid}
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>

  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">
        Total Money Owed to You
      </p>
      <h2 className="mt-3 text-2xl font-bold text-green-600">
        ${theyOwe}
      </h2>
      <p className="mt-2 text-xs text-slate-400">
        Based on your incoming debts
      </p>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">
        Your Net Balance
      </p>
      <h2 className="mt-3 text-2xl font-bold text-blue-600">
        ${data1.data?.outstanding?.net_balance ?? 0}
      </h2>
      <p className="mt-2 text-xs text-slate-400">
        Difference between incoming and outgoing debts
      </p>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">
        Total Contacts
      </p>
      <h2 className="mt-3 text-2xl font-bold text-slate-900">
        {data1.data?.contacts_count ?? 0}
      </h2>
      <p className="mt-2 text-xs text-slate-400">
        People in your contact list
      </p>
    </div>

  </div>

</div>

    </div>
  );
};

export default Home;
