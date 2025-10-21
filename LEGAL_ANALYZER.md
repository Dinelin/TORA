# AI Legal Analyzer - Uzbekistan Law

## Overview
The AI Legal Assistant can analyze incidents and identify legal violations under Uzbekistan legislation. It provides specific article citations, explanations, and practical next steps.

## Capabilities

### 1. Incident Analysis
When a user describes an incident (not just asks a question), the AI will:
- Detect if it's describing an actual incident
- Identify which laws were potentially violated
- Cite specific articles from Uzbekistan legislation
- Explain why it's a violation
- Provide practical next steps and legal remedies

### 2. Detected Violations

#### Unlawful Detention (УПК статья 221)
**Triggers:** Detention without stated reasons
**Articles:** Criminal Procedure Code Article 221
**Response:** Explains grounds for lawful detention, rights violated

#### Exceeding Detention Period (УПК статья 226)
**Triggers:** Mentions of detention over 72 hours without court order
**Articles:** Criminal Procedure Code Article 226
**Response:** Constitutional violation, habeas corpus rights

#### Denial of Legal Counsel (Конституция статья 26, УПК статья 48)
**Triggers:** Police refused lawyer access
**Articles:** Constitution Article 26, Criminal Procedure Code Article 48
**Response:** Constitutional right to lawyer from moment of detention

#### Unlawful Search of Residence (УПК статья 183)
**Triggers:** Home search without warrant
**Articles:** Criminal Procedure Code Article 183
**Response:** Court warrant requirements, emergency exceptions

#### Search Without Witnesses (УПК статья 184)
**Triggers:** Search conducted without понятые (witnesses)
**Articles:** Criminal Procedure Code Article 184
**Response:** Procedural violation, evidence inadmissibility

#### Torture and Ill-Treatment (Конституция статья 25, УК статья 235)
**Triggers:** Physical abuse, beating, torture
**Articles:** Constitution Article 25, Criminal Code Article 235
**Response:** Criminal offense, medical documentation requirements

#### Coerced Confession (Конституция статья 26, УПК статья 18)
**Triggers:** Forced to confess or sign documents
**Articles:** Constitution Article 26, Criminal Procedure Code Article 18
**Response:** Protection against self-incrimination, evidence exclusion

#### Denial of Family Notification (УПК статья 226)
**Triggers:** Refused phone call to family
**Articles:** Criminal Procedure Code Article 226
**Response:** Right to notify relatives of detention

## Example Interactions

### Example 1: Unlawful Detention
**User:** "Police detained me yesterday without telling me why"

**AI Response:**
```
⚖️ LEGAL ANALYSIS

Based on your description, the following violations may have occurred:

1. Unlawful Detention / Noqonuniy hibsga olish / Незаконное задержание
   📋 УПК РУз статья 221

   Police can only detain with legal grounds specified in Article 221.
   They must inform you immediately of the reason for detention.

   УПК статья 221: задержание допускается только при наличии
   оснований, указанных в законе...

🔍 RECOMMENDED NEXT STEPS:
1. Document exact time, date, and location
2. Get names and badge numbers of officers
3. File complaint with Prosecutor's Office
4. Consider civil claim for unlawful detention

⚠️ IMPORTANT:
• Contact lawyer: +998-71-233-XX-XX
• File with Prokuratura
• Document everything
• Preserve evidence
```

### Example 2: Denied Lawyer
**User:** "Police refused to let me call a lawyer when I was detained"

**AI analyzes and cites:** Constitution Article 26, УПК Article 48, explains right to counsel from moment of detention, provides next steps.

### Example 3: Illegal Search
**User:** "Police searched my apartment without showing me any warrant"

**AI analyzes and cites:** УПК Article 183, explains court warrant requirement, exceptions, procedural requirements.

## Technical Implementation

### Detection Logic
The legal analyzer uses keyword detection and pattern matching to:
1. Identify if message describes an incident vs. asking a question
2. Match incident details to specific legal violations
3. Retrieve relevant article citations
4. Generate multilingual response (English, Uzbek, Russian)

### Supported Languages
- English
- Uzbek (O'zbekcha)
- Russian (Русский)

Responses are automatically provided in all three languages with proper article citations.

## Legal Disclaimer
This AI provides legal information only and does not constitute legal advice. Users are always directed to:
- Consult with qualified attorney
- Contact O'zbekiston Advokatlar Palatasi
- File complaints with Prosecutor's Office
- Document everything properly
- Seek immediate help in emergencies

## Database Integration
Future enhancement: Store analyzed incidents in Supabase `incident_reports` table with:
- Detected violations
- Article citations
- Recommended actions
- Follow-up status
