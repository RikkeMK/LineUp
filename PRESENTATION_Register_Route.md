# Fra Krav til Drift: Register Route
## Præsentation af Registrerings-funktionalitet i LineUp

**Varighed:** ~15 minutter  
**Studerende:** Marcus  
**Feature:** Multi-step registreringsflow

---

## 1. Introduktion & Projekt Overview (2-3 min)

### 1.1 Projektet: LineUp

**Hvad er LineUp?**
- Social platform for musikere og musik-service providers
- Formål: Netværk, samarbejde, og promote musik
- Target users: Musikere søger collaborations + Virksomheder tilbyder services

**Nøgle features i platformen:**
- Profile management (musician/business profiles)
- Notes feed (social posts med billeder, tags, comments)
- Collaboration requests (paid/unpaid opportunities)
- Direct messaging mellem brugere
- User authentication & onboarding

**Deployed løsning:**
- Frontend: https://jumron-web.onrender.com
- Backend: https://jumron-backend.onrender.com
- Database: PostgreSQL via Supabase

### 1.2 Team & Struktur

**Team størrelse:** 5 udviklere (Rikke, Nathalia, William, Jessica, Marcus)

**Mit ansvarsområde:**
- **Onboarding flow** (Register, Login, Intro screens)
- **Authentication system** (Backend middleware, Frontend session management)
- **Protected routes** (Access control via clientLoader)

**Arbejdsmetode:**
- Monorepo struktur (Frontend + Backend i samme repo)
- GitHub Flow (feature branches → PR → code review → merge)
- Daily stand-ups for koordination
- GitHub Issues & Project Board for tracking

### 1.3 Feature Focus: Register Route

**Hvad præsenteres i dag:**
- **Feature:** Multi-step registreringsformular (4 steps)
- **Scope:** Fra initial Figma design til deployed feature i produktion
- **Kompleksitet:** 
  - Håndtering af to brugertyper med forskellig data
  - Integration mellem Supabase Auth og database
  - Multi-step form state management
  - Validation på både client og server

**Hvorfor denne feature?**
- **Første bruger-interaktion** med platformen → kritisk for user experience
- **Gateway til hele systemet** → Ingen platform uden brugere
- **Demonstrerer hele udviklingsprocessen:** Krav → Design → Implementation → Test → Drift

**Dagens rejse:**
```
Figma Design 
    ↓
GitHub Issues (analyse & planlægning)
    ↓
Implementation (React + Node.js + PostgreSQL)
    ↓
Kvalitetssikring (validation, error handling, code review)
    ↓
Deployment (CI/CD via Render)
    ↓
Drift & Monitoring
```

---

## 2. Fra Krav til Analyse (2-3 min)

### 2.1 Udgangspunkt: Figma Design
**Visuelle krav identificeret:**
- Multi-step onboarding flow med 4 trin
- Progressbar til bruger-feedback
- Forskelligt dataindsamling for to brugertyper
- Validering af input felter
- Responsivt design (mobile-first)

**Ikke-visuelle krav afledt:**
- Email/password validering
- Integration med Supabase Auth
- Datalagring i forskellige databasetabeller afhængig af brugertype
- Session management efter succesfuld registrering
- Error handling ved fejl i proces

### 2.2 GitHub Issues - Strukturering af Arbejdet
**Issue tracking for register funktionalitet:**
- Opdelt i mindre, håndterbare opgaver
- Koblet til datamodel (musician/not_a_musician tabeller)
- Relation til auth system implementation
- Koordineret med backend API endpoints

**Eksempel på issue-struktur:**
```
Epic: User Authentication & Onboarding
├── Issue: Design multi-step form UI
├── Issue: Implement form validation
├── Issue: Integrate Supabase Auth
├── Issue: Create API endpoints for user data
└── Issue: Error handling & user feedback
```

---

## 3. Teknisk Implementering (5-6 min)

### 3.1 Arkitektur & Teknologivalg

**Frontend Stack:**
```javascript
- React 19.1.1 (Component state management)
- React Router v7 (clientAction for form handling)
- CSS Modules (Scoped styling)
- Supabase Client (Auth integration)
```

**Backend Stack:**
```javascript
- Node.js + Express.js
- PostgreSQL (via Supabase)
- JWT tokens for session management
```

**Begrundelse for valg:**
- Kendt teknologi for hele teamet → hurtigere udvikling
- React Router's Form handling → Progressive enhancement
- Supabase Auth → Sikker auth uden at skulle bygge fra bunden

### 3.2 Objektorienteret Design i Praksis

**Komponent-arkitektur:**
```jsx
Register Component (Parent)
├── renderStep1() - Authentication
├── renderStep2() - User Type Selection
├── renderStep3() - Profile Details
│   ├── renderMusicianStep()
│   └── renderBusinessStep()
└── renderStep4() - Preferences/Wants
```

**Datahåndtering:**
- Fælles formData state object
- Type-specifik validering via clientAction
- Separation of concerns mellem UI og business logic

### 3.3 Implementation Highlights

**1. Multi-step Form State Management:**
```jsx
const [currentStep, setCurrentStep] = useState(1);
const [formData, setFormData] = useState({
  email: "", password: "", repeatPassword: "",
  userType: "musician",
  firstName: "", lastName: "", // Musician fields
  companyName: "", remote: false, // Business fields
  wants: []
});
```

**2. Progressiv Validering:**
```jsx
export async function clientAction({ request }) {
  const formData = await request.formData();
  const step = formData.get("step");
  
  // Step-specific validation
  if (step === "1") {
    // Email/password validation
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Email is invalid";
    }
  }
  // ... step 2, 3, 4 validation
}
```

**3. Type-baseret Datamodel Integration:**
```jsx
if (finalData.userType === "musician") {
  apiResponse = await apiFetch(`/api/users/musician`, {
    method: "POST",
    body: JSON.stringify({
      user_id: userId,
      first_name: finalData.firstName,
      last_name: finalData.lastName,
      birth_date: finalData.birthDate,
      location: finalData.location,
      wants: finalData.wants
    })
  });
}
```

### 3.4 Database Design

**Datamodel - ER-struktur:**
```sql
Users (parent table)
├── user_id (UUID, PK)
└── user_type (ENUM: 'musician', 'not_a_musician')
    ├── Musician (child table)
    │   ├── musician_id (UUID, FK → Users)
    │   ├── first_name, last_name
    │   ├── birth_date, phone_number, location
    │   └── wants[], genres[], theme
    └── Not_A_Musician (child table)
        ├── not_a_musician_id (UUID, FK → Users)
        ├── company_name, remote
        ├── phone_number, location
        └── wants[], genres[], theme
```

**Designbeslutninger:**
- **Fælles Users tabel:** Link til Supabase Auth UUID
- **Type-specifikke tabeller:** Forskellige datafelter for brugertyper
- **firstName/lastName split:** Fleksibilitet i visning (kun fornavn mange steder)
- **Arrays for wants/genres:** PostgreSQL native support, nemt at query

---

## 4. Kvalitetssikring & Test (2-3 min)

### 4.1 Testing Strategy

**Udviklingsfase:**
- **Løbende manuel test** efter hver step implementation
- **Browser console debugging** for validation errors
- **React DevTools** til state inspection

**Validering implementeret:**
```javascript
// Step 1: Authentication
✓ Email format validation (regex)
✓ Password length (min 6 chars)
✓ Password match confirmation

// Step 3: Profile Details
✓ Required fields per user type
✓ Conditional validation (location kun hvis !remote)
```

**Error Handling:**
```jsx
try {
  const { data: authData, error: authError } = 
    await supabase.auth.signUp({...});
    
  if (authError) {
    throw new Error("Failed to create account");
  }
  
  // Continue with database insertion...
} catch (error) {
  return {
    errors: { general: "Registration failed. Please try again." },
    step: 4
  };
}
```

### 4.2 Known Issues & Læring

**Identificerede problemer:**
1. **Countrycode mangler picker** → Bruger skal manuelt skrive (+45...)
2. **Error sync mellem Supabase Auth og Database** → Hvis auth lykkes men DB fejler?

**Refleksion:**
- Bedre error recovery strategy ville være nødvendigt i produktion
- Rollback mekanisme hvis DB insert fejler efter auth creation
- Mere omfattende validation på backend

---

## 5. Deployment & Drift (2 min)

### 5.1 CI/CD Pipeline

**Deployment via Render.com:**
```
GitHub Push → Automatic Build → Deploy to Production
```

**Production Environment:**
- Frontend: https://jumron-web.onrender.com
- Backend: https://jumron-backend.onrender.com
- Database: Supabase (managed PostgreSQL)

**Environment Variables:**
- SUPABASE_URL, SUPABASE_ANON_KEY
- Backend API endpoints
- Database connection strings

### 5.2 Versionsstyring & Samarbejde

**GitHub Flow Workflow:**
```
main branch
  ↓
feature/register-form branch
  ↓
Pull Request → Code Review → Merge
```

**Branching Strategy:**
- Feature branches fra main
- PR med minimum 1 reviewer
- Automatic merge conflict detection
- Protected main branch

**Eksempel PR proces:**
- PR #149: Register form validation fixes
- Code review feedback → ændringer direkte i PR
- Tests passed → Merge til main → Automatic deploy

---

## 6. Opfyldelse af Læringsmål (2-3 min)

### 6.1 Web App (3 ECTS)

**Viden - Forretning, Udvikling, Drift:**
- ✅ Forstår sammenhæng: Krav fra Figma → Implementation → Deployed feature
- ✅ Business logic: Forskellige brugertyper → Forskellig dataindsamling
- ✅ Drift: CI/CD pipeline, environment management, monitoring

**Færdigheder - OOP Paradigme:**
- ✅ React komponenter som objekter med state/props
- ✅ Type-baseret design (musician vs. not_a_musician)
- ✅ Separation of concerns (UI, validation, API calls)

**Færdigheder - Design Valg:**
- ✅ Multi-step form → Bedre UX end én lang formular
- ✅ Progressive disclosure → Samler kun relevant data per brugertype
- ✅ Client-side + server-side validation → Sikkerhed & UX

**Færdigheder - Løbende Test:**
- ✅ Iterativ udvikling med test efter hver step
- ✅ Validation testing for alle edge cases
- ✅ Integration testing med backend API

**Kompetencer - Komplekse Situationer:**
- ✅ Håndteret multi-step flow med state management
- ✅ Integration mellem Auth system og Database
- ✅ Error handling på tværs af flere systemer

### 6.2 Webprogrammering (10 ECTS)

**Viden - Kvalitetssikring:**
- ✅ Validation på multiple niveauer (client + server)
- ✅ Error handling og user feedback
- ✅ Code review gennem pull requests

**Færdigheder - Alle Udviklingsfaser:**
- ✅ **Planlægning:** Figma → GitHub Issues breakdown
- ✅ **Udvikling:** React/Node.js implementation
- ✅ **Idriftsættelse:** CI/CD pipeline til Render

**Færdigheder - Programmeringssprog:**
- ✅ JavaScript/JSX (React components)
- ✅ SQL (database schema design)
- ✅ CSS (responsive styling)

**Færdigheder - Datakilder:**
- ✅ Modelleret Users, Musician, Not_A_Musician tabeller
- ✅ Foreign key relationships (user_id → tables)
- ✅ ENUM types for type safety (user_type, theme)

**Færdigheder - Web UI:**
- ✅ Multi-step form med progress indicator
- ✅ Responsivt design (mobile-first → desktop)
- ✅ Accessibility (ARIA labels, keyboard navigation)

### 6.3 Udviklingsmiljøer (7 ECTS)

**Viden - Versionsstyring:**
- ✅ Git branching strategy (GitHub Flow)
- ✅ Feature branches for hver implementation
- ✅ Merge conflict resolution

**Færdigheder - Versionsstyring i Praksis:**
- ✅ Feature branch → Pull Request → Code Review → Merge
- ✅ Linking issues til branches/PRs
- ✅ Automatic deployment after merge til main

**Færdigheder - Kvalitetssikring Værktøjer:**
- ✅ GitHub Issues & Project Board for tracking
- ✅ Pull Requests for code review
- ✅ React DevTools for debugging
- ✅ Browser console for validation testing

**Kompetencer - Udviklingsplatforme:**
- ✅ VS Code som development environment
- ✅ GitHub for version control & collaboration
- ✅ Render.com for deployment
- ✅ Supabase for database & auth

### 6.4 Brugeroplevelser (5 ECTS)

**Viden - Informationsarkitektur:**
- ✅ Multi-step flow → Reducerer cognitive load
- ✅ Gruppering af relateret information (step 3: profile details)
- ✅ Progressive disclosure (kun relevant fields per brugertype)

**Viden - Æstetik & Interaktionsdesign:**
- ✅ Følger Figma design guidelines
- ✅ Visual feedback (progress bar, validation errors)
- ✅ Consistent styling med CSS modules

**Færdigheder - Design af Brugergrænseflader:**
- ✅ Evalueret single-page vs. multi-step form → Valgt multi-step
- ✅ Conditional rendering baseret på brugervalg
- ✅ Error states med tydelige beskeder

**Design Afvigelser fra Figma:**
- **Firstname/Lastname split:** Fleksibilitet i UI andre steder i app
- **Remote toggle for businesses:** Conditional location requirement
- **Skip option på step 4:** Wants er optional

**Kompetencer - Komplekse UX Processer:**
- ✅ Analyseret user journey: Intro → Register → Login → Homepage
- ✅ Planlagt onboarding flow med multiple branches (user types)
- ✅ Implementeret med fokus på error prevention & recovery

---

## 7. Refleksion & Læring (1-2 min)

### Hvad fungerede godt?
✅ **Multi-step approach** → Brugervenlighed over en lang formular  
✅ **Type-baseret datamodel** → Skalerbar til flere brugertyper  
✅ **React Router Form handling** → Built-in progressive enhancement  
✅ **GitHub workflow** → God koordination med team  

### Hvad ville jeg gøre anderledes?
⚠️ **Bedre error recovery** → Rollback ved DB fejl efter auth  
⚠️ **Mere omfattende testing** → Automated tests (Jest, Cypress)  
⚠️ **Country code picker** → Bedre UX for phone number input  
⚠️ **Backend validation** → Duplicate client-side rules på server  
⚠️ **Loading states** → Mere feedback under API calls  

### Nøgle-læring:
> "Fra krav til drift handler ikke kun om at skrive kode, men om at forstå hele flowet: fra brugerens behov (Figma), gennem struktureret udvikling (GitHub Issues), til kvalitetssikring (code review) og endelig drift (CI/CD). Hver fase informerer den næste, og fejl identificeret i drift (som countrycode issue) lærer os om bedre kravhåndtering fremover."

---

## 8. Konklusion (30 sek)

Register-ruten demonstrerer:
- ✅ **Komplet udviklingscyklus** fra design til drift
- ✅ **Objektorienteret tilgang** med React komponenter
- ✅ **Datamodellering** med type-specifik logik
- ✅ **Kvalitetssikring** gennem test og code review
- ✅ **Samarbejde** via GitHub workflow
- ✅ **UX-fokus** med multi-step, validering og feedback

**Spørgsmål?**

---

## Appendiks: Demo Flow (Brug under præsentation)

### Live Demo Script (3-5 min):

**Step 1 - Authentication:**
1. Åbn https://jumron-web.onrender.com/register
2. Vis progressbar (25% complete)
3. Test val& Projekt Overview | 2-3 min | LineUp platform, team, min rolle, feature scope |
| 2. Krav til Analyse | 2-3 min | Figma → GitHub Issues |
| 3. Implementering | 4-5 min | Arkitektur, OOP, database, kode |
| 4. Kvalitetssikring | 2 min | Test, validation, issues |
| 5. Drift | 1-2 min | Deployment, CI/CD, versionsstyring |
| 6. Læringsmål | 2-3 min | Kobling til alle 4 kurser |
| 7. Refleksion | 1**
1. Progressbar (50% complete)
2. Vis de to options: "I am a musician" / "Not a musician"
3. Vælg "musician" → Continue

**Step 3 - Profile Details:**
1. Progressbar (75% complete)
2. Vis felter specifikt for musicians
3. Test required validation
4. Udfyld og Continue

**Step 4 - Wants/Preferences:**
1. Progressbar (100% complete)
2. Multi-select checkbox options
3. Vis "Skip for now" option
4. Submit → Redirect til /login

**Backend/Database:**
1. Åbn Supabase → Show Users table
2. Show Musician table with new entry
3. Vis relation mellem auth user og database entry

---

## Ressourcer til Præsentation

### Visuelle Materialer:
- [ ] Screenshot af Figma design (register flow)
- [ ] GitHub Project Board screenshot
- [ ] GitHub Issue eksempel (breakdown af tasks)
- [ ] Pull Request eksempel (code review)
- [ ] ER-diagram (Users → Musician/Not_A_Musician)
- [ ] Live site demo på https://jumron-web.onrender.com/register
- [ ] Supabase dashboard (database entries)

### Kode Snippets til Review:
- [ ] [register.jsx](Frontend/app/routes/register.jsx) - Full component
- [ ] [schema.sql](Database/schema.sql) - Database struktur
- [ ] [server.js](Backend/server.js) - API endpoints (POST /api/users/musician)
- [ ] [auth.js](Backend/auth.js) - JWT middleware

### Links:
- Production: https://jumron-web.onrender.com
- GitHub Repo: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web
- Project Board: https://github.com/orgs/eaaa-dob-wu-e25a/projects/13
- Issue #18: https://github.com/eaaa-dob-wu-e25a/sem-proj-jumron-web/issues/18

---

## Tidsplan (Total: ~15 min)

| Sektion | Tid | Indhold |
|---------|-----|---------|
| 1. Intro | 1 min | Feature overview, formål |
| 2. Krav til Analyse | 2-3 min | Figma → GitHub Issues |
| 3. Implementering | 5-6 min | Arkitektur, OOP, database, kode |
| 4. Kvalitetssikring | 2-3 min | Test, validation, issues |
| 5. Drift | 2 min | Deployment, CI/CD, versionsstyring |
| 6. Læringsmål | 2-3 min | Kobling til alle 4 kurser |
| 7. Refleksion | 1-2 min | Hvad fungerede, hvad ville jeg ændre |
| 8. Konklusion | 30 sek | Opsummering |
| **Q&A** | Efter præsentation | Spørgsmål fra censor/lærer |

---

## Q&A Forberedelse (20 minutter)

### Tekniske Spørgsmål

#### Q1: "Hvorfor valgte I at splitte validering mellem client og server?"
**Svar:**
"Vi implementerede validering på client-side først for bedre UX - brugeren får øjeblikkelig feedback uden at vente på server. Men vi er opmærksomme på at dette ikke er nok sikkerhed. I en produktionsklar løsning skulle vi have duplicate validering på backend for at forhindre malicious requests der bypasser frontend. Det er faktisk en af tingene jeg nævnte i 'Known Issues' - vi mangler robust backend validation."

**Teknisk detalje:**
```javascript
// Client: Øjeblikkelig feedback
if (password.length < 6) {
  errors.password = "Password must be at least 6 characters";
}

// Server (burde være implementeret):
// Samme checks for at forhindre manipulation
```

---

#### Q2: "Hvad sker der hvis Supabase Auth lykkes, men database insertion fejler?"
**Svar:**
"Det er præcis et af de problemer vi identificerede! I nuværende implementation har vi ikke en rollback mekanisme. Auth user'en bliver oprettet i Supabase, men hvis database INSERT fejler, ender vi med en 'orphan' auth user uden tilhørende profil data.

**Bedre løsning ville være:**
1. Transaction-baseret tilgang hvor begge operationer skal lykkes
2. Eller: Opret database entry først, og kun hvis det lykkes, opret auth user
3. Eller: Cleanup logic der sletter auth user hvis DB fejler

Vi fangede fejlen og viser en error message til brugeren, men cleanup sker ikke automatisk. Det er et godt eksempel på kompleksitet ved distributed systems hvor man skal tænke på failure modes."

---

#### Q3: "Hvorfor valgte I at have separate tabeller for Musician og Not_A_Musician?"
**Svar:**
"Der var flere overvejelser:

**Pro's:**
- Type-specifik data: Musicians har firstName/lastName/birthDate, mens businesses har companyName/remote
- Database normalisering: Vi sparer plads ved ikke at have null felter for felter der ikke er relevante
- Query performance: Når vi skal hente alle musicians, joiner vi bare Users → Musician
- Type safety via PostgreSQL ENUM for user_type

**Con's:**
- Mere kompleks query logic når vi skal hente 'any user'
- Duplicated felter (phone_number, location, wants, genres findes i begge)

**Alternative tilgange:**
- Single table med nullable felter (EAV model)
- JSON column for user_specific_data

Vi valgte separate tabeller fordi det gav bedre type safety og var lettere at arbejde med i starten, selvom det krævede lidt mere kode for at håndtere de to user flows i register komponenten."

---

#### Q4: "Hvordan håndterer I password sikkerhed?"
**Svar:**
"Vi bruger Supabase Auth, som håndterer password hashing og storage for os. De bruger bcrypt med høj cost factor under hood'en. Vi sender aldrig plaintext passwords til vores egen backend - det går direkte til Supabase's auth endpoint over HTTPS.

**I vores flow:**
```javascript
const { data, error } = await supabase.auth.signUp({
  email: finalData.email,
  password: finalData.password  // Supabase hasher dette
});
```

Dette betyder vi ikke selv skal bekymre os om password hashing, salt generation, eller secure storage. Supabase håndterer også email verification, password reset flows, osv.

**Hvis vi skulle bygge det selv:**
- Bcrypt med cost factor 12+
- Salt per password
- Rate limiting på login attempts
- Password complexity requirements"

---

#### Q5: "Forklar jeres choice of React Router v7 - hvorfor ikke andre solutions?"
**Svar:**
"React Router v7 har nogle features der passer godt til vores use case:

**clientAction:**
- Form handling med progressive enhancement
- Fungerer uden JavaScript (graceful degradation)
- Automatic revalidation efter mutations
- Error handling built-in

**File-based routing:**
- Tydelig struktur: routes/register.jsx mappes til /register
- Nested layouts for shared components (top-nav, bottom-nav)
- Automatic code splitting

**Alternative overvejelser:**
- **TanStack Router:** Mere type-safe, men nyere og mindre community support
- **Next.js:** Ville kræve server-side rendering setup, overkill for vores SPA needs
- **Plain React + React Hook Form:** Mere manuel setup

Vi valgte React Router fordi vi havde erfaring med det fra tidligere, og v7's Form handling gjorde validation flows meget simplere end custom state management."

---

### Proces & Samarbejde Spørgsmål

#### Q6: "Hvordan koordinerede I arbeidet når flere arbejdede på relaterede features?"
**Svar:**
"Vi havde flere strategier:

**GitHub Issues & Project Board:**
- Clear ownership - hver issue havde assigned person
- Dependencies markeret i issue description
- Status tracking (Not Started, In Progress, Done)

**Daily stand-ups:**
- Kort check-in: Hvad lavede jeg i går? Hvad laver jeg i dag? Blockers?
- Gav overblik over hvem arbejdede på hvad
- Identificerede dependencies tidligt

**Pull Request reviews:**
- Minimum 1 reviewer per PR
- For features som register der påvirkede backend API, koordinerede jeg med Jessica (som lavede backend endpoints)
- Eksempel: Jeg havde brug for POST /api/users/musician endpoint → Oprettede issue til Jessica → Hun implementerede → Jeg kunne teste integration

**Branch strategy:**
- Feature branches fra main
- Navngivning: feature/register-form, feature/auth-middleware
- Short-lived branches (merge inden for 1-2 dage) for at minimere merge conflicts

**Challenges:**
- Timing - hvis min feature var klar før backend API, måtte jeg mock data eller vente
- Vi lærte at starte med API contract først (endpoint design, request/response format) så frontend og backend kunne arbejde parallelt"

---

#### Q7: "Hvordan brugte I GitHub Issues til at strukturere arbejdet fra Figma design?"
**Svar:**
"Vi startede med Issue #18 som var vores overordnede analyse og planlægning. Her:

**1. Analyserede Figma design:**
- Identificerede alle screens/views
- Listede UI components
- Noterede user interactions

**2. Breakdowns til mindre issues:**
- Register form blev splittet i:
  - UI implementation (step 1-4)
  - Validation logic
  - API integration
  - Error handling
  - CSS styling

**3. Dependencies mapping:**
- Register krævede: Auth middleware, API endpoints, database schema
- Markerede dependencies i issue descriptions
- Prioriterede efter dependencies (database først, så backend, så frontend)

**4. Estimation:**
- Diskuterede kompleksitet
- Nogle issues blev splittet yderligere når vi indså de var for store

**Konkret eksempel:**
```
Epic: User Onboarding
├── #20: Database schema (Users, Musician, Not_A_Musician)
├── #22: Backend: POST /api/users/musician endpoint
├── #23: Backend: POST /api/users/not-a-musician endpoint
├── #25: Frontend: Multi-step form UI
├── #26: Frontend: Form validation logic
└── #27: Integration: Connect form to API
```

Dette gav os clear visibility og gjorde det nemmere at arbejde parallelt."

---

#### Q8: "Hvad lærte I af code review processen?"
**Svar:**
"Code reviews var super værdifulde. Konkrete eksempler:

**PR #149 - Register form validation:**
- Reviewer påpegede: 'Hvad hvis bruger går tilbage og ændrer userType?'
- Jeg havde ikke clearet Step 3 formData, så vi kunne ende med musician data når man valgte business
- Fixet direkte i PR'en: Reset type-specific fields ved userType change

**PR #124 - 'Copilot hell':**
- Brugte AI til at generere meget kode hurtigt
- Reviewer kommenterede: 'Dette er svært at forstå - kan du simplify?'
- Lærte at readable code > clever code
- Refactored til simplere løsning

**Generelle læringer:**
- **Defensive programming:** Reviewers spurgte 'what if' scenarios jeg ikke havde tænkt på
- **Naming:** Bedre variable/function names efter feedback
- **Error handling:** Påmindelse om edge cases
- **Performance:** Unødvendige re-renders i React opdaget

**Process forbedringer:**
- Vi kunne have brugt PR templates → Havde standardiseret hvad man skulle beskrive
- Checklist i PR description ville hjælpe (Tests kørt? Error handling? Accessibility?)"

---

### Design & UX Spørgsmål

#### Q9: "Hvorfor valgte I en multi-step form over en single long form?"
**Svar:**
"Det var en bevidst UX beslutning baseret på flere faktorer:

**UX fordele:**
1. **Cognitive load:** Brugeren ser kun 3-5 felter ad gangen vs. 12+ på én side
2. **Progress indication:** Progress bar giver følelse af fremskridt
3. **Conditional logic:** Step 3 viser forskellige felter baseret på Step 2 valg - ville være forvirrende på én side
4. **Lower abandonment:** Shorter forms per step føles mere overkommeligt
5. **Validation feedback:** Kan validere step-by-step i stedet for masse errors på én gang

**Trade-offs:**
- Flere clicks required (3-4 submits vs. 1)
- Ikke muligt at 'oversee' hele formen på én gang
- Mere kompleks state management i kode

**Research-backed:**
- Studies viser multi-step forms har højere completion rate for lange processer (8+ felter)
- Men for korte forms (2-3 felter) er single-step bedre

**Alternative vi overvejede:**
- Accordion-style (alle steps visible men collapsed)
- Wizard med 'Next' buttons men uden form submit mellem steps

Vi valgte multi-step med form submit fordi det gav klarest validation points og matchede Figma designet."

---

#### Q10: "Hvordan sikrede I accessibility i register formen?"
**Svar:**
"Vi implementerede flere accessibility features:

**Keyboard navigation:**
```jsx
<div
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      updateFormData("userType", e.target.value);
    }
  }}
  tabIndex={0}
>
```

**ARIA labels:**
```jsx
<div
  role="radio"
  aria-checked={formData.userType === "musician"}
  aria-label="I am a musician looking for collaborations"
>
```

**Form labels:**
- Alle input felter har tilhørende `<label>` med `htmlFor`
- Screen readers kan associere label med input

**Error announcements:**
- Error messages vises visuelt og er knyttet til felter
- Color contrast følger WCAG guidelines

**Focus management:**
- Tab order følger logisk flow
- Hidden inputs har `tabIndex={-1}` og `aria-hidden="true"`

**Hvad vi kunne forbedre:**
- `aria-live` regions for error announcements
- Skip links til form sections
- Proper focus trap i multi-step (fokus til første felt ved step change)
- Screen reader testing (vi testede kun keyboard navigation)

Accessibility var ikke et primært fokus i dette projekt, men vi inkluderede basics. I produktion ville vi køre gennem WCAG 2.1 checklist."

---

#### Q11: "Hvilke design-beslutninger afveg fra Figma, og hvorfor?"
**Svar:**
"Der var flere afvigelser, primært baseret på tekniske eller UX overvejelser:

**1. FirstName/LastName split:**
- **Figma:** Viste bare 'Name'
- **Implementation:** Split til firstName + lastName
- **Hvorfor:** I resten af appen vises ofte kun fornavn (fx 'Welcome, Marcus'). Ved at gemme dem separat undgår vi string splitting senere
- **Trade-off:** Mere felter for brugeren at udfylde

**2. Remote toggle for businesses:**
- **Figma:** Viste location field for alle
- **Implementation:** Toggle for remote + conditional location field
- **Hvorfor:** Nogle services er 100% remote → Location er ikke relevant
- **Benefit:** Conditional validation - location kun required hvis !remote

**3. Skip option på Step 4:**
- **Figma:** Ikke tydeligt om Step 4 var optional
- **Implementation:** Klar 'Skip for now' button
- **Hvorfor:** Wants/preferences er nice-to-have, ikke required for account creation. Lav friktion i onboarding.

**4. Error message styling:**
- **Figma:** Havde ikke detaljerede error states
- **Implementation:** Red text under felter, red borders på inputs
- **Hvorfor:** Følger web conventions og WCAG guidelines

Generelt holdt vi os tæt til Figma, men justerede hvor tekniske realiteter eller bedre UX patterns gjorde det fornuftigt."

---

### Fremtidige Forbedringer

#### Q12: "Hvis I skulle skalere dette til 100,000 brugere, hvad ville I ændre?"
**Svar:**
"Flere ting skulle addresseres for scale:

**Performance:**
1. **Rate limiting:** Forhindre spam registrations
   - Begræns til X registrations per IP per time
   - CAPTCHA efter X failed attempts

2. **Database indexing:**
   ```sql
   CREATE INDEX idx_users_email ON users(email);
   CREATE INDEX idx_musician_location ON musician(location);
   ```
   - Hurtigere lookups for email uniqueness check
   - Geospatial indexing for location-based queries

3. **Caching:**
   - Redis for session management
   - CDN for static assets

**Reliability:**
1. **Transaction handling:**
   ```javascript
   BEGIN TRANSACTION;
     -- Create auth user
     -- Insert into database
   COMMIT; -- Only if both succeed
   ```

2. **Queue-based registration:**
   - Form submit → Queue → Background processing
   - User får immediate feedback men processing sker async

3. **Monitoring:**
   - Sentry for error tracking
   - Success/failure metrics
   - Registration funnel analytics (drop-off rates per step)

**Security:**
1. **Email verification:** Mandatory før account activation
2. **Honeypot fields:** Catch bots
3. **Backend validation:** Duplicate all client-side checks
4. **SQL injection protection:** Parameterized queries (vi bruger ORM så det er handled)

**User Experience:**
1. **Save progress:** Allow users to return and complete later
2. **Social OAuth:** Google/Apple sign-in for faster onboarding
3. **Progressive profiling:** Minimum info på register, collect more over time

Det nuværende setup fungerer fint for small-scale, men disse improvements ville være critical ved højere traffic."

---

#### Q13: "Hvordan ville I teste register flow mere systematisk?"
**Svar:**
"Vores testing var primært manuel, hvilket ikke er sustainable. En bedre strategi:

**1. Unit Tests (Jest + React Testing Library):**
```javascript
describe('Register Validation', () => {
  it('should show error for invalid email', () => {
    render(<Register />);
    fireEvent.change(screen.getByLabelText('Email'), {
      target: { value: 'notanemail' }
    });
    fireEvent.submit(screen.getByRole('button', { name: /continue/i }));
    
    expect(screen.getByText(/email is invalid/i)).toBeInTheDocument();
  });
  
  it('should show error when passwords dont match', () => {
    // ... test implementation
  });
});
```

**2. Integration Tests (Cypress):**
```javascript
describe('Registration Flow', () => {
  it('should complete full musician registration', () => {
    cy.visit('/register');
    
    // Step 1
    cy.get('[name="email"]').type('test@example.com');
    cy.get('[name="password"]').type('password123');
    cy.get('[name="repeatPassword"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    // Step 2
    cy.contains('I am a musician').click();
    cy.get('button[type="submit"]').click();
    
    // Step 3
    cy.get('[name="firstName"]').type('John');
    // ... continue through flow
    
    // Assert redirect to login
    cy.url().should('include', '/login');
  });
});
```

**3. E2E Tests:**
- Test med rigtig database (test environment)
- Verify Supabase auth user creation
- Verify database entries exist

**4. Accessibility Tests:**
```javascript
import { axe } from 'jest-axe';

it('should have no accessibility violations', async () => {
  const { container } = render(<Register />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

**5. Visual Regression:**
- Percy/Chromatic screenshots
- Catch unintended UI changes

**Current state:** Vi testede manuelt, hvilket fungerede for projekt scope, men ikke scalable eller repeatable. Automated tests ville give confidence ved refactoring og catch regressions tidligt."

---

### Sikkerhed & Compliance

#### Q14: "Hvordan håndterer I GDPR compliance i registration flow?"
**Svar:**
"Det er et rigtig godt spørgsmål. Vi har ikke fully implementeret GDPR compliance, men er opmærksomme på kravene:

**Hvad vi burde have:**
1. **Explicit consent:**
   - Checkbox for terms & privacy policy (ikke pre-checked)
   - Link til privacy policy der forklarer data usage
   - Særskilt consent for marketing emails

2. **Data minimization:**
   - Vi samler kun nødvendig data (name, email, location)
   - Wants/preferences er optional
   - Men: birthDate for musicians - er det nødvendigt? Kunne være age range i stedet

3. **Right to erasure:**
   - User skal kunne slette deres account
   - Cascade delete i database: `ON DELETE CASCADE`
   - Men: Hvad med user's posts/comments? Anonymize vs. delete

4. **Data portability:**
   - User skal kunne eksportere deres data
   - JSON export endpoint: GET /api/users/me/export

5. **Privacy by design:**
   - Encrypt sensitive data at rest
   - Supabase håndterer database encryption
   - HTTPS for data in transit

**I register flow specifikt:**
```jsx
<div className="consent-section">
  <input type="checkbox" name="gdprConsent" required />
  <label>
    I agree to the <Link to="/privacy">Privacy Policy</Link> and 
    <Link to="/terms">Terms of Service</Link>
  </label>
</div>
```

Dette er et område hvor vi ville have brug for legal counsel i en rigtig produkt launch. GDPR compliance er komplekst og kræver både tekniske og policy-mæssige tiltag."

---

#### Q15: "Hvilke security vulnerabilities ser du i den nuværende implementation?"
**Svar:**
"Jeg har identificeret flere potentielle sårbarheder:

**1. Client-side validation only:**
- **Problem:** Kan bypasses ved at modificere requests
- **Fix:** Duplicate validation på backend

**2. No rate limiting:**
- **Problem:** Spam registrations, brute force
- **Fix:** Express-rate-limit middleware
```javascript
const rateLimit = require('express-rate-limit');
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5 // limit each IP to 5 requests per windowMs
});
app.post('/api/users/*', registerLimiter, handler);
```

**3. No CAPTCHA:**
- **Problem:** Bot registrations
- **Fix:** reCAPTCHA v3 eller hCaptcha

**4. Email enumeration:**
- **Problem:** Error message 'Email already exists' fortæller attacker hvilke emails er registreret
- **Fix:** Generic message 'Registration failed' + log actual reason server-side

**5. Password strength:**
- **Current:** Kun length check (6+ chars)
- **Better:** Complexity requirements (uppercase, lowercase, number, special char)
- **Best:** zxcvbn library for realistic strength estimation

**6. No email verification:**
- **Problem:** Fake email registrations
- **Fix:** Supabase email verification flow (vi har det, men ikke enforced)

**7. SQL Injection (teoretisk):**
- Vi bruger parameterized queries via Supabase client, så vi er beskyttet
- Men hvis vi skrev raw SQL: `WHERE email = '${email}'` ville være vulnerable

**8. XSS (Cross-Site Scripting):**
- React escaper output automatisk
- Men hvis vi render bruger input med `dangerouslySetInnerHTML`, ville være vulnerable

**9. Session management:**
- JWT tokens i localStorage → vulnerable til XSS
- **Better:** httpOnly cookies for tokens

De fleste af disse er mitigated af at bruge Supabase og React's defaults, men i custom implementation skal man være opmærksom på dem."

---

### Læring & Refleksion

#### Q16: "Hvad var den største tekniske udfordring i register implementationen?"
**Svar:**
"Den største udfordring var **state management på tværs af multiple steps med conditional logic**.

**Konkret problem:**
- Step 3 viser forskellige felter baseret på Step 2 valg (musician vs. business)
- Hvis bruger går tilbage og ændrer userType, skal vi:
  1. Bevare fælles data (email, password fra Step 1)
  2. Clear type-specific data (firstName hvis skifter til business)
  3. Validere korrekt på næste submit

**Min første implementation:**
```javascript
// Naiv tilgang - beholdt alt data
const [formData, setFormData] = useState({
  email: "", password: "",
  firstName: "", lastName: "", // musician
  companyName: "", remote: false // business
});
```

**Problem:** Når musician går videre til Step 3, men så går tilbage og vælger business i Step 2, havde jeg stadig firstName/lastName i state. Ved submit til backend, sendte jeg både musician OG business felter.

**Solution:**
```javascript
const updateFormData = (field, value) => {
  setFormData((prev) => {
    // If changing userType, clear type-specific fields
    if (field === "userType") {
      return {
        ...prev,
        userType: value,
        // Clear musician fields
        firstName: "", lastName: "", birthDate: "",
        // Clear business fields
        companyName: "", remote: false
      };
    }
    return { ...prev, [field]: value };
  });
};
```

**Anden challenge:** React Router's clientAction returnerer data, som trigger re-render, men jeg skulle synkronisere mellem:
- Local component state (formData)
- Action data (validation errors)
- URL state (hvilket step vi er på)

Dette lærte mig meget om React state management og hvordan man tænker i data flow ved komplekse forms."

---

#### Q17: "Hvordan matchede dette projekt dine forventninger fra starten?"
**Svar:**
"Interessant spørgsmål! Der var både forventede og overraskende elementer:

**Matchede forventninger:**
- Teknisk kompleksitet af multi-step form var som forventet
- GitHub workflow fungerede godt
- React/Node.js stack var bekendt

**Overskred forventninger (positivt):**
- **Code review value:** Lærte MER af reviews end jeg forventede
- **Figma → Code gap:** Designet ser simpelt ud, men implementationen har mange edge cases der ikke er designet
- **Integration complexity:** Auth + Database + Frontend koordination var mere complex end forventet

**Underskred forventninger (udfordringer):**
- **Testing:** Vi fik ikke implementeret automated tests som planlagt - time constraints
- **Error handling:** Realised hvor mange edge cases der er (auth fails, DB fails, network fails, user goes back, etc.)

**Største læring:**
> 'Software development er ikke bare at skrive kode der virker én gang. Det er at håndtere alle de ting der kan gå galt, designtænke edge cases, og bygge noget maintainable.'

**Personlig udvikling:**
- Bedre til at breake down komplekse features i små tasks
- Bedre forståelse for distributed systems (auth service + DB + frontend)
- Mere opmærksom på sikkerhed og edge cases

Overordnet var det et rigtig godt learning projekt fordi det rørte ved alle faserne: krav, design, implementation, test, deployment."

---

#### Q18: "Hvilke kompetencer fra de 4 kurser følte du mest/mindst forberedt på?"
**Svar:**
**Mest forberedt:**

**1. Webprogrammering (10 ECTS):**
- React/JavaScript from tidligere kurser
- Component-baseret arkitektur gjorde sense
- Følte komfortabel med at implementere UI

**2. Udviklingsmiljøer (7 ECTS):**
- Git basics kendte jeg
- VS Code setup var straightforward
- GitHub workflow var nyt men intuitivt

**Mindst forberedt:**

**1. Brugeroplevelser (5 ECTS):**
- Havde ikke dyb erfaring med UX research
- Multi-step vs. single-step beslutning var baseret på intuition mere end data
- Accessibility var nyt område - lærte meget om ARIA labels

**2. Web App drift (3 ECTS):**
- CI/CD var teoretisk kendt men ikke praktisk erfaring
- Deployment til Render var første gang
- Environment variables og production configs var nyt

**Gaps:**
- **Testing:** Automated testing var theoretical knowledge, praktisk implementation ville have været værdifuldt
- **Security:** Basic concepts ok, men deep security practices mangler
- **Performance optimization:** Ikke dækket i dybden

**Hvordan jeg kompenserede:**
- Research under udvikling (MDN docs, React docs)
- Spurgte teammedlemmer om erfaring
- Trial-and-error med deployment
- AI assistance til at forstå best practices

Dette projekt viste at selvom man har teoretisk viden, er praktisk application helt anderledes. Man lærer mest af at faktisk bygge noget og møde de konkrete problemer."

---

#### Q19: "Hvis du skulle mentorere en ny studerende på dette projekt, hvad ville være dine top 3 råd?"
**Svar:**
**1. Start med datamodellen:**
```
Før du skriver UI kode, tegn database schema.
Forstå relationships, foreign keys, data types.
Det former hvordan din UI struktur skal være.
```

Jeg startede med UI og måtte refactor da jeg indså at min database struktur ikke supportede min UI logic. Start med data, byg UI ovenpå.

**2. Write code for humans, not computers:**
```javascript
// Dårligt
const h = (d) => { return d.ut === 'm' ? d.fn : d.cn; }

// Godt
const getUserDisplayName = (userData) => {
  return userData.userType === 'musician' 
    ? userData.firstName 
    : userData.companyName;
}
```

Din kode bliver læst 10x flere gange end den skrives. Code reviews lærte mig at readable code er 100x mere værdifuldt end clever code.

**3. Break it down, ship often:**
```
Stor feature (Register) →
  └─ Small issues (Step 1 UI, Step 2 validation, etc.) →
      └─ Daily commits →
          └─ PRs every 1-2 days
```

Min første instinkt var at bygge hele register feature færdig før PR. BAD IDEA. Når det tog 2 uger, var PR'en 1000+ lines og impossible at reviewe. I stedet:
- Ship Step 1 UI → PR
- Ship Step 2 UI → PR  
- Ship validation → PR
- Ship API integration → PR

Smaller PRs = Better reviews = Faster feedback = Less refactoring.

**Bonus tip: Ask for help early**
Don't spend 3 hours på et problem før du spørger. Efter 30 min stuck, ask. Teammedlem kan ofte spot issue in 2 minutes. Collaborating > struggling alone."

---

#### Q20: "Beskriv en konkret situation hvor du måtte håndtere en kompleks udviklingssituation."
**Svar:**
"Konkret situation: **Håndtering af userType switch når bruger går tilbage mellem steps**

**Situationen:**
Dag 3 af development, jeg havde Step 1-3 implementeret. Testede happy path: Virker! Men så testede jeg:
1. Udfyld Step 1 (email/password) ✓
2. Vælg 'Musician' i Step 2 ✓
3. Udfyld musician felter i Step 3 ✓
4. Gå TILBAGE til Step 2
5. Skift til 'Business' 
6. Step 3 viser nu business felter ✓
7. Submit form...

**BUG:** Backend fik både `firstName: "John"` OG `companyName: "Acme Inc"` fordi jeg ikke clearede musician data når bruger skiftede til business.

**Kompleksiteten:**
- React state holdt AL formData
- ClientAction fik state via hidden inputs
- Validation logik skulle vide hvilke felter var relevant
- Backend endpoint skulle parse correct fields

**Min tilgang til løsning:**

**Step 1: Reproducér problemet systematisk**
```javascript
console.log('Submitting with data:', formData);
// Output: { userType: 'business', firstName: 'John', companyName: 'Acme' }
// ^ PROBLEM IDENTIFIED
```

**Step 2: Brainstorm solutions**
Option A: Clear all data ved step change (men mister email/password!)
Option B: Conditional clear - kun type-specific fields
Option C: Separate state objects per step
Option D: Track 'dirty' state og warn user ved skip back

**Step 3: Prototype løsning (Option B)**
```javascript
const updateFormData = (field, value) => {
  if (field === "userType") {
    // Clear previous type-specific data
    setFormData(prev => ({
      ...prev,
      userType: value,
      // Clear musician
      firstName: "", lastName: "", birthDate: "",
      // Clear business  
      companyName: "", remote: false
    }));
  }
};
```

**Step 4: Test edge cases**
- Musician → Business → Musician (data correct?)
- Back og forward multiple times
- Skip steps (går direkte fra 1 til 3)

**Step 5: Code review**
Showed til teammedlem: 'Ser denne løsning fornuftig ud?'
Feedback: 'Hvad hvis vi tilføjer en tredje userType?' 
→ Realiserede min løsning ikke skalerer

**Step 6: Refactor til scalable løsning**
```javascript
const TYPE_SPECIFIC_FIELDS = {
  musician: ['firstName', 'lastName', 'birthDate'],
  not_a_musician: ['companyName', 'remote']
};

const clearTypeSpecificFields = (formData, exceptType) => {
  const fieldsToKeep = TYPE_SPECIFIC_FIELDS[exceptType] || [];
  const allTypeFields = Object.values(TYPE_SPECIFIC_FIELDS).flat();
  const fieldsToClear = allTypeFields.filter(f => !fieldsToKeep.includes(f));
  
  const clearedData = {...formData};
  fieldsToClear.forEach(field => clearedData[field] = "");
  return clearedData;
};
```

**Læring:**
- Always test unhappy paths
- State management i React kræver omtanke
- Scalable solutions > quick fixes
- Code review catches issues du ikke ser selv

Denne situation viste mig hvor vigtigt det er at håndtere komplekse user flows systematisk - ikke bare happy path testing."

---

## Ekstra Forberedelse

### Husk at have klar:
- [ ] Laptop med koden åben (register.jsx, schema.sql, server.js)
- [ ] Browser tabs: Deployed site, GitHub repo, Supabase dashboard
- [ ] Backup: Screenshots hvis internet fejler
- [ ] Notesapp med code snippets til copy-paste hvis du skal vise kode

### Strategi under Q&A:
1. **Lyt fuldt til spørgsmålet** - tag ikke for tidligt ord i munden
2. **Pause 2 sekunder** - tænk før du svarer
3. **Strukturér svaret:** "Der er to/tre dele til dette spørgsmål..."
4. **Vær ærlig om begrænsninger:** "Det nåede vi ikke, men jeg ville have..."
5. **Vis refleksion:** "Set i bakspejlet ville jeg have..."
6. **Brug konkrete eksempler** - vis kode, vis flows
7. **Hvis du ikke ved svaret:** "Det er et godt spørgsmål. Min umiddelbare tanke er X, men jeg ville have researchet Y for at give et bedre svar."

### Kropsproget:
- Øjenkontakt med spørger
- Rolig/confident tone (selvom du er nervøs)
- Smil når relevant
- Brug hænder til at gestikulere når du forklarer flow

Held og lykke! 🚀
