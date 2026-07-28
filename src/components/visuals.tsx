import { AllImages } from "@/asset/Images/AllImages";
import {
  BarChartIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  SearchIcon,
  SlidersIcon,
  UsersIcon,
} from "@/components/icons";
import Image from "next/image";

export function HeroMap() {
  const pins = [
    {
      name: "Burger House",
      top: "28%",
      left: "48%",
      time: "6",
      color: "bg-[#2ECC71]",
    },
    {
      name: "Sky Lounge",
      top: "50%",
      left: "64%",
      time: "15",
      color: "bg-[#F59E42]",
    },
    {
      name: "Club Nova",
      top: "64%",
      left: "76%",
      time: "01",
      color: "bg-[#EF4444]",
    },
    {
      name: "Sky Lounge",
      top: "62%",
      left: "38%",
      time: "15",
      color: "bg-[#F59E42]",
    },
  ];

  return (
    <div className="map-grid relative min-h-[360px] overflow-hidden rounded-bl-[28px] bg-[#E9EDF2]">
      <div className="absolute right-10 top-8 flex h-12 w-[310px] items-center justify-between rounded-full bg-white px-5 text-[14px] text-review shadow-sm">
        <span className="flex items-center gap-2">
          <SearchIcon size={16} />
          Search
        </span>
        <SlidersIcon size={18} />
      </div>
      <div className="absolute right-16 top-24 flex gap-2 text-[12px] font-bold">
        {["All", "Restaurant", "Cafe", "Events"].map((item, index) => (
          <span
            className={`rounded-[6px] px-3 py-2 ${
              index === 0 ? "bg-primary text-white" : "bg-white text-title"
            }`}
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
      {pins.map((pin) => (
        <div
          className="absolute flex items-center gap-2"
          key={`${pin.name}-${pin.top}`}
          style={{ left: pin.left, top: pin.top }}
        >
          <div
            className={`${pin.color} grid h-10 w-10 place-items-center rounded-[6px] text-[11px] font-black text-white`}
          >
            {pin.time}
            <span className="block text-[7px] font-bold">min</span>
          </div>
          <div className="rounded-[7px] bg-white px-3 py-2 text-[12px] font-bold text-title shadow-sm">
            {pin.name}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PhoneMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`device-shadow mx-auto rounded-[34px] border-[10px] border-[#111827] bg-white p-3 ${
        compact ? "h-[360px] w-[180px]" : "h-[520px] w-[260px]"
      }`}
    >
      <div className="mb-3 flex items-center justify-between text-[10px] font-bold text-title">
        <span>9:41</span>
        <span className="h-2 w-12 rounded-full bg-[#111827]" />
        <span>100%</span>
      </div>
      <div className="h-full rounded-[22px] bg-[#EEF4FB] p-4">
        <div className="mb-4 flex items-center gap-2">
          <SearchIcon className="text-review" size={16} />
          <div className="h-7 flex-1 rounded-full bg-white" />
        </div>
        <div className="relative h-36 rounded-[18px] bg-[#D9E9FA]">
          <div className="absolute left-6 top-7 rounded-[7px] bg-[#2ECC71] px-2 py-1 text-[10px] font-bold text-white">
            6 min
          </div>
          <div className="absolute bottom-8 right-5 rounded-[7px] bg-[#F59E42] px-2 py-1 text-[10px] font-bold text-white">
            15 min
          </div>
        </div>
        <div className="mt-4 rounded-[16px] bg-white p-3">
          <div className="mb-2 h-20 rounded-[12px] bg-[linear-gradient(135deg,#4A2E1E,#F59E42)]" />
          <h4 className="text-[14px] font-black text-title">Burger House</h4>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-[8px] bg-[#F8FAFC] p-2">
              <p className="text-[18px] font-black text-primary">10</p>
              <p className="text-[10px] text-review">min</p>
            </div>
            <div className="rounded-[8px] bg-[#F8FAFC] p-2">
              <p className="text-[18px] font-black text-title">18</p>
              <p className="text-[10px] text-review">people</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PassPhoneMockup() {
  return (
    <div className="device-shadow rounded-[32px] border-[10px] border-[#111827] bg-white p-3">
      <div className="mb-3 flex items-center justify-between text-[10px] font-bold text-title">
        <span>9:41</span>
        <span className="h-2 w-12 rounded-full bg-[#111827]" />
        <span>100%</span>
      </div>
      <div className="h-[360px] w-[190px] rounded-[20px] bg-[#EFF4FA] p-4">
        <h4 className="text-[18px] font-black text-title">My Passes</h4>
        <div className="mt-4 rounded-[16px] bg-primary p-4 text-white">
          <p className="text-[14px] font-bold">Burger House</p>
          <p className="mt-2 text-[11px]">Show this code at the door</p>
          <p className="my-5 text-center text-[40px] font-black">8817</p>
          <div className="flex items-center justify-center gap-2 text-[11px]">
            <ClockIcon size={13} />
            00:25
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardMockup({ wide = false }: { wide?: boolean }) {
  return (
    <div
      className={`device-shadow rounded-[26px] border-[12px] border-[#111827] bg-white p-4 ${
        wide ? "w-full max-w-[900px]" : "w-full"
      }`}
    >
      <div className="rounded-[14px] bg-[#EFF2F6] p-4">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-[18px] font-black text-title">Queue Analytics</h4>
          <span className="rounded-full bg-primary px-3 py-1 text-[12px] font-bold text-white">
            Today, 08 May
          </span>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {[
            ["Total visitors", "468"],
            ["Peak queue", "38"],
            ["Passes sold", "38"],
            ["Avg wait", "16"],
          ].map(([label, value]) => (
            <div className="rounded-[8px] bg-white p-3" key={label}>
              <p className="text-[10px] text-review">{label}</p>
              <p className="text-[20px] font-black text-title">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-[10px] bg-white p-4">
          <div className="mb-4 h-3 w-40 rounded-full bg-[#E2E8F0]" />
          <svg className="h-36 w-full" viewBox="0 0 640 160" role="img">
            <path
              d="M0 110 C80 90 120 115 190 96 C260 76 302 104 360 74 C430 38 500 80 640 38"
              fill="none"
              stroke="#75B3FF"
              strokeWidth="5"
            />
            <path
              d="M0 132 H640"
              stroke="#E2E8F0"
              strokeDasharray="4 10"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function BusinessKitMockup() {
  return (
    // <div className="rounded-[14px] border border-line bg-white p-5">
    //   <h3 className="mb-5 text-center text-[24px] font-black text-title">
    //     Q Skip Business Kit
    //   </h3>
    //   <div className="relative mx-auto h-64 max-w-[360px]">
    //     <div className="absolute left-10 top-0 h-40 w-64 rotate-3 rounded-[18px] border-[8px] border-[#111827] bg-[#EFF2F6] p-3">
    //       <div className="grid grid-cols-3 gap-2">
    //         <div className="h-10 rounded-[6px] bg-white" />
    //         <div className="h-10 rounded-[6px] bg-white" />
    //         <div className="h-10 rounded-[6px] bg-white" />
    //       </div>
    //       <div className="mt-3 h-16 rounded-[8px] bg-white" />
    //     </div>
    //     <div className="absolute bottom-8 left-0 h-20 w-28 rounded-[18px] bg-[#1F2937]" />
    //     <div className="absolute bottom-4 left-28 h-8 w-32 rounded-full border-[10px] border-[#111827]" />
    //     <div className="absolute bottom-7 right-1 h-20 w-16 rounded-[10px] bg-[#111827]" />
    //   </div>
    //   <ul className="mt-4 space-y-3 text-[16px] text-title">
    //     {["Android tablet", "Tablet stand", "Charger", "Queue sensor"].map((item) => (
    //       <li className="flex items-center gap-3" key={item}>
    //         <CheckIcon className="text-link" size={18} />
    //         {item}
    //       </li>
    //     ))}
    //   </ul>
    //   <p className="mt-6 text-[14px] leading-5 text-review">
    //     Equipment remains the property of Q Skip unless actively malicious acted
    //     otherwise.
    //   </p>
    // </div>
    <div className="w-full  ">
      <Image
        className="w-full rounded-3xl"
        width={1000}
        height={1000}
        src={AllImages.businessKit}
        alt=""
      />
    </div>
  );
}

export function StatStrip() {
  const stats = [
    { label: "Queue", value: "18", icon: UsersIcon },
    { label: "Wait time", value: "18", icon: ClockIcon },
    { label: "Passes sold", value: "24", icon: BarChartIcon },
    { label: "Commission", value: "65%", icon: MapPinIcon },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map(({ icon: IconItem, label, value }) => (
        <div className="rounded-[8px] bg-white p-4" key={label}>
          <div className="flex items-center justify-between">
            <p className="text-[12px] text-review">{label}</p>
            <IconItem className="text-primary" size={16} />
          </div>
          <p className="mt-2 text-[22px] font-black text-title">{value}</p>
        </div>
      ))}
    </div>
  );
}
