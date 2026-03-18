type Props = {
  className?: string;
};

export default function Carimbo({ className }: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/image/carimbo.png" className={"select-none pointer-events-none " + className} alt="" />;
}
