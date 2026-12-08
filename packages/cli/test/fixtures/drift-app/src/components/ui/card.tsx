export function Card(props: { look?: string; children?: React.ReactNode }) {
  return <div data-look={props.look}>{props.children}</div>
}
