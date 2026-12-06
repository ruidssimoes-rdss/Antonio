import { viewChoiceScript } from "@/app/view-choice"

// The overview's Grid or List choice, set before paint (view-choice.ts).
export default function MotionLayout({ children }: LayoutProps<"/motion">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: viewChoiceScript }} />
      {children}
    </>
  )
}
