# Noter

## Valg
- plugin-authoring-skill'en fandtes, så det er bygget som en mod (bånd over prompten, `ui.render` på `AbovePrompt`), ikke som status line.
- Rigtigt tal: `$.session.usage().context` (tokens/percent). Mangler det, skønnes tegn/4 af samtalen og vises med "≈".
- Opdateres via `turn.complete`. `gh repo clone` virkede ikke (GraphQL blokeret) – brugte `git clone`.
- Grænser gul 40–70 %, rød over 70 % (præcis 70 er gul). Tilføjet `license: MIT` for at validatoren ikke klager.

## Opsummering
**Virker:** Koden validerer (`claude plugin validate`), og enhedstest af alle tre farver (grøn/gul/rød + ≈-skøn + grænseværdier) består.
**Ikke testet:** Selve visningen i den rigtige app (kan ikke gøres i skyen). Tegningen kan i teorien vise sig anderledes pr. flade (terminal/desktop); `Text color` er ikke set i praksis.
**I morgen:** 1) Følg README.md (clone, kopiér mappen, `claude --plugin-dir …`). 2) Tjek at linjen vises over prompten og skifter farve. 3) Giv besked hvis ikke – så kigger vi på `register.tsx`.
