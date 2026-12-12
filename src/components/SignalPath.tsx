// The path a command takes, drawn from the steps listed beside it on the How It Works page:
// one headset, two kinds of brain signal read at the same time, one decoder, one device.

const BLUE = "#5f5fff";
const PURPLE = "#a259ff";
const CYAN = "#00fff0";

function Stage({ color, title, text }: { color: string; title: string; text: string }) {
  return (
    <div
      className="rounded-xl bg-white/5 px-4 py-3 text-center border-2 shadow-md"
      style={{ borderColor: color }}
    >
      <div className="text-lg font-bold" style={{ color }}>
        {title}
      </div>
      <div className="text-base text-white/85">{text}</div>
    </div>
  );
}

// Lines between stages. Each drawing is 200 wide to match the two-column row it joins,
// whose column centres sit at 50 and 150.
function Wire({ shape }: { shape: "straight" | "split" | "join" }) {
  const paths = {
    straight: [{ d: "M100 0 V44", color: CYAN }],
    split: [
      { d: "M100 0 C100 30 50 14 50 44", color: BLUE },
      { d: "M100 0 C100 30 150 14 150 44", color: PURPLE },
    ],
    join: [
      { d: "M50 0 C50 30 100 14 100 44", color: BLUE },
      { d: "M150 0 C150 30 100 14 100 44", color: PURPLE },
    ],
  }[shape];
  return (
    <svg viewBox="0 0 200 44" preserveAspectRatio="none" className="block w-full h-11" aria-hidden="true">
      {paths.map((path) => (
        <path
          key={path.d}
          d={path.d}
          fill="none"
          stroke={path.color}
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="signal-flow"
        />
      ))}
    </svg>
  );
}

export default function SignalPath() {
  return (
    <figure
      className="w-full max-w-sm"
      aria-label="Signal path: an EEG headset reads brain activity. Motor imagery and SSVEP are decoded side by side, the hybrid AI combines them, and the result is a command to the device."
    >
      <Stage color={BLUE} title="EEG headset" text="Reads brain activity" />
      <Wire shape="split" />
      <div className="grid grid-cols-2 gap-4">
        <Stage color={BLUE} title="Motor imagery" text="Imagine a movement" />
        <Stage color={PURPLE} title="SSVEP" text="Look at a flickering target" />
      </div>
      <Wire shape="join" />
      <Stage color={CYAN} title="Hybrid AI" text="Combines both in real time" />
      <Wire shape="straight" />
      <Stage color="#ffffff" title="Your device" text="Wheelchair, smart devices, VR" />
    </figure>
  );
}
