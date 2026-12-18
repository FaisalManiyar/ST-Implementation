# Implementation Studio | V7 development brief
**Date:** December 4, 2026  
**Next working session:** Monday, December 7, 2026  
**Status:** Requirements captured; implementation pending. Keep V6.5 as the baseline.

## Founder direction: less is more
Make the site visually attractive, concise, and progressively detailed. Customers should discover services through simple clicks instead of scrolling through a full catalog, prices, and technical questions on the homepage. Use ServiceTitan's official website as inspiration for information hierarchy, benefit-led content, dedicated feature pages, repeated calls to action, and separate pricing. Do not copy its branding, claims, or proprietary artwork.

## 1. Homepage
- Preserve Implementation Studio branding, the supplied Gemini black-hole hero video, existing five themes, header-only theme dropdown, and clean lower-page layout unless otherwise approved.
- Keep a short hero headline, concise supporting text, and clear primary actions: Explore Services / I Know What I Need and Evaluate My ServiceTitan.
- Keep Book a Call available in the header and at relevant decision points.
- Replace the long homepage service catalog with short, visually engaging service previews, clear benefits, and Learn More links.
- No visible prices, detailed package tables, full technical questionnaires, or inline checkout/onboarding forms on the homepage.
- Use generous whitespace, meaningful illustrations, restrained motion, and consistent responsive styling.

## 2. Service and purchase navigation
Homepage > Services overview > Dedicated module page > Packages and pricing > Package details > Build plan > Review > Onboarding > Order request / approved payment.

Each module page should introduce the business problem, outcomes, a small set of service areas, visual explanations, and relevant CTAs. Packages and pricing appear only after the customer deliberately opens the packages view. Each package has a Read More action for inclusions, scope quantities, exclusions, prerequisites, expected deliverables, and high-level delivery sequence. Keep internal click-by-click configuration procedures private. Do not activate real charging until approved prices and merchant setup are ready.

Major modules retained: Foundation & Administration; Communications; Scheduling & Dispatch; Pricebook; Accounting; Purchasing & Inventory; Marketing; Reporting & Analytics. Field Operations & Field Pro remain excluded from the public catalog per the earlier decision. Preserve standalone add-ons and automation services.

## 3. Evaluation experience: menu, then sections
Evaluation landing page > Select one or more module categories > Open a module's section menu > Answer short, friendly questions by section > Review findings > Submit / book a specialist call.

Retain approximately 15–20 customer-facing questions per module, grouped into manageable sections. Suggested initial design: 4 sections x 4 questions (16 questions), with progress, Back/Next, save and resume, and Not sure / Not applicable choices. No long unstructured questionnaire. Keep the specialist technical audit and configuration playbook separate from the public self-check. The result is preliminary, not a verified technical health score.

Example Pricebook sections: Organization & item structure; Costs & pricing; Technician usability & estimates; Financial accuracy & ongoing maintenance.
Example Accounting sections: Accounting setup & integration; Invoicing & payments; Exports & reconciliation; Financial reporting & controls.
Proposed menus for remaining modules:
- Foundation: business structure; users & access; job setup; data & integrations.
- Communications: calls; booking; chat/notifications; communication visibility.
- Scheduling & Dispatch: capacity; technician availability & skills; zones & assignments; appointment execution.
- Purchasing & Inventory: vendors & POs; receiving; warehouse/truck stock; inventory accuracy.
- Marketing: campaigns; attribution & integrations; reputation & listings; performance reporting.
- Reporting & Analytics: KPI definitions; dashboard usability; data accuracy; access & report delivery.
These section names are draft design proposals, not a replacement for existing approved technical playbooks.

## 4. Conversion and calls to action
- Persistent or easily accessible Book a Call action in the header, plus relevant CTAs on service, evaluation, package, and journey pages.
- Use contextual actions such as Learn More, View Packages, Start Health Check, and Speak to a Specialist.
- Introduce a tasteful dismissible promotional popup or slide-in, inspired by the online booking promotion the founder saw on ServiceTitan. Example original copy: “Not sure where to start? Find out which areas of your ServiceTitan setup need attention.” Actions: Start a Health Check / Book a Call.
- Avoid showing the popup during forms or checkout, do not repeatedly interrupt the visitor, and remember dismissal. Do not invent contact information or imply appointments are confirmed until scheduling is connected.

## 5. Visually engaging customer journeys
Use the same fictional contractor, Summit Comfort HVAC (12 technicians, 2 locations, Pricebook and Accounting needs), to demonstrate the two paths in a dedicated page. Show start/end, decision points, role ownership, milestone icons, progress, and a shared delivery path. Desktop side-by-side, mobile stacked.

Journey A: Explore services > Choose Pricebook & Accounting packages > Review and submit plan > Scope approval > Agreement/payment when enabled > Onboarding > Implementation > Validation and handover.
Journey B: Explore evaluation menu > Complete sectioned self-checks > Request discovery call > Authorized specialist audit > Recommendations and quote > Agreement/payment when enabled > Onboarding > Implementation > Validation and handover.
Use an illustrative customer example, not a real customer testimonial. Keep downloadable summaries optional, not the final business outcome.

## 6. Protect existing functionality
Preserve service selection, cart, add-ons, assessment answers, onboarding, call requests, local server endpoints, and local order storage. Central email, live scheduling, secure production storage, and payment activation are still pending. The internal specialist audit must ultimately be access-controlled rather than merely hidden from navigation. No customer data or credentials in public GitHub files.

## 7. Monday implementation order
1. Agree the page hierarchy and navigation flow.
2. Redesign the homepage with minimal content and consistent CTAs.
3. Build one full Pricebook module page, its package view, and deep-detail page as the reusable template.
4. Build one section-based Pricebook customer evaluation and verify progress/back/resume.
5. Apply the patterns to the remaining seven modules.
6. Redesign the comparative dummy-client journeys and contextual promotional popup.
7. Test desktop/mobile navigation, all five themes, cart, assessment progress, and existing backend endpoints. Package updated local source for user review.

## Reference review
- ServiceTitan homepage: https://www.servicetitan.com/ — benefit-led sections, product previews, prominent demo/contact actions.
- ServiceTitan features: https://www.servicetitan.com/features — grouped features and deeper exploration.
- ServiceTitan Pricebook Pro: https://www.servicetitan.com/features/pro/pricebook — feature-specific benefits, request-information CTA, FAQs, and final demo CTA.
- ServiceTitan pricing: https://www.servicetitan.com/get-pricing — separate package comparison and request-pricing actions.
The exact dynamic popup described by the founder was not independently verified in the accessible page text. The proposed popup is an original design inspired by that reported experience.

## Open decisions
- Exact default theme and final hero approval.
- Final approved package prices and quantities.
- CTA wording and popup offer.
- Business email, calendar integration, merchant provider, and production hosting/security.

No website source changes or live deployment were made during this planning session.
