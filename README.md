# Kontekst-indikator til Claude

En lille mod (plugin) der viser en diskret linje over prompten: hvor stor samtalen er (% og tokens) og om du bør starte en ny.

- Grøn under 40 %: "Samtalen er let"
- Gul 40–70 %: "Overvej en ny samtale snart"
- Rød over 70 %: "Start en ny samtale"

Tallet er det rigtige fra Claude. Er det ikke tilgængeligt, skønnes det (tegn / 4) og vises med "≈".

## Hurtig installation (anbefalet)
I en terminal-session af Claude Code:

```
/plugin install kontekst-indikator --marketplace clark-nielsen-gif/usage-procent-claude-code
```

Svar `y` til at tilføje marketplace, og vælg scope (user). Fra en almindelig shell: `claude plugin install kontekst-indikator --marketplace clark-nielsen-gif/usage-procent-claude-code`. I desktop-appen: klik + ved prompten, Plugins, Add marketplace med `clark-nielsen-gif/usage-procent-claude-code`, derefter Add plugin. (Er repo'et privat, skal din pc have GitHub-adgang: `gh auth login` og `gh auth setup-git`.)

## Installér manuelt (trin for trin)
1. Hent repo'et: `git clone https://github.com/clark-nielsen-gif/Usage-procent-claude-code`
2. Kopiér mappen `kontekst-indikator` til din pc, fx til `~/.claude/dev-mods/kontekst-indikator`.
3. Start Claude Code med: `claude --plugin-dir ~/.claude/dev-mods/kontekst-indikator`
   (eller sæt miljøvariablen `CLAUDE_CODE_PLUGIN_DIRS` til mappen).
4. Linjen vises over prompten og opdateres efter hvert svar.

Tjek at den er gyldig: `claude plugin validate kontekst-indikator`

## Ændr grænserne
Åbn `kontekst-indikator/hooks/register.tsx`. Øverst står `GUL_GRAENSE = 40` og `ROD_GRAENSE = 70`. Ret tallene og genstart Claude (eller lad den hot-reloade).

Test: `claude plugin test kontekst-indikator`
