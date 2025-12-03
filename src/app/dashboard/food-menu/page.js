import DorvoljinIcon from "@/app/Icons/dorvoljinIcon";
import AdminPageIcon from "@/app/Icons/logoIcon";
import logoIcon from "@/app/Icons/logoIcon";
import MashinIcon from "@/app/Icons/mashinIcon";
import { Dishes } from "./ _components/Dishes-category";
import { AddButton } from "./ _components/AddButtom";
import Nemeh from "@/app/Icons/nemehIcon";
import { NewDishes } from "./ _components/New-Dishes";
export default function FoodMenuPage() {
  return (
    <div className="bg-[#F4F4F5] flex flex-row gap-6">
      <div className="flex  bg-white w-[205px] h-[1024px] flex-col items-start gap-10 px-5 py-9">
        <div className="flex flex-row">
          <AdminPageIcon />
          <div>
            <div className="text-[#09090B] font-inter text-lg font-semibold leading-7">
              NomNom
            </div>
            <div className="text-[#71717A] font-inter text-xs font-normal leading-4">
              Swift delivery
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 self-stretch">
          <button className="rounded-full bg-[#18181B] flex h-10 items-center gap-2.5 self-stretch px-6">
            <DorvoljinIcon />
            <p className="text-white font-inter text-sm font-medium leading-5">
              Food menu
            </p>
          </button>
          <div className="flex h-10 px-6 items-center gap-2.5 self-stretch">
            <button className="">
              <MashinIcon />
            </button>
            <p className="text-[#09090B] font-inter text-sm font-medium leading-5">
              Orders
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col pt-14 gap-6">
        <div className="rounded-xl bg-white flex p-6 flex-col items-start gap-4 self-stretch w-[1128px] h-[118px] ">
          <p className="text-[#09090B] font-inter text-xl font-semibold leading-7 tracking-[-0.5px]">
            Dishes category
          </p>
          <div className="flex items-center content-center self-stretch flex-wrap gap-3">
            {" "}
            <Dishes />
            <Dishes />
            <button className="rounded-full bg-[#EF4444] flex w-9 h-9 px-2.5 py-2 justify-center items-center gap-2">
              <Nemeh />
            </button>
          </div>
        </div>
        <div className="rounded-xl bg-white flex p-5 flex-col items-start gap-4 self-stretch w-[1131px] h-[542px]">
          <div>
            <p className="text-[#09090B] font-inter text-xl font-semibold leading-7 tracking-[-0.5px]">
              Appetizers
            </p>
            <div className="rounded-[20px] border border-dashed border-red-500 flex px-4 py-2 flex-col justify-center items-center gap-6  w-[239px] h-[225px]">
              <button className="rounded-full bg-[#EF4444] flex w-9 h-9 px-2.5 py-2 justify-center items-center gap-2">
                <Nemeh />
              </button>
              <p className="text-[#18181B] text-center font-inter text-sm font-medium leading-5 w-[154px]">
                {" "}
                Add new Dish to Appetizers{" "}
              </p>
            </div>{" "}
            <NewDishes />
          </div>
        </div>
      </div>
    </div>
  );
}
