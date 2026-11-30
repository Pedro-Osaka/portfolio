/* ==========================================================================
   DIAGRAMS.JS — esquemas "antes e depois" dos casos técnicos (SVG 2D)
   --------------------------------------------------------------------------
   Desenham só o que o texto de cada caso já descreve: nenhum IP, nome,
   quantidade ou setor a mais. Cores vêm do CSS (classes .dg-*).
   Uso: CASE_DIAGRAMS.render("gpo" | "dhcp" | "ntfs", "pt" | "en")
        → { before: "<svg…>", after: "<svg…>", label: { before, after } }
   ========================================================================== */
(function () {
  const L = {
    pt: {
      before: "Antes", after: "Depois",
      gpo: {
        ou: "OU dos usuários", a: "mapeamentos", b: "mapeamentos", dup: "mapeamentos duplicados",
        script: "script de logon", scriptSub: "obsoleto", slow: "logon ≈ 3 min", one: "GPO consolidada", fast: "logon < 30 s",
        aBefore: "Antes: a OU recebia duas GPOs com mapeamentos de rede duplicados e um script de logon obsoleto; o logon levava cerca de 3 minutos.",
        aAfter: "Depois: as políticas foram consolidadas em uma única GPO; o logon passou a levar menos de 30 segundos."
      },
      dhcp: {
        title: "endereços da rede", scope: "escopo DHCP", fixed: "IPs fixados à mão", fixedShort: "fixos", clash: "sobreposição → conflito",
        noRoom: "sem margem para novos equipamentos", res: "reservas por MAC", wide: "faixa ampliada", room: "margem livre",
        ok: "sem sobreposição",
        aBefore: "Antes: o escopo DHCP se sobrepunha a endereços fixados manualmente e não tinha margem para crescer, gerando conflitos de IP.",
        aAfter: "Depois: os endereços fixos viraram reservas por MAC, a faixa foi ampliada e passou a ter margem livre, sem sobreposição."
      },
      ntfs: {
        folder: "pasta restrita", share: "compartilhamento", shareBad: "aberto demais", ntfs: "NTFS",
        ntfsBad: "grupo adicionado por engano", right: "grupo do setor", other: "outro setor",
        shareOk: "grupo específico", ntfsOk: "grupo de segurança correto", denied: "acesso negado",
        aBefore: "Antes: as permissões de compartilhamento estavam mais abertas que as NTFS e um grupo errado tinha acesso; um usuário de outro setor abria os arquivos.",
        aAfter: "Depois: compartilhamento e NTFS concedidos só ao grupo de segurança correto; o outro setor perdeu o acesso."
      }
    },
    en: {
      before: "Before", after: "After",
      gpo: {
        ou: "users' OU", a: "drive maps", b: "drive maps", dup: "duplicated drive maps",
        script: "logon script", scriptSub: "obsolete", slow: "logon ≈ 3 min", one: "consolidated GPO", fast: "logon < 30 s",
        aBefore: "Before: the OU received two GPOs with duplicated network drive mappings plus an obsolete logon script; logon took about 3 minutes.",
        aAfter: "After: the policies were consolidated into a single GPO; logon dropped to under 30 seconds."
      },
      dhcp: {
        title: "network addresses", scope: "DHCP scope", fixed: "manually fixed IPs", fixedShort: "fixed", clash: "overlap → conflict",
        noRoom: "no room for new devices", res: "MAC reservations", wide: "expanded range", room: "free margin",
        ok: "no overlap",
        aBefore: "Before: the DHCP scope overlapped manually fixed addresses and had no room to grow, causing IP conflicts.",
        aAfter: "After: fixed addresses became MAC reservations, the range was expanded with free margin, and nothing overlaps."
      },
      ntfs: {
        folder: "restricted folder", share: "share", shareBad: "too open", ntfs: "NTFS",
        ntfsBad: "group added by mistake", right: "department group", other: "other department",
        shareOk: "specific group only", ntfsOk: "correct security group", denied: "access denied",
        aBefore: "Before: share permissions were broader than NTFS and a wrong group had access; a user from another department could open the files.",
        aAfter: "After: share and NTFS granted only to the correct security group; the other department lost access."
      }
    }
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const svg = (label, body) =>
    `<svg class="dg" viewBox="0 0 320 176" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const box = (x, y, w, h, cls, text, sub) =>
    `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>` +
    `<text class="dg-t" x="${x + w / 2}" y="${y + (sub ? h / 2 - 3 : h / 2 + 4)}">${esc(text)}</text>` +
    (sub ? `<text class="dg-s" x="${x + w / 2}" y="${y + h / 2 + 11}">${esc(sub)}</text>` : "");
  const line = (x1, y1, x2, y2, cls = "dg-l") => `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const pill = (x, y, w, cls, text) =>
    `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="22" rx="11"/><text class="dg-p" x="${x + w / 2}" y="${y + 15}">${esc(text)}</text>`;

  const DRAW = {
    gpo: (t) => ({
      before: svg(t.aBefore,
        box(110, 6, 100, 28, "dg-n", t.ou) +
        line(160, 34, 160, 46) + line(52, 46, 268, 46) + line(54, 46, 54, 54) + line(160, 46, 160, 54) + line(268, 46, 268, 54, "dg-l dg-dash") +
        box(8, 54, 92, 34, "dg-n dg-warn", "GPO", t.a) + box(114, 54, 92, 34, "dg-n dg-warn", "GPO", t.b) + box(220, 54, 96, 34, "dg-n dg-warn dg-dashbox", t.script, t.scriptSub) +
        `<path class="dg-l dg-warnline" d="M54 92 Q107 112 160 92"/>` + `<text class="dg-s dg-warntext" x="107" y="118">${esc(t.dup)}</text>` +
        pill(100, 140, 120, "dg-pill dg-pill-warn", t.slow)),
      after: svg(t.aAfter,
        box(110, 6, 100, 28, "dg-n", t.ou) + line(160, 34, 160, 62) +
        box(92, 62, 136, 34, "dg-n dg-ok", t.one) +
        line(160, 96, 160, 140, "dg-l dg-flow") +
        pill(100, 140, 120, "dg-pill dg-pill-ok", t.fast))
    }),
    dhcp: (t) => ({
      before: svg(t.aBefore,
        `<text class="dg-s dg-left" x="10" y="20">${esc(t.title)}</text>` +
        `<rect class="dg-track" x="10" y="30" width="300" height="34" rx="6"/>` +
        `<rect class="dg-scope" x="10" y="30" width="250" height="34" rx="6"/>` +
        `<rect class="dg-fixed" x="196" y="30" width="114" height="34" rx="6"/>` +
        `<rect class="dg-clash" x="196" y="30" width="64" height="34"/>` +
        `<text class="dg-t" x="100" y="51">${esc(t.scope)}</text>` +
        `<text class="dg-t dg-warntext" x="285" y="51">${esc(t.fixedShort)}</text>` +
        line(228, 70, 228, 92, "dg-l dg-warnline") + `<text class="dg-s dg-warntext" x="228" y="106">${esc(t.clash)}</text>` +
        `<text class="dg-s dg-left" x="10" y="92">■ ${esc(t.fixed)}</text>` +
        pill(30, 140, 260, "dg-pill dg-pill-warn", t.noRoom)),
      after: svg(t.aAfter,
        `<text class="dg-s dg-left" x="10" y="20">${esc(t.title)}</text>` +
        `<rect class="dg-track" x="10" y="30" width="300" height="34" rx="6"/>` +
        `<rect class="dg-res" x="10" y="30" width="70" height="34" rx="6"/>` +
        `<rect class="dg-scope" x="86" y="30" width="160" height="34" rx="6"/>` +
        `<rect class="dg-room" x="252" y="30" width="58" height="34" rx="6"/>` +
        `<text class="dg-t" x="45" y="51">MAC</text><text class="dg-t" x="166" y="51">${esc(t.wide)}</text>` +
        `<text class="dg-s dg-left" x="10" y="88">■ ${esc(t.res)}</text>` +
        `<text class="dg-s" x="281" y="88">${esc(t.room)}</text>` +
        pill(80, 140, 160, "dg-pill dg-pill-ok", t.ok))
    }),
    ntfs: (t) => {
      const users = (otherCls, otherLine, arrow2) =>
        box(6, 22, 92, 30, "dg-n", t.right) + box(6, 116, 92, 30, `dg-n ${otherCls}`, t.other) +
        line(98, 37, 114, 37) + line(98, 131, 114, 131, otherLine) + arrow2;
      return {
        before: svg(t.aBefore,
          users("dg-warn", "dg-l dg-warnline", "") +
          box(114, 22, 104, 124, "dg-gate dg-warn", t.share, t.shareBad) +
          line(218, 72, 232, 72) + line(218, 98, 232, 98, "dg-l dg-warnline") +
          box(232, 60, 82, 50, "dg-n dg-warn", t.folder) +
          `<text class="dg-s dg-warntext" x="314" y="170" text-anchor="end" style="text-anchor:end">NTFS · ${esc(t.ntfsBad)}</text>`),
        after: svg(t.aAfter,
          users("dg-muted", "dg-l dg-dash", `<text class="dg-x" x="107" y="136">✕</text>`) +
          box(114, 22, 104, 124, "dg-gate dg-ok", t.share, t.shareOk) +
          line(218, 85, 232, 85, "dg-l dg-flow") +
          box(232, 60, 82, 50, "dg-n dg-ok", t.folder) +
          `<text class="dg-s dg-oktext" x="314" y="170" style="text-anchor:end">NTFS · ${esc(t.ntfsOk)}</text>` +
          `<text class="dg-s dg-muted-t" x="52" y="160">${esc(t.denied)}</text>`)
      };
    }
  };

  window.CASE_DIAGRAMS = {
    render(key, lang) {
      const dict = L[lang] || L.pt;
      if (!DRAW[key]) return null;
      const out = DRAW[key](dict[key]);
      out.label = { before: dict.before, after: dict.after };
      return out;
    }
  };
})();
