function Button1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#dbfc00] content-stretch flex items-center justify-center left-1/2 px-[8px] py-[2px] top-1/2" data-name="button">
      <p className="font-['Sora:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[16px] text-black text-center">View</p>
    </div>
  );
}

export default function Button() {
  return (
    <div className="relative size-full" data-name="Button">
      <div className="absolute flex items-center justify-center left-0 size-[8px] top-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="relative size-[8px]">
            <div className="absolute inset-[-6.25%_-6.25%_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 8.5">
                <path d="M0 0.5H8V8.5" id="Vector 17" stroke="var(--stroke-0, #DBFC00)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-0 size-[8px] top-[24px]">
        <div className="flex-none rotate-180">
          <div className="relative size-[8px]">
            <div className="absolute inset-[-6.25%_-6.25%_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 8.5">
                <path d="M0 0.5H8V8.5" id="Vector 17" stroke="var(--stroke-0, #DBFC00)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center right-0 size-[8px] top-[24px]">
        <div className="-scale-y-100 flex-none">
          <div className="relative size-[8px]">
            <div className="absolute inset-[-6.25%_-6.25%_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 8.5">
                <path d="M0 0.5H8V8.5" id="Vector 20" stroke="var(--stroke-0, #DBFC00)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center right-0 size-[8px] top-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 -scale-y-100 flex-none">
          <div className="relative size-[8px]">
            <div className="absolute inset-[-6.25%_-6.25%_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 8.5">
                <path d="M0 0.5H8V8.5" id="Vector 18" stroke="var(--stroke-0, #DBFC00)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Button1 />
    </div>
  );
}