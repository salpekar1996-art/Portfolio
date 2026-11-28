import imgRectangle1506 from "figma:asset/354d9a04e6d4c2a5b293e0b603d9e2ab6dcb18fa.png";

function Frame1() {
  return (
    <div className="content-stretch flex h-[92px] items-center p-[3.337px] relative shrink-0">
      <div aria-hidden="true" className="absolute border-[0.5px] border-solid border-white inset-[-0.5px] pointer-events-none" />
      <div className="h-full relative shrink-0 w-[62px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute bg-[#d9d9d9] inset-0" />
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgRectangle1506} />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 text-white w-[228.578px]">
      <p className="font-['Space_Grotesk:Regular',sans-serif] leading-[normal] relative shrink-0 text-[20.021px] tracking-[-1.2013px]">Hey, I’m</p>
      <p className="font-['Space_Grotesk:SemiBold',sans-serif] leading-[normal] min-w-full relative shrink-0 text-[33.369px] tracking-[-3.0032px] w-[min-content] whitespace-pre-wrap">Atharva Salpekar</p>
      <p className="font-['Space_Grotesk:SemiBold',sans-serif] leading-[0] relative shrink-0 text-[0px] text-center">
        <span className="font-['Space_Grotesk:Regular',sans-serif] leading-[normal] text-[20.021px] tracking-[-1.2013px]">and I</span>
        <span className="leading-[normal] text-[20.021px]">{` `}</span>
        <span className="leading-[normal] text-[#dbfc00] text-[33.369px] tracking-[-3.3369px]">Design.</span>
      </p>
    </div>
  );
}

export default function Frame2() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative size-full">
      <Frame1 />
      <Frame />
    </div>
  );
}