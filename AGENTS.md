# Regole per gli agent

## Architettura e qualità del codice

- Prima di implementare, analizza l'architettura esistente del progetto (struttura delle cartelle, tipi, pattern già in uso) e integra le modifiche in modo coerente con essa.
- Rispetta i principi SOLID:
  - **S**ingle Responsibility: ogni modulo, classe o funzione ha una sola responsabilità.
  - **O**pen/Closed: estendi il comportamento senza modificare il codice esistente quando possibile.
  - **L**iskov Substitution: le implementazioni devono poter sostituire le loro astrazioni senza rompere il comportamento.
  - **I**nterface Segregation: preferisci interfacce piccole e specifiche a interfacce generiche e grandi.
  - **D**ependency Inversion: dipendi da astrazioni, non da implementazioni concrete.
- Segui le buone pratiche di programmazione: codice leggibile, nomi chiari, niente duplicazioni (DRY), soluzioni semplici (KISS), niente funzionalità non richieste (YAGNI).
- Progetta pensando alla scalabilità: le soluzioni devono poter crescere (nuove funzionalità, più dati, più utenti) senza dover riscrivere ciò che esiste.

## TypeScript

- Non usare `any`: definisci tipi espliciti o usa `unknown` con controlli adeguati.
- I tipi condivisi vanno in `src/types` (es. `src/types/quiz.ts`).

## Verifica

- Prima di considerare concluso un lavoro, esegui `npm run lint` e `npm run build` e assicurati che passino senza errori.

## Dipendenze

- Non aggiungere nuove dipendenze npm senza prima chiedere conferma all'utente.

## Git

- Non creare branch, fare commit o push senza una richiesta esplicita dell'utente.

## Lingua

- Codice, nomi e commenti in inglese.
- Risposte all'utente in italiano.
