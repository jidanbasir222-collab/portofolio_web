import fs from "node:fs";
import path from "node:path";
import { startChrome, CPU_GL, openTab } from "../.agents/skills/design-taste-frontend/scripts/lib/browser.mjs";

const out = path.resolve(".taste-skill/look");
fs.mkdirSync(out, { recursive: true });
const browser = startChrome({
  args: [...CPU_GL, "--no-sandbox", "--mute-audio", "--hide-scrollbars", "--disable-extensions", "--disable-background-networking"],
});

try {
  await browser.ready;
  const tab = await openTab(browser);
  await Promise.all([tab.call("Page.enable"), tab.call("Runtime.enable"), tab.call("Network.enable")]);

  for (const view of [
    { name: "desktop", width: 1440, height: 1000, mobile: false },
    { name: "mobile", width: 390, height: 844, mobile: true },
  ]) {
    await tab.call("Emulation.setDeviceMetricsOverride", {
      width: view.width,
      height: view.height,
      screenWidth: view.width,
      screenHeight: view.height,
      deviceScaleFactor: 1,
      mobile: view.mobile,
    });
    await tab.call("Page.navigate", { url: "http://localhost:3000" });
    await tab.call("Runtime.evaluate", {
      expression: "new Promise(resolve => setTimeout(resolve, 2500))",
      awaitPromise: true,
      returnByValue: true,
    });
    const measurements = await tab.evaluate(() => ({
      viewport: [window.innerWidth, window.innerHeight],
      document: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
      sections: document.querySelectorAll("main > section").length,
      title: document.querySelector("h1")?.textContent?.trim(),
    }));
    const { data } = await tab.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    fs.writeFileSync(path.join(out, `${view.name}.png`), Buffer.from(data, "base64"));
    const projectState = await tab.evaluate(async () => {
      const button = document.querySelector(".portfolio-work .work-filter:nth-child(2)");
      if (button instanceof HTMLButtonElement) button.click();
      await new Promise((resolve) => setTimeout(resolve, 120));
      const state = {
        filtered: button?.getAttribute("aria-pressed"),
        projects: document.querySelectorAll(".portfolio-work .work-entry").length,
      };
      const all = document.querySelector(".portfolio-work .work-filter:first-child");
      if (all instanceof HTMLButtonElement) all.click();
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, document.querySelector("#projects")?.getBoundingClientRect().top + window.scrollY - 80);
      return state;
    });
    await tab.call("Runtime.evaluate", {
      expression: "new Promise(resolve => setTimeout(resolve, 700))",
      awaitPromise: true,
      returnByValue: true,
    });
    const projectShot = await tab.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    fs.writeFileSync(path.join(out, `${view.name}-projects.png`), Buffer.from(projectShot.data, "base64"));
    for (const section of ["about", "skills", "experience", "certificates", "services", "github", "terminal", "contact"]) {
      await tab.evaluate((id) => {
        document.documentElement.style.scrollBehavior = "auto";
        const target = document.getElementById(id);
        if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 80);
      }, section);
      await tab.call("Runtime.evaluate", {
        expression: "new Promise(resolve => setTimeout(resolve, 500))",
        awaitPromise: true,
        returnByValue: true,
      });
      const sectionShot = await tab.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      fs.writeFileSync(path.join(out, `${view.name}-${section}.png`), Buffer.from(sectionShot.data, "base64"));
    }
    const caseHref = await tab.evaluate(() => document.querySelector(".portfolio-work .work-entry__title a")?.href);
    let caseStudy = null;
    if (caseHref) {
      await tab.call("Page.navigate", { url: caseHref });
      await tab.call("Runtime.evaluate", {
        expression: "new Promise(resolve => setTimeout(resolve, 1200))",
        awaitPromise: true,
        returnByValue: true,
      });
      caseStudy = await tab.evaluate(() => ({
        title: document.querySelector("main h1")?.textContent?.trim(),
        width: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }));
      const caseShot = await tab.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      fs.writeFileSync(path.join(out, `${view.name}-case-study.png`), Buffer.from(caseShot.data, "base64"));
    }
    process.stdout.write(`${view.name}: ${JSON.stringify({ ...measurements, projectFilter: projectState, caseStudy })}\n`);
  }
} finally {
  await browser.close();
}
