/* Gera js/data.en.js a partir de js/data.js + tools/data.en.json (traduções).
   Uso: node tools/build_en_data.js
   Strings sem tradução em data.en.json ficam iguais (nomes próprios, tecnologias)
   e as que parecem português são listadas para revisão. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.resolve(__dirname, "..");
const T = JSON.parse(fs.readFileSync(path.join(root, "tools/data.en.json"), "utf8"));
const ctx = {}; vm.createContext(ctx);
const NAMES = ["PROFILE_DATA", "TECH_STATUS_LEVELS", "TECH_GROUPS", "EXPERIENCE_DATA", "PROJECTS_DATA", "CASOS_TECNICOS_DATA",
  "LABS_DATA", "CERTIFICATIONS_DATA", "STACK_LEVELS", "STACK_DATA", "CAREER_START", "EDUCATION_DATA"];
vm.runInContext(fs.readFileSync(path.join(root, "js/data.js"), "utf8") + `;this.D={${NAMES.join(",")}}`, ctx);
const KEEP = new Set(["id", "repo", "demo", "icon", "glyph", "mono", "path", "code", "diagram", "linkedin", "github", "site", "email", "verifyUrl", "className", "statusKey", "level"]);
const PREFIX = new Set(["cover", "src", "page", "resume"]); // caminhos relativos: a página em inglês está em en/
const pt = /[ãõçáéíóúâêô]|\b(de|do|da|em|com|para|não|sem|uma?)\b/i;
const missing = new Set();
const map = (o, k) => {
  if (typeof o === "string") {
    if (PREFIX.has(k) && !/^https?:/.test(o)) return "../" + o;
    if (KEEP.has(k)) return o;
    if (o in T) return T[o];
    if (pt.test(o)) missing.add(o);
    return o;
  }
  if (Array.isArray(o)) return o.map(x => map(x, k));
  if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([kk, v]) => [kk, map(v, kk)]));
  return o;
};
const D = map(ctx.D);
D.CAREER_START.label = T[ctx.D.CAREER_START.label] || D.CAREER_START.label;
let out = "/* ==========================================================================\n   DATA.EN.JS — English content, GERADO por tools/build_en_data.js\n   Não edite à mão: altere js/data.js (conteúdo) e tools/data.en.json (traduções)\n   e rode `node tools/build_en_data.js`.\n   ========================================================================== */\n";
for (const n of NAMES) out += `\nconst ${n} = ${JSON.stringify(D[n], null, 2)};\n`;
fs.writeFileSync(path.join(root, "js/data.en.js"), out);
console.log("js/data.en.js gerado.", missing.size ? "\nSem tradução (revisar):\n- " + [...missing].join("\n- ") : "Todas as strings em português têm tradução.");
