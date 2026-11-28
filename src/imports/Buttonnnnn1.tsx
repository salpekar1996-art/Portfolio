import svgPaths from "./svg-1wxnquox5a";
import { imgGroup } from "./svg-wuyfb";

function Group() {
  return (
    <div className="absolute inset-[3.13%_1.54%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1px_-1px] mask-size-[65px_32px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <div className="absolute inset-[-1.67%_-0.79%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 31">
          <g id="Group">
            <path d="M8.5 0.5H0.5V8.5" id="Vector" stroke="var(--stroke-0, #F7FF00)" />
            <path d="M8.5 30.5H0.5V22.5" id="Vector_2" stroke="var(--stroke-0, #F7FF00)" />
            <path d="M55.5 30.5H63.5V22.5" id="Vector_3" stroke="var(--stroke-0, #F7FF00)" />
            <path d="M63.5 8.5V0.5H55.5" id="Vector_4" stroke="var(--stroke-0, #F7FF00)" />
            <path d="M60.5 3.5H3.5V27.5H60.5V3.5Z" fill="var(--fill-0, #F7FF00)" id="Vector_5" />
            <path d={svgPaths.p52dd800} fill="var(--fill-0, black)" id="Vector_6" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group />
    </div>
  );
}

export default function Buttonnnnn() {
  return (
    <div className="relative size-full" data-name="Buttonnnnn 1">
      <ClipPathGroup />
    </div>
  );
}