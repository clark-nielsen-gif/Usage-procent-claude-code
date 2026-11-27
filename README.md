# Kontekst-indikator til Claude

En lille mod (plugin) der viser en diskret linje over prompten: hvor stor samtalen er (% og tokens) og om du bør starte en ny.

- Grøn under 40 %: "Samtalen er let"
- Gul 40–70 %: "Overvej en ny samtale snart"
- Rød over 70 %: "Start en ny samtale"

Tallet er det rigtige fra Claude. Er det ikke tilgængeligt, skønnes det (tegn / 4) og vises med "≈".

## Installér i Claude-appen (desktop)
1. Åbn Claude-appen og start en Code-samtale.
2. Klik på **+** ved siden af prompt-feltet, vælg **Plugins**.
3. Vælg **Add marketplace** og skriv: `clark-nielsen-gif/usage-procent-claude-code`
4. Vælg **Add plugin** ud for `kontekst-indikator`, scope **user**.
5. Start en ny samtale. Indikatoren står nu over prompt-feltet og opdateres efter hvert svar.

Er repo'et privat, skal din pc have GitHub-adgang (`gh auth login`, derefter `gh auth setup-git`).

## Installér i terminalen (Claude Code)
```
/plugin install kontekst-indikator --marketplace clark-nielsen-gif/usage-procent-claude-code
```
Svar `y` til marketplace og vælg scope. Fra en almindelig shell: `claude plugin install kontekst-indikator --marketplace clark-nielsen-gif/usage-procent-claude-code`

## Installér manuelt (til udvikling)
1. Hent repo'et: `git clone https://github.com/clark-nielsen-gif/Usage-procent-claude-code`
2. Kopiér mappen `kontekst-indikator` til din pc, fx til `~/.claude/dev-mods/kontekst-indikator`.
3. Start Claude Code med: `claude --plugin-dir ~/.claude/dev-mods/kontekst-indikator`
   (eller sæt miljøvariablen `CLAUDE_CODE_PLUGIN_DIRS` til mappen).
4. Linjen vises over prompten og opdateres efter hvert svar.

Tjek at den er gyldig: `claude plugin validate kontekst-indikator`

## Ændr grænserne
Åbn `kontekst-indikator/hooks/register.tsx`. Øverst står `GUL_GRAENSE = 40` og `ROD_GRAENSE = 70`. Ret tallene og genstart Claude (eller lad den hot-reloade).

Test: `claude plugin test kontekst-indikator`
