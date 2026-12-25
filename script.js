const translations = {
  hu: {
    navFeatures:"Funkciók",navWorkflow:"Működés",navRequirements:"Követelmények",navDownload:"Letöltés",
    eyebrow:"ANDROID FPS GAME ENGINE",heroLine1:"Alkosd meg.",heroLine2:"Építsd fel.",heroLine3:"Játszd végig.",
    heroText:"Készíts saját 3D FPS pályákat Androidon egy mobilra tervezett 2D szerkesztővel és natív 3D megjelenítéssel.",
    downloadNow:"AIDEngine.apk letöltése",explore:"Funkciók megismerése",statEditor:"szerkesztőnézet",statRuntime:"valódi 3D futtatás",statGameplay:"FPS játékmenet",statPlatform:"mobilplatform",
    featuresEyebrow:"ESZKÖZÖK ALKOTÓKNAK",featuresTitle:"A pályaszerkesztéstől<br><span class=\"gradient\">az FPS játékmenetig.</span>",featuresLead:"A szükséges alapvető eszközök egyetlen Androidos fejlesztői környezetben.",
    f1Title:"2D pályaszerkesztő",f1Text:"Felülnézeti és oldalnézeti munkamód, objektumelhelyezés, transzformációk, rétegek, csoportok és tilemap munkafolyamat.",
    f2Title:"3D megjelenítés",f2Text:"OpenGL ES 3.0-alapú renderelés, textúrázott geometria, OBJ modellek, anyagparaméterek, fények és utófeldolgozás.",
    f3Title:"FPS játékrendszerek",f3Text:"Első személyű irányítás, fegyverek, újratöltés, életerő, páncél, ellenfelek, pickupok, ajtók és triggerek.",
    f4Title:"Pályák és játékcsomagok",f4Text:"JSON-alapú pályaadatok, beépített Demo Game, több tesztpálya, valamint importálható és exportálható GAME.SX csomagok.",
    workflowEyebrow:"EGYSZERŰ ALKOTÁSI FOLYAMAT",workflowTitle:"Tervezd meg 2D-ben.<br><span class=\"gradient\">Éld át 3D-ben.</span>",workflowText:"A szerkesztőben felépíted a pályát, majd a motor ugyanazt a pályaadat-útvonalat használja az előnézethez és a futtatáshoz.",
    step1Title:"Építsd fel a pályát",step1Text:"Helyezz el falakat, padlókat, ajtókat, fényeket, modelleket és interaktív elemeket.",step2Title:"Állítsd be a részleteket",step2Text:"Szerkeszd a transzformációkat, anyagokat, textúrákat, ütközéseket és játékelemeket.",step3Title:"Teszteld a játékot",step3Text:"Nézd meg a 3D előnézetet, majd próbáld ki az FPS játékmenetet Androidon.",
    requirementsEyebrow:"TECHNOLÓGIA",requirementsTitle:"Androidra tervezve.",requirementsText:"A natív motor ARM64 célplatformra készült, az Android alkalmazásfelület Kotlin-alapú.",requirementsNote:"A tényleges kompatibilitás készülékenként eltérhet. A nagyobb pályák, külső modellek és hosszú futási idő külön tesztelést igényelhetnek.",
    downloadEyebrow:"KEZDŐDHET AZ ALKOTÁS",downloadTitle:"Töltsd le az<br><span class=\"gradient\">AID Games Engine-t.</span>",downloadText:"Az Android telepítő közvetlenül erről az oldalról érhető el.",filePathLabel:"Letöltési fájl:",backTop:"Vissza az oldal tetejére ↑"
  },
  en: {
    navFeatures:"Features",navWorkflow:"Workflow",navRequirements:"Requirements",navDownload:"Download",
    eyebrow:"ANDROID FPS GAME ENGINE",heroLine1:"Create it.",heroLine2:"Build it.",heroLine3:"Play it.",
    heroText:"Create your own 3D FPS levels on Android with a mobile-focused 2D editor and native 3D rendering.",
    downloadNow:"Download AIDEngine.apk",explore:"Explore features",statEditor:"authoring workspace",statRuntime:"real 3D runtime",statGameplay:"FPS gameplay",statPlatform:"mobile platform",
    featuresEyebrow:"TOOLS FOR CREATORS",featuresTitle:"From level editing<br><span class=\"gradient\">to FPS gameplay.</span>",featuresLead:"Core tools for building and testing your own FPS experiences on Android.",
    f1Title:"2D level editor",f1Text:"Top and side working views, object placement, transforms, layers, groups and a chunk-based tilemap workflow.",
    f2Title:"3D rendering",f2Text:"OpenGL ES 3.0 rendering, textured geometry, OBJ models, material parameters, lighting and post-processing.",
    f3Title:"FPS gameplay systems",f3Text:"First-person controls, weapons, reloading, health, armor, enemies, pickups, doors and triggers.",
    f4Title:"Levels and game packages",f4Text:"JSON-based level data, a built-in Demo Game with multiple test maps, and importable/exportable GAME.SX packages.",
    workflowEyebrow:"A SIMPLE CREATION WORKFLOW",workflowTitle:"Design in 2D.<br><span class=\"gradient\">Experience in 3D.</span>",workflowText:"Build your level in the editor. The engine then uses the same level-data path for preview and runtime rendering.",
    step1Title:"Build your level",step1Text:"Place walls, floors, doors, lights, models and interactive elements.",step2Title:"Tune the details",step2Text:"Edit transforms, materials, textures, collisions and gameplay objects.",step3Title:"Test your game",step3Text:"Inspect the 3D preview, then try the FPS gameplay on Android.",
    requirementsEyebrow:"TECHNOLOGY",requirementsTitle:"Built with Android in mind.",requirementsText:"The native engine targets ARM64 devices, while the Android application interface is Kotlin-based.",requirementsNote:"Actual compatibility may vary by device. Larger levels, external models and long sessions may require additional testing.",
    downloadEyebrow:"START CREATING",downloadTitle:"Get the<br><span class=\"gradient\">AID Games Engine.</span>",downloadText:"The Android installer is available directly from this website.",filePathLabel:"Download file:",backTop:"Back to top ↑"
  }
};
let language = "hu";
const switcher = document.getElementById("langSwitch");
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[next][el.dataset.i18n];
    if (value) el.innerHTML = value;
  });
  switcher.textContent = next === "hu" ? "EN" : "HU";
  switcher.setAttribute("aria-label", next === "hu" ? "Switch to English" : "Váltás magyarra");
  document.title = next === "hu" ? "AID Games Engine — Create. Build. Play." : "AID Games Engine — Create. Build. Play.";
}
switcher.addEventListener("click", () => setLanguage(language === "hu" ? "en" : "hu"));
document.getElementById("year").textContent = new Date().getFullYear();
