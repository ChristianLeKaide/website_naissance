
type Props = {
    classes: string,
    children: React.ReactElement,
    action: () => void
}
function ActionButton({classes, children, action }: Props) {
  return (
    <button className={`p-1 text-center ${classes}`} onClick={action}>
        {children}
    </button>
  )
}

export default ActionButton