const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const outDir = path.join(process.cwd(), "docs", "evidence", "phase-6-lighthouse");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (const url of ["http://localhost:3000", "http://localhost:3000/restaurant"]) {
  for (const formFactor of ["mobile", "desktop"]) {
    const slug = url.replace("http://localhost:3000", "").replace("/", "") || "home";
    const out = path.join(outDir, `${slug}-${formFactor}.json`);
    try {
      execSync(`npx lighthouse ${url} --form-factor=${formFactor} --output=json --output-path=${out} --chrome-flags="--headless"`, { stdio: "inherit" });
      console.log(`Done: ${slug} ${formFactor}`);
    } catch (e) {
      console.error(`Failed: ${slug} ${formFactor}`, e.message);
    }
  }
}
EOF
echo "done"