import svgPaths from "./svg-ybcwm0ic8t";

function FolderCard() {
  return (
    <div className="h-[15.988px] opacity-50 relative shrink-0 w-[190.938px]" data-name="FolderCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#a3a3a3] text-[12px] top-0 tracking-[1.2px] uppercase whitespace-nowrap">SYS.ARCHIVE.illustrations</p>
      </div>
    </div>
  );
}

function FolderCard1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[16px]" data-name="FolderCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[28px] left-0 text-[#a3a3a3] text-[20px] top-[-0.2px] whitespace-nowrap">→</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <FolderCard />
      <FolderCard1 />
    </div>
  );
}

function ContainerAutoMarginAlignment() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-end left-[24px] top-[180px] w-[396px]" data-name="Container (auto margin alignment)">
      <Container />
    </div>
  );
}

function FolderCard2() {
  return (
    <div className="relative shrink-0 w-full" data-name="FolderCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] leading-[40px] not-italic relative shrink-0 text-[#f5f5f5] text-[36px] tracking-[-1.8px] uppercase whitespace-nowrap">Illustrations</p>
      </div>
    </div>
  );
}

function FolderCard3() {
  return (
    <div className="h-[32px] relative shrink-0 w-[376.8px]" data-name="FolderCard">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] relative size-full">
        <p className="[word-break:break-word] font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#a3a3a3] text-[16px] uppercase whitespace-nowrap">1 FILES DETECTED</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[72px] items-start left-[24px] top-[29px] w-[376.8px]" data-name="Container">
      <FolderCard2 />
      <FolderCard3 />
    </div>
  );
}

function Cover() {
  return (
    <div className="absolute h-[238px] left-0 top-[76px] w-[441px]" data-name="Cover">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <ContainerAutoMarginAlignment />
        <Container1 />
      </div>
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.2)] border-solid border-t inset-[-1px_0_0_0] pointer-events-none" />
    </div>
  );
}

function InsideFile() {
  return (
    <div className="absolute h-[18px] left-[14px] top-[57px] w-[412px]" data-name="Inside file">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.2)] border-l border-r border-solid border-t inset-[-1px_-1px_0_-1px] pointer-events-none" />
    </div>
  );
}

function Text() {
  return <div className="bg-[#a3a3a3] relative shrink-0 size-[8px]" data-name="Text" />;
}

function Text1() {
  return (
    <div className="h-[15.988px] relative shrink-0 w-[50.775px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] leading-[16px] left-0 not-italic text-[#a3a3a3] text-[12px] top-0 tracking-[1.2px] uppercase whitespace-nowrap">DIR_ILL</p>
      </div>
    </div>
  );
}

function TitleText() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-[34.57px] top-[16px]" data-name="Title text">
      <Text />
      <Text1 />
    </div>
  );
}

export default function Folder() {
  return (
    <div className="relative size-full" data-name="Folder">
      <div className="absolute h-[314.92px] left-0 top-0 w-[441.572px]">
        <div className="absolute inset-[-0.19%_-0.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 442.772 316.12">
            <path d={svgPaths.p3bd3b00} id="Vector 45" stroke="var(--stroke-0, white)" strokeOpacity="0.2" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
      <Cover />
      <InsideFile />
      <TitleText />
    </div>
  );
}