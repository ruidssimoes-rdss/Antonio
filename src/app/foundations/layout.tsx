import { viewChoiceScript } from "@/app/view-choice"

// The overview's Grid or List choice, set before paint (view-choice.ts).
export default function FoundationsLayout({ children }: LayoutProps<"/foundations">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: viewChoiceScript }} />
      {children}
    </>
  )
}
