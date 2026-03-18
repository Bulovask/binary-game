type TailwindTextSize = 'base'  | 'xl' | '2xl' | '4xl' | '8xl';

type Props = {
  onClick?: () => Promise<void | null> | void | null;
  textSize?: TailwindTextSize;
  text: string; 
};

const sizeClasses: Record<TailwindTextSize, string> = {
  base: 'text-base',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '4xl': 'text-4xl',
  '8xl': 'text-8xl',
};

export default function BtnDefault({ onClick, textSize = 'base', text }: Props) {
  const sizeClass = sizeClasses[textSize];

  return (
    <button
      onClick={onClick}
      className={`font-rubikpixels m-2 active:opacity-20 transition-opacity hover:opacity-70 select-none ${sizeClass}`}
      type="button"
    >
      {text}
    </button>
  );
}