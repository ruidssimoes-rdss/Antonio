// Runs before the first paint: the code panel starts closed unless it was
// left open, with no flash. The workbench keeps the attribute in step.
// Shared by the Library, Foundations and Motion layouts.
export const codePanelScript = `try{document.documentElement.dataset.codePanel=localStorage.getItem("antonio:code-panel")==="open"?"open":"closed"}catch(e){document.documentElement.dataset.codePanel="closed"}`
