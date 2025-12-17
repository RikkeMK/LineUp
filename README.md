# LineUp - Jumron web

## 🔗 1. Link(s) til den deployede løsning (backend og frontend)

- **Frontend**: https://jumron-web.onrender.com
- **Backend**: https://jumron-backend.onrender.com/ 


## 🔐 2. Login-informationer til testbrugere (hvis relevant)

|  |  |
|------|-------|
| Email | test@test.test |
| Password | 12345678 |


## 🏗️ 3. En kort teknisk beskrivelse af jeres arkitektur og valg af teknologier/frameworks

Vi har valgt at arbejde med følgende teknologier, da det er dem vi har brugt tidligere under uddannelsen, hvilket sikrer at alle i gruppe har erfaring med og forståelse for de valgte teknologier, og gør at vi kan have fokus på at udvikle projektet uden at skulle lære et helt nyt framework/teknologi.

### Tech Stack

#### Frontend
- **React 19.1.1** - UI component library
- **React Router v7.9.2** - File-based routing with nested layouts
- **Vite 7.1.7** - Build tool and dev server
- **CSS Modules** - Scoped component styling
- **Auth management** - via supabase library/JWT tokens
- **React-icons 5.5.0** - SVG icon components

#### Backend
- **Node.js + Express.js** - API server
- **PostgreSQL** - Relational database (users, threads, messages)
- **Supabase 2.87.1** - Authentication & database hosting
- **Auth** - via JWT tokens/supabase lib

### Key Patterns
- **Component-Based Architecture** - Reusable React components
- **RESTful API** - Standard HTTP endpoints
- **Protected routes** - via clientLoader() & supabase lib
- **CSS Variables** - Global design tokens
- **File-Based Routing** - Routes defined in `routes.js`

### Git/Hosting
- Github with github issues/pull request
- Monorepo structure
- CI/CD pipeline using Render.com (https://jumron-web.onrender.com/)
- Separat deployment for henholdsvis frontend og backend mappe



## ⚡ 4. En liste og kort beskrivelse af de features, I har implementeret, med angivelse af den primære ansvarlige udvikler for hver feature, hvor det er relevant

### Rikke

#### Profile
- **ProfileCard** - Viser brugerdata
- **AboutSection** - Om-sektion på profilen
- **NotesFeed** - Feed af brugerens notes
- Profile indeholder brugerdata for den pågældende bruger, der hentes fra supabase. NotesFeed henter på samme måde alle notes, der tilhører brugeren, samt alle comments og replies, der hører til den pågældende note.

#### EditProfile
- **Edit and save profile data** - EditProfile giver brugeren mulighed for at ændre i visse brugerdata og gemme i supabase.

---

### Nathalia

#### Create-page
- **Note** - Opret notes med personer, tags, titel, beskrivelse og billeder
- **Request** - Opret requests med personer, genre, billeder, lokation og betalingsstatus
- Create-siden er stedet, hvor brugeren kan oprette notes, stories og requests.
- Notes giver mulighed for at tilføje personer, tags, en titel, en beskrivelse samt billeder.
- Requests minder meget om notes, men har nogle få forskelle. Her kan brugeren også tilføje personer, men i stedet for tags kan der vælges en genre. Derudover er det muligt at tilføje billeder, angive en lokation samt markere, om requesten er betalt.

---

### William

#### Homepage
- **Stories** - Et statisk display af stories
- **Collab requests preview** - Et preview til et separat component, hvor man kan se en begrænset mængde af indholdet af sidens posts i et vandret format
- **Notes feed** - Et display af alle posts fra databasen. Notes indeholder en header med notens ejer, en titel, et medie (foto/video), en beskrivelse, indstillinger til selve noten, like-knap, kommentarer, og en del-knap
- **Comments** - Kommentarerne er linket til en specifik Note igennem foreign keys i vores database
- **Replies** - Replies er opsat på samme måde som kommentarer, men de er bare visuelt nestet. I stedet for at være forbundet til en note, er den forbundet til den kommentar den svarer på, som derigennem er forbundet til en note

---

### Marcus

#### Onboarding
- **Register** - Multistep form der guider brugeren igennem at oprette en profil i systemet
- **Login** - Giver brugere mulighed for at logged ind i systemet
- **Intro** - Intro "splash" screen med efterfølgende carousel med hvad man kan i appen

#### Auth
- **Backend middleware** - Checks JWT tokens using supabase library. Runs as middleware on all endpoints (not healthcheck)
- **Frontend fetch helper** - Helper method for running fetch calls to the api. Using supabase library adds JWT token to fetchcalls for checking in backend
- **Session management** - Using supabase auth.getUser in frontend to get currently logged in user
- **Protected routes** - clientLoader on all routes (not onboarding) that checks session to protect routes
- **Logout** - via supabase lib

---

### Jessica

#### Chats page
- **Responsivt design** - Split visning på web med chats tråde og aktiv chat sidestillet
- **New chat function** - Håndterer bruger søgning. Her er brugt en modulær arkitektur, så hver komponent styrer sin egen local state, mens de alle deler den globale AuthContext for at vide, hvem der er logget ind
- **API endpoints** - Backend endpoints til chat-funktionalitet

#### Navigation
- **Bottom navigation (mobile)** - Navigation til mobile enheder
- **Top navigation** - Navigation til desktop
- Responsivt design med samling og adskillelse af top og bund navigation alt efter hvilket device brugeren befinder sig på.



## 🐛 5. Eventuelle kendte issues eller manglende features

### Known issues

#### Countrycode phonenumber in register
- When creating a user account in the onboarding flow, the countrypicker for selecting a country for the country code is not implemented, forcing users to manually add it to the input field ie. (+4512345678) or validation fails.

#### Error handling on creating user
- If supabase auth user creation fails how to handle db user creation and vice versa

#### Likes i Notes Feed
- Virker på profile page, men er en lidt halvbagt løsning, der går lidt udenom backend og direkte til supabase.

### Manglende features

- **Manglende "PATCH" endpoint for likes på homepage** - Født af samme problem som ovenstående issue omkring likes, var det tænkt at et endpoint kunne være en tænkelig rod af problemet
- **Notifications** - Preview hardcoded for nu i mobil menu
- **Connections (friends)** - Friend/connection system ikke implementeret
- **Searchpage** - Søgefunktionalitet mangler
- **Collab request page** - Dedikeret side til collaboration requests
- **Replies til replies** - Figma designet viser funktionalitet til at kunne svare på et svar på en kommentar
- **Group chats** - Mulighed for gruppechats på chats siden
- **Slet/arkiver chat threads** - Mulighed for at slette og/eller arkivere chat threads



## ✨ 6. En liste og kort beskrivelse af eventuelle ekstra features eller innovationer, I har tilføjet ud over kravene

Vi har valgt ikke at tilføje ekstra features, siden vi ønskede at fokusere på kvaliteten af det indhold vi lavede, frem for kvantiteten.


## 🎨 7. En liste og kort beskrivelse af de områder, hvor I har truffet design-beslutninger der supplerer (eller afviger fra) Figma-designet, og begrundelserne for disse beslutninger

### Personalisering af homepage
Vi mener, at det ikke bliver beskrevet tydeligt nok i designet, hvorfor homepage er struktureret som den er, så derfor er vi endt med at indsætte præcis den samme data som i Figma designet i vores database. Det samme gælder for kommentarer og replies.
En mere realistisk implementation kunne være, at implementere en algoritme, som kunne være afhængig af andre af vores manglende features som “connections”, og derved kunne vise indholdet på homepage på en mere skræddersyet måde.

### Firstname - Lastname i register
I gennem appen er det for det ofte kun first name der bliver brugt, så det giver mening at gemme navnet som både fornavn og efternavn, så behøver man ikke køre string operations hvis man kun skal bruge det ene.

### Forskellige brugertyper
Forskellige brugertyper har mange design huller. Vi har valgt at implementere det som det er vist i designet, altså at man kan oprette begge forskellige brugertyper, men at i resten af appen er "kun" musician bruger typen der er vist.

### EditProfile
EditProfile er blevet ændret en smule:
- Formgrupperne har fået en column struktur, da det giver plads til label teksten og generelt mere luft til content, samt edit button er samme sted i alle formgrupperne
- Jeg har tilføjet en slider/toggle i stedet for krydset nede i optionalContent, da det gerne skal være muligt både at kunne fjerne formgrupperne fra profile, men også få dem vist igen
- Små ændringer i farver på font og border, for at holde designet indenfor


### Create-page
Create-page manglede en tydelig indikation når en note eller request var blevet oprettet. Derfor er der blevet tilføjet en loader samt en success-besked, som vises, når en post oprettes.

### Chats
Her er desktop versionen (ligesom alt andet til desktop) vores eget design. Netop i chats er der kigget på hvordan større platforme som Messenger fungerer på desktop og lænet os op ad det design. Derfor ligger thread listen og message/chat vinduet sidestillet på desktop.

### Navigation
- På desktop merges menupunkterne fra mobilnav op i top navigationen
- Der er oprettet et fælles menupunkt til siderne "services" og "collabs"
- I Figma designet skiftede navigationen "home" knappen ud med "services" når man befandt sig på siden, og der var derfor ingen vej ind på siden





## 📋 8. Et fungerende link til jeres primære project board (eller et screenshot, hvis ikke det er offentligt tilgængeligt)

https://github.com/orgs/eaaa-dob-wu-e25a/projects/13

## 📎 9. Fungerende links til

### GitHub Issue - Feature analyse og planlægning

**Issue #18 - Analyse og planlægning:**
https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/issues/18

**Issue #45 - Design choice og billeder:**
https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/issues/45

### Pull Request - Code review og feedback

**Eksempler hvor ændringer er lavet direkte i pull requestet:**

- **PR #149** - Quick fix + re-review: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/pull/149
- **PR #151** - Well described PR: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/pull/151
- **PR #124** - Copilot hell: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/pull/124
- **PR #175** - Markdown formatted: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/pull/175

**Eksempel hvor der er lavet et separat issue til foreslåede ændringer:**

- **PR #136** - UI screenshot + conversation: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/pull/136

## 🗄️ 10. Et diagram over jeres databasestruktur (ER-diagram eller lignende) samt en kort beskrivelse af jeres datamodellering og relevante overvejelser (og eventuelle fortrydelser)

### ER-Diagram

Supabase (current)
<img width="1427" height="1254" alt="image" src="https://github.com/user-attachments/assets/69d119f3-df2e-4a6a-82da-af11a14eaf71" />

Figma (first iteration) vi brugte figma så vi alle kunne bruge det samme dokument
<img width="1824" height="1143" alt="image" src="https://github.com/user-attachments/assets/251154c8-971f-45ef-a6c7-36821b8f458f" />




### Overvejelser

**Manglende "JOIN" funktionalitet på homepage get requests:**
- Den nuværende løsning på homepage benytter ikke de "musician" og "not-a-musician" tables vi har i vores database
- Dette kunne vi have gjort ved at bruge "JOIN" på get endpointet for notes, så vi ikke endte op med at skulle hard-code alt dataen

**Users tabellen:**
- Samler bruger typerne og linker dem med supabases auth tabel ved at bruge samme UUID

**Connections tabellen:**
- Vi havde tegnet denne table med i vores ER diagram, men siden vi ikke nåede notifications featuren hvor den mest ville blive brugt, er den ikke med i den nuværende database

**Generelt:**
- Der har ikke været de store problemer med datamodellen og vi har kun lavet mindre ændringer undervejs
- Vi havde glemt at tilføje likes og created_at til notes tabellen i supabase

**Schema.sql tilgang:**
- Alle i gruppen har fået ansvaret for at lave SQL scripts til en (eller flere) af tabellerne
- Dette blev gjort primært pga. eksamen, så alle også har noget CREATE TABLE SQL at snakke om
- Vi samlede derefter de forskellige CREATE TABLE scripts fra alle i gruppen og lavede et samlet schema.sql med tilhørende DROP TABLES i toppen for nemmere at kunne resette databasen for testdata

**Relateret PR:** https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/pull/80/files/ed203ee4580b7f38852bf3f1b4a641ce2e76bb88..ff55258fa5ae26d19bf13bbaf7de212c589a6de8







## 🔍 11. Post-mortem: En kort opsummering og refleksion over hvad har fungeret godt i projektet, og hvad I ville gøre anderledes hvis I skulle lave projektet igen — både i forhold til tekniske valg, samarbejde og projektstyring
### LLM-brug

**Team-brug:**
- Vi har ikke brugt LLM'er til reviews eller lignende, men det kunne overvejes i større fremtidige projekter
- Det har fungeret rigtig fint uden for nu (vi har dog testet det på et enkelt request)
- Enkeltvis har vi brugt LLM'er som sparring og generering af fx mock data til Supabase og generering af text content til sitet

**Fremtidige overvejelser:**
- Man kunne overveje at udarbejde en team-kontrakt i stil med Oxides, som vist på klassen: https://rfd.shared.oxide.computer/rfd/0576

---

### Projektstyring

#### Issue/Project Board

**Hvad fungerede godt:**
- Vores brug af GitHub issues og project board har virket godt igennem projektet
- Det har været med til at skabe et overblik over fremgangen

**Forbedringspunkter:**
- Vi kunne have brugt mere tid i starten af projektet til at uddybe vores issues og beskrive dem bedre
- Mere erfaring med GitHub og det workflow/features det tilbyder ville have været en fordel
- Vi tænker især på:
  - Milestones
  - Linking issues til branches/PRs
  - Automatisering af project board, så issues selv flytter sig når en linket PR sendes til review
- Der er sikkert mange flere features som Git tilbyder, og med bedre erfaring kunne vi have forbedret projektet

#### Pull Requests

**Hvad fungerede godt:**
- Generel tilfredshed med vores brug af Pull Requests
- Sikrede at intet kunne merges ind i "main" branchen uden code review
- Vi var tilfredse med at have 1 person pr. pull request, med mindre ændringen var så omfattende at det gav mening at have alle som reviewers

**Udfordringer:**
- Ulempen er tidsrummet hvor man ikke ved hvornår ens kode bliver merget ind
- Dette kan kræve ekstra koordinering hvis man har to issues der er afhængige af hinanden, og ikke har samlet dem

**Til næste gang:**
- Benytte PR-templates i GitHub
- Dette havde sparet tid og gjort det nemmere at reviewe og skrive pull requests

#### Branching Strategi

**Hvad fungerede godt:**
- Vores branching strategi (GitHub Flow) har været en stor grund til at der ikke har været større merge konflikter
- Siden alle branches for hvert issue blev merget direkte ind i "main", var det nemt at finde og løse potentielle konflikter
- GitHubs struktur omkring Pull Requests gjorde det nemt:
  - GitHub kan automatisk se om der er konflikter med "main" branchen
  - Fortæller hvilken fil konflikten er i, hvilket gør debugging nemmere

#### Stand-up Møder

**Hvad fungerede godt:**
- Generel tilfredshed med valget af mere uformelle stand-up møder
- Gav et godt overblik for alle involverede i projektet
- Tvang én selv til at have et bedre overblik over egen progress
- Sammen med issue board skabte det godt overblik over projektet

**Hvad vi savnede:**
- Sparring fra product owner/designer gennem hele forløbet
- Der har været mange features/designvalg, der kunne have været gode at tage sammen med "den anden side" af bordet

---

### Tekniske Valg

#### Datamodellering

**Forbedringspunkter:**
- Det kunne have været rart med et bredere overblik over hvordan strukturen i vores database skulle være
- Problemer som fx ovenstående "JOIN" situation kunne nemt være undgået med en klar indstilling omkring relationerne mellem data, inden vi individuelt gik i gang med at arbejde med dem

#### React Components Struktur

**Forbedringspunkter:**
- Supplerende til datamodelleringen ville vi være i stand til at dele komponenter som `Notes.jsx` mellem hinanden
- I stedet for at både Profile og Homepage skulle lave separate components for Notes, selvom det stort set er det samme data det indebærer
