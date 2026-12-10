# PhishNet — Design Notes

**Name:** Victor D. Hugo  
**Section:** IDA2  
**Project:** Human Computer Interaction Final Project

## 1. Target Audience

PhishNet is designed mainly for young Filipino internet users, especially students and young workers who regularly use social media, messaging apps, and online services. Parents and other family members can also use the website. The content assumes that visitors may know how to use common apps but may not be familiar with privacy settings, phishing tactics, or account security.

The lessons use familiar situations and plain language so visitors can understand the advice without needing a technical background.

## 2. Persuasive Goal and Elements

**Persuasive goal:** Encourage visitors to take practical steps to protect their personal information, recognize possible scams, and respond safely when something goes wrong.

The website focuses on benefits visitors can use in everyday online activity: keeping accounts safer, thinking before sharing, and knowing where to ask for help.

Persuasive elements used in the site include:

- **Clear benefit-led message:** The homepage explains that visitors can learn to spot scams, secure accounts, and post with more confidence.
- **Action-oriented calls to action:** Links and buttons such as “Start learning,” “Check my settings,” and “Learn to spot scams” guide visitors to relevant lessons.
- **Checklists and step-by-step instructions:** The site provides warning signs, a five-question posting checklist, a passphrase guide, privacy-setting steps, and steps to take after a scam.
- **Relevant examples:** The sample scam message on the Spot the Scam page helps visitors practice identifying urgency, suspicious links, and requests for one-time passwords.

These elements encourage useful action without relying on threats, fake countdowns, exaggerated promises, or pressure.

## 3. Accessibility Findings Using POUR

### Perceivable
Images that communicate information use descriptive alternative text. The homepage video has a text transcript, and the privacy statistics chart has a written description and a table containing the data. These alternatives help visitors who cannot see or hear the original media access its information.

### Operable
The site includes visible keyboard-focus styling through `:focus-visible`, and navigation links are available across the pages. This supports visitors who use a keyboard instead of a mouse. The site also includes hover styling, but important navigation and information should remain available without hover.

### Understandable
The content uses short explanations, descriptive headings, familiar examples, and step-by-step instructions. The Get Help form includes labels, hints, and validation messages so visitors can understand what information is requested and how to correct an input.

### Robust
The pages use semantic HTML elements such as headings, navigation landmarks, lists, tables, labels, and form controls. Accessible names and attributes are also used in relevant places, including labels for form fields and `aria-current="page"` for the active navigation link. These structures help browsers and assistive technologies interpret the content.

## 4. Design Trade-offs

1. **Short lessons instead of long technical explanations:** The website prioritizes quick, readable advice for visitors who may not have a technical background. The trade-off is that some topics are simplified and visitors who want deeper technical information may need to consult the linked sources.

2. **Consistent shared navigation instead of a different layout on every page:** Reusing the same navigation, colors, and page structure makes the site easier to learn and move around. The trade-off is that pages have a similar visual pattern even when their content differs.

## 5. Ethical Consideration

The website discusses scams and privacy without blaming people who have been targeted. The examples are presented for learning and are not real messages from a bank or service. Advice is written to encourage careful checking rather than panic.

PhishNet does not claim to be an official reporting service. The report form is a demonstration and does not send or save submitted information. The Get Help page advises visitors to verify contact details through official channels because phone numbers and procedures can change. Visitors should avoid sharing passwords, one-time passwords, or unnecessary personal details.

## 6. Credits

The research and reference links are listed on the website's **About and Sources** page. The main sources credited there include:

- Kemp / DataReportal — *Digital 2026: The Philippines*.
- National Privacy Commission — information about the reported Facebook data breach, privacy complaints, and responsible sharing.
- ABS-CBN News and Manila Bulletin — reporting on the CICC 1326 anti-scam hotline and warnings about fake CICC social media pages.
- Government of Canada / Get Cyber Safe — phishing and multi-factor authentication videos.
- Own Your Online — phishing education video.

The website also includes the locally stored **Pixelify Sans** font files. The accompanying `fonts/OFL.txt` file contains the font's license information. Other site typography uses the system font stack specified in the stylesheet.

For full titles, publication dates, and source links, refer to `pages/about.html`.
