import json
from playwright.sync_api import sync_playwright
B = "http://localhost:3210"
D = "screenshots/motion02"
out = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for mode in ("day", "night"):
        theme = "dark" if mode == "night" else "light"
        ctx = b.new_context(viewport={"width": 1920, "height": 1080})
        ctx.add_init_script(f"try{{localStorage.setItem('theme','{theme}');localStorage.setItem('antonio:code-panel','open')}}catch(e){{}}")
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.goto(B + "/foundations/motion"); pg.wait_for_timeout(1200)
        rows = pg.evaluate("""()=>[...document.querySelectorAll('.grid-cols-\\\\[140px_160px_1fr\\\\]')].map(r=>[...r.children].map(c=>c.textContent.trim()))""")
        out[f"rows_{mode}"] = rows
        pg.screenshot(path=f"{D}/motion02-motion-table-{mode}.png", full_page=True)
        pg.goto(B + "/library/sidebar"); pg.wait_for_timeout(1200)
        out[f"html_{mode}"] = pg.evaluate("()=>document.documentElement.className+' '+document.documentElement.dataset.codePanel")
        code = pg.evaluate("()=>{const p=document.querySelector('pre');return p?p.textContent:null}")
        out[f"code_has_{mode}"] = {k: (k in (code or "")) for k in ["Collapsible", "Recents", "Library", "Projects", "<header", "SidebarTrigger", "ChevronDownIcon"]}
        pg.screenshot(path=f"{D}/motion02-sidebar-code-{mode}.png", full_page=False)
        out[f"errors_{mode}"] = errs
        ctx.close()
    b.close()
print(json.dumps(out, indent=1, ensure_ascii=False))
