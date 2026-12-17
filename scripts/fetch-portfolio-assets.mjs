import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const targets = [
  {
    url: "https://avatars.githubusercontent.com/u/291543110?v=4",
    file: "public/images/profile/github-avatar.jpg"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/Screenshot_2026-11-04_at_2.37.40_PM_2e00033b.png",
    file: "public/images/projects/solace-plus/solace-screen-1.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/Screenshot_2026-11-04_at_2.38.10_PM_d77414dc.png",
    file: "public/images/projects/solace-plus/solace-screen-2.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/Screenshot_2026-11-04_at_2.38.39_PM_b9f43a6f.png",
    file: "public/images/projects/solace-plus/solace-screen-3.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/app_overview_mockup.png",
    file: "public/images/projects/solace-plus/solace-overview.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_1_regulation.png",
    file: "public/images/projects/solace-plus/solace-regulation.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_2_onboarding.png",
    file: "public/images/projects/solace-plus/solace-onboarding.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_3_home_sanctuary.png",
    file: "public/images/projects/solace-plus/solace-home.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_4_companion.png",
    file: "public/images/projects/solace-plus/solace-companion.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/Project_Report/Assets/Screenshots/figure_6_x_mood_checkin.png",
    file: "public/images/projects/solace-plus/solace-mood-checkin.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/web/public/ic_solace_logo.png",
    file: "public/images/projects/solace-plus/solace-logo.png"
  },
  {
    url: "https://raw.githubusercontent.com/prapti2309/solace-plus/main/web/public/img_sanctuary_dawn.jpg",
    file: "public/images/projects/solace-plus/solace-sanctuary-dawn.jpg"
  }
];

for (const item of targets) {
  const destination = path.join(root, item.file);
  await mkdir(path.dirname(destination), { recursive: true });

  try {
    const response = await fetch(item.url, {
      headers: { "User-Agent": "Prapti-Gandhi-Portfolio-Asset-Setup" }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length) throw new Error("Empty response");
    await writeFile(destination, bytes);
    console.log(`Downloaded ${item.file} (${bytes.length} bytes)`);
  } catch (error) {
    console.warn(`Could not download ${item.file}: ${error.message}`);
  }
}
