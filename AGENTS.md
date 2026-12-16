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
