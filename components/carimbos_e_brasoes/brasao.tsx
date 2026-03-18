type Props = {
  className?: string;
};

export default function Brasao({ className }: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/image/brasao.png" className={"select-none pointer-events-none " + className} alt="" />;
}
