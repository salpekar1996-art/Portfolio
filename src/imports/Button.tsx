import svgPaths from "./svg-3dvpnrqi2u";

function Button1() {
  return (
    <div className="absolute bg-[#dbfc00] content-stretch flex h-[35px] items-center justify-center left-[7px] px-[20px] py-[10px] top-[7px]" data-name="button">
      <p className="font-['Sora:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[20px] text-black text-center tracking-[-0.24px]">View</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute h-[50px] left-0 top-0 w-[104.997px]">
      <div className="absolute inset-[-1%_-0.48%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 105.997 51">
          <g id="Group 36279">
            <path d="M89.0261 0.5H105.497V17.8913" id="Vector 16" stroke="var(--stroke-0, #DBFC00)" />
            <path d={svgPaths.p265d55c0} id="Vector 18" stroke="var(--stroke-0, #DBFC00)" />
            <path d="M16.9714 0.5H0.5V17.8913" id="Vector 17" stroke="var(--stroke-0, #DBFC00)" />
            <path d="M16.9714 50.5H0.5V33.1087" id="Vector 19" stroke="var(--stroke-0, #DBFC00)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function Button() {
  return (
    <div className="relative size-full" data-name="button">
      <Button1 />
      <Group />
    </div>
  );
}