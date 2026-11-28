import svgPaths from "./svg-caagiectbi";
import imgImg94502Photoroom1 from "./90b5dcc81f8d2d731a90a28aa1dc6fe5c725b6ba.png";

function Group() {
  return (
    <div className="absolute contents left-[69px] top-[28px]">
      <div className="absolute h-[1093px] left-[69px] top-[383px] w-[1038px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1038 1093">
          <path d={svgPaths.p1f01ae00} fill="var(--fill-0, #F7FF00)" id="Rectangle 1507" />
        </svg>
      </div>
      <div className="absolute h-[1448px] left-[171px] top-[28px] w-[936px]" data-name="IMG_9450~2-Photoroom 1">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImg94502Photoroom1} />
      </div>
    </div>
  );
}

export default function HeroImage() {
  return (
    <div className="relative size-full" data-name="Hero Image">
      <div className="absolute h-[1476px] left-[69px] top-0 w-[1038px]" data-name="IMG_9450~2-Photoroom 1" />
      <Group />
    </div>
  );
}