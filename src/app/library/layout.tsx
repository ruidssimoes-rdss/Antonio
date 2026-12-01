// The overview's Grid or List choice, set before paint: a stored List shows
// List at once; with nothing stored it is Grid.
const libraryViewScript = `try{if(localStorage.getItem("antonio:library-view")==="list")document.documentElement.dataset.libraryView="list"}catch(e){}`

export default function LibraryLayout({ children }: LayoutProps<"/library">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: libraryViewScript }} />
      {children}
    </>
  )
}
