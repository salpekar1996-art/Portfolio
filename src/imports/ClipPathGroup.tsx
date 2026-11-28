import svgPaths from "./svg-95z7u23n2k";
import { imgVector, imgVector1 } from "./svg-54qe8";

function Group2() {
  return (
    <div className="absolute contents inset-[0.22%_0.31%_0.3%_0.21%]" data-name="Group">
      <div className="absolute inset-[0.22%_0.31%_0.3%_0.21%] mask-position-[-0.084px_-0.087px,_-16.625px_-16.621px,_-16.625px_-16.621px]" data-name="Vector" style={{ maskImage: `url('${imgVector}'), url('${imgVector1}'), url('${imgVector1}')` }}>
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.7923 39.7929">
          <path d={svgPaths.p2fb23b00} fill="var(--fill-0, #FFFFFF)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function ClipPathGroup2() {
  return (
    <div className="absolute contents inset-[-41.33%_-32.6%_-32.62%_-41.35%]" data-name="Clip path group">
      <Group2 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[-41.33%_-32.6%_-32.62%_-41.35%]" data-name="Group">
      <ClipPathGroup2 />
    </div>
  );
}

function ClipPathGroup1() {
  return (
    <div className="absolute contents inset-[-41.33%_-32.6%_-32.62%_-41.35%]" data-name="Clip path group">
      <Group1 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[-41.33%_-32.6%_-32.62%_-41.35%]" data-name="Group">
      <ClipPathGroup1 />
    </div>
  );
}

export default function ClipPathGroup() {
  return (
    <div className="relative size-full" data-name="Clip path group">
      <Group />
    </div>
  );
}