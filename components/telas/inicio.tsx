import BtnDefault from "../buttons/btnDefault";

type Props = {
  comecar: () => Promise<void | null> | void | null;
}

export default function TelaInicio({comecar}: Props) {
  return <BtnDefault textSize="8xl" onClick={comecar} text="Começar"/>;
}