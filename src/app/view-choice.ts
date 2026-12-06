// The Grid or List choice on the Library and Foundations overviews: one
// choice for both, on <html data-library-view> and in localStorage. Each
// overview's layout runs this before paint, so a stored List shows at once;
// with nothing stored it is Grid.
export const viewChoiceScript = `try{if(localStorage.getItem("antonio:library-view")==="list")document.documentElement.dataset.libraryView="list"}catch(e){}`
