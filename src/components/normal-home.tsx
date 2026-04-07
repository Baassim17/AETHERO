import { readFile } from "node:fs/promises";
import { join } from "node:path";

async function readPublicFile(relativePath: string) {
  return readFile(join(process.cwd(), "public", "normalcomputing", relativePath), "utf8");
}

export async function NormalHome() {
  const [bodyHtml, sharedCss, headInlineCss] = await Promise.all([
    readPublicFile("home-body.html"),
    readPublicFile("normal-shared.css"),
    readPublicFile("head-inline.css"),
  ]);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            '!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);',
        }}
        suppressHydrationWarning
      />
      <script
        dangerouslySetInnerHTML={{ __html: 'history.scrollRestoration = "manual";' }}
        suppressHydrationWarning
      />
      <style
        id="normal-shared-css"
        dangerouslySetInnerHTML={{ __html: sharedCss }}
        suppressHydrationWarning
      />
      <style
        id="normal-head-inline-css"
        dangerouslySetInnerHTML={{ __html: headInlineCss }}
        suppressHydrationWarning
      />
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
