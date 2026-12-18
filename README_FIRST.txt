IMPLEMENTATION STUDIO V7.1 - APPROVED DESIGN REFINEMENT
=====================================================
This is a local development release, not a public production deployment.

UPDATE THE EXISTING V7 (recommended)
1. Stop the current Python server with Ctrl+C.
2. Extract this ZIP. Open the Implementation_Studio_V7_1 folder.
3. Back up your current site folder. Copy the CONTENTS of the new site folder into your existing C:\ImplementationStudio\Implementation_Studio_V7\site folder. Choose Replace the files in the destination.
4. Do not replace the existing private folder or database. The backend and price files are unchanged from V7. Your browser-saved cart and evaluations are retained when you use the same localhost origin.
5. In PowerShell run:
   python "C:\ImplementationStudio\Implementation_Studio_V7\server.py"
   Alternatively, double-click the existing start_site_windows.bat file.
6. Open http://localhost:8000 and press Ctrl+F5.

FRESH INSTALL / SEPARATE COPY
Extract the entire project folder anywhere and double-click start_site_windows.bat. The supplied server binds to localhost by default. This ZIP contains no request database, customer records or credentials. If you need to transfer historical request records, back up the original database first and do not overwrite a newer database.

WHAT CHANGED
- All 58 public pages use the new shared header and full footer.
- Solutions and Resources use a compact plus/minus indicator instead of a down arrow.
- The visible caption under the laptop has been removed. The approved artwork and orbital animation remain unchanged.
- The homepage retains the original content and adds a two-path entry section, a Pricebook evaluation preview, and an insights section. No homepage pricing.
- Blog landing page and three original draft articles: Pricebook, Accounting and online booking.
- About Us page: purpose, approach, principles and service coverage. No invented team biographies, credentials or performance claims.
- Blog content and About Us copy are proposed editorial material for approval before public launch.

PRESERVED FROM V7
- Eight major modules, 26 package detail pages, 128 customer questions in 8 categorized assessments, plan builder, onboarding, request and call pages, five themes, local backend and price data.
- All customer-facing module details, internal playbooks, cart and assessment code remain unchanged.
- No live email, calendar booking or card payment integration has been enabled.

EDITING
- site/styles.css: original design plus V7.1 refinement rules at the end.
- site/index.html, blog.html, blog-*.html, about.html: new and expanded content.
- All other public HTML pages have only shared navigation/footer updates (resources.html also links to the blog).
- site/catalog.js and private/prices.json: price and catalog data (unchanged; prices are illustrative).
- server.py: existing local request backend (unchanged).
- preview/: current rendered screenshots; internal/: specialist material; do not publish private or internal folders.

VALIDATION
All 58 pages rendered in an isolated Chromium preview. Checked 13 homepage viewport widths, mobile navigation, five themes, dropdown open/close, cart selection and a complete 16-question assessment. Checked every local link and compared backend, artwork, catalog and core JS files byte-for-byte against V7. The HTTP server served the updated homepage. Direct browser navigation to localhost was blocked by environment policy; final integrated review is on your computer.

Before public launch, approve new editorial copy, add business-specific privacy and service terms, confirm ownership and pricing, configure secure hosting, and test email/calendar/payment integrations. See PRIVATE_SETUP.md.
