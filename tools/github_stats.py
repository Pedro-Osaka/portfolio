"""Atualiza js/github-stats.js com números reais da API do GitHub.

Mesmos critérios de Pedro-Osaka/Pedro-Osaka/brand/stats.py (o perfil):
  publicRepos       projetos públicos próprios, sem forks e sem o repositório de perfil
  commits           commits em todos os repositórios públicos próprios (sem forks)
  contributions12m  contribuições do calendário dos últimos 12 meses
  activeDays12m     dias com ao menos uma contribuição nesse período
  languages         em quantos projetos cada linguagem aparece (sem porcentagem de bytes)

Uso:  python tools/github_stats.py           (token em GITHUB_TOKEN ou `gh auth token`)
      python tools/github_stats.py --sample  (sem rede: regrava a partir de dados de exemplo, para testar)
Só usa a biblioteca padrão. Executado toda segunda por .github/workflows/github-stats.yml.
"""
from __future__ import annotations

import datetime as dt
import json
import os
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

LOGIN = "Pedro-Osaka"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "js" / "github-stats.js"
API = "https://api.github.com"
MONTHS = "jan fev mar abr mai jun jul ago set out nov dez".split()


def token() -> str:
    tok = os.environ.get("GITHUB_TOKEN")
    if tok:
        return tok
    return subprocess.run(["gh", "auth", "token"], capture_output=True, text=True, check=True).stdout.strip()


def call(path: str, tok: str, body: dict | None = None):
    req = urllib.request.Request(
        API + path,
        data=json.dumps(body).encode() if body else None,
        headers={"Authorization": f"Bearer {tok}", "Accept": "application/vnd.github+json", "User-Agent": "portfolio-stats"},
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r), r.headers


def commit_count(repo: str, tok: str) -> int:
    data, headers = call(f"/repos/{LOGIN}/{repo}/commits?per_page=1", tok)
    m = re.search(r'[?&]page=(\d+)>; rel="last"', headers.get("Link", ""))
    return int(m.group(1)) if m else len(data)


def collect(tok: str) -> dict:
    repos, _ = call(f"/users/{LOGIN}/repos?type=owner&per_page=100", tok)
    own = [r for r in repos if not r["fork"] and not r["private"]]
    projects = [r for r in own if r["name"].lower() != LOGIN.lower()]
    langs: dict[str, int] = {}
    for r in projects:
        for name in call(f"/repos/{LOGIN}/{r['name']}/languages", tok)[0]:
            langs[name] = langs.get(name, 0) + 1
    commits = sum(commit_count(r["name"], tok) for r in own)
    q = ("query($l:String!){user(login:$l){createdAt contributionsCollection{contributionCalendar{"
         "totalContributions weeks{contributionDays{contributionCount}}}}}}")
    user = call("/graphql", tok, {"query": q, "variables": {"l": LOGIN}})[0]["data"]["user"]
    cal = user["contributionsCollection"]["contributionCalendar"]
    days = [d for w in cal["weeks"] for d in w["contributionDays"]]
    return {
        "projects": len(projects), "commits": commits,
        "languages": sorted(langs.items(), key=lambda kv: (-kv[1], kv[0])),
        "contributions": cal["totalContributions"],
        "active_days": sum(1 for d in days if d["contributionCount"] > 0),
        "since": user["createdAt"][:7],
        "today": dt.datetime.now(dt.timezone(dt.timedelta(hours=-3))).date().isoformat(),  # Brasília
    }


def sample() -> dict:
    return {"projects": 6, "commits": 58, "contributions": 17, "active_days": 4, "since": "2024-12",
            "today": "2026-11-23", "languages": [("CSS", 4), ("HTML", 4), ("JavaScript", 4), ("Python", 3), ("PowerShell", 2)]}


def render(s: dict) -> str:
    y, m, d = s["today"].split("-")
    sy, sm = s["since"].split("-")
    data = {
        "date": f"{int(d)} {MONTHS[int(m) - 1]} {y}",
        "dateISO": s["today"],
        "source": f"https://github.com/{LOGIN}",
        "publicRepos": s["projects"],
        "commits": s["commits"],
        "contributions12m": s["contributions"],
        "activeDays12m": s["active_days"],
        "since": f"{MONTHS[int(sm) - 1]}/{sy}",
        "sinceISO": s["since"],
        "languages": [{"name": n, "repos": c} for n, c in s["languages"][:5]],
    }
    body = json.dumps(data, ensure_ascii=False, indent=2)
    body = re.sub(r'\{\n\s+("name": [^\n]+)\n\s+("repos": \d+)\n\s+\}', r'{ \1 \2 }', body)
    body = body.replace('",\n "repos"', '", "repos"')
    return ("/* Gerado por tools/github_stats.py a partir da API do GitHub. Não edite à mão:\n"
            "   a GitHub Action .github/workflows/github-stats.yml regrava este arquivo. */\n"
            f"const GITHUB_SNAPSHOT = {body};\n")


def main() -> int:
    s = sample() if "--sample" in sys.argv else collect(token())
    new = render(s)
    old = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    # a data também conta: mostra no site quando os números foram conferidos
    if old == new:
        print("Sem mudanças nos números.")
        return 0
    OUT.write_text(new, encoding="utf-8")
    print(f"Atualizado: {OUT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
