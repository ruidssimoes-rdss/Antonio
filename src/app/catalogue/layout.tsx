import { viewChoiceScript } from "@/app/view-choice"

// The Grid or List choice, set before paint (view-choice.ts), shared with
// Foundations and Motion.
export default function CatalogueLayout({ children }: LayoutProps<"/catalogue">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: viewChoiceScript }} />
      {children}
    </>
  )
}
