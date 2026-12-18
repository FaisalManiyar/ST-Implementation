// Public service catalog; all amounts are illustrative, not approved.
window.ST_CATALOG={
  "brand": "Implementation Studio",
  "priceNote": "Illustrative prices. Final fees depend on approved scope and competitor research.",
  "modules": [
    {
      "id": "foundation",
      "name": "Foundation & Administration",
      "category": "Core System",
      "price": 450,
      "icon": "◈",
      "desc": "Company structure, business units, access and operational settings.",
      "includes": [
        "Business unit and location review",
        "User permissions baseline",
        "Job type and configuration review"
      ],
      "steps": [
        "Evaluate existing configuration",
        "Confirm organization map",
        "Configure approved settings",
        "Test access and workflows",
        "Document and sign off"
      ],
      "deliverables": [
        "Approved organization map: company locations, business units and divisions",
        "Role-and-permission matrix for approved office and administrative users",
        "Configured job-type baseline and core operational settings",
        "Configuration log, representative test results and admin handover notes"
      ],
      "scopeNote": "Scope excludes user licensing, historical customer-data cleanup and unapproved changes to company structure.",
      "headline": "Build a stronger system foundation.",
      "benefit": "A clear company structure, consistent job setup and appropriate access give every team a reliable starting point.",
      "sectionNames": [
        "Company structure",
        "Roles & permissions",
        "Job configuration",
        "Governance"
      ],
      "limit": "One tenant, one location, one business unit and up to 10 users.",
      "related": [
        "user",
        "form",
        "training"
      ]
    },
    {
      "id": "communications",
      "name": "Communications",
      "category": "Customer Experience",
      "price": 650,
      "icon": "✦",
      "desc": "Calls, booking and chat system configuration only; no outsourced support.",
      "includes": [
        "Call number and campaign configuration",
        "Booking settings review",
        "Chat notifications and alerts"
      ],
      "steps": [
        "Review existing calls, booking and chat settings",
        "Confirm supported features and permissions",
        "Configure approved call and booking settings",
        "Set chat notifications and alerts only",
        "Run system tests and hand over"
      ],
      "deliverables": [
        "Phone/tracking number inventory and approved routing configuration",
        "Booking settings summary with sample customer booking scenarios",
        "Chat notification and alert preferences configured where supported",
        "Test results for call attribution, booking capture and alert delivery"
      ],
      "scopeNote": "Configuration only. No live call answering, customer chat staffing, spam review or emergency dispatch services.",
      "headline": "Make every customer touchpoint count.",
      "benefit": "Configure calls, booking and chat so enquiries connect to the right records and teams.",
      "sectionNames": [
        "Calls & attribution",
        "Booking configuration",
        "Chat notifications",
        "Communication visibility"
      ],
      "limit": "Up to 3 tracking numbers, one agreed routing flow, up to 10 booking job types and one supported chat configuration.",
      "related": [
        "webscheduler",
        "alerts",
        "tracking",
        "template",
        "autonotify"
      ]
    },
    {
      "id": "scheduling",
      "name": "Scheduling & Dispatch",
      "category": "Operations",
      "price": 750,
      "icon": "▦",
      "desc": "Schedules, capacity, service zones and technician dispatch rules.",
      "includes": [
        "Capacity and technician setup",
        "Business unit and job duration checks",
        "Dispatch workflow tests"
      ],
      "steps": [
        "Assess existing scheduling",
        "Confirm rules and exceptions",
        "Configure capacity and zones",
        "Test booking and dispatch scenarios",
        "Sign off"
      ],
      "deliverables": [
        "Approved technician skills, zones, shifts and scheduling-capacity map",
        "Configured duration/arrival-window settings for agreed job types",
        "Booking-to-dispatch scenario checklist with exception results",
        "Dispatcher handover notes and agreed escalation ownership"
      ],
      "scopeNote": "Does not include ongoing dispatcher staffing, route planning operations or scheduling guarantees.",
      "headline": "Make every appointment easier to manage.",
      "benefit": "Align capacity, technician availability and dispatch settings to your day-to-day operation.",
      "sectionNames": [
        "Capacity planning",
        "Technician availability",
        "Zones & assignments",
        "Dispatch workflows"
      ],
      "limit": "Up to 10 technicians and 3 zones, with agreed job-duration and capacity rules.",
      "related": [
        "schedulerpro",
        "webscheduler",
        "form",
        "autonotify"
      ]
    },
    {
      "id": "pricebook",
      "name": "Pricebook Implementation",
      "category": "Operations",
      "price": 1200,
      "icon": "▤",
      "desc": "Organize and validate categories, services, materials, equipment and pricing.",
      "includes": [
        "Category and item architecture",
        "Approved cost and pricing setup",
        "Mobile visibility and transaction testing"
      ],
      "steps": [
        "Audit and export existing pricebook",
        "Clean and approve source items",
        "Map categories and financial requirements",
        "Configure services, materials and equipment",
        "Test mobile, estimates and invoices",
        "Obtain owner approval"
      ],
      "deliverables": [
        "Approved category and item structure across services, materials and equipment",
        "Normalized item sample with approved descriptions, costs and selling prices",
        "Configured member pricing/visibility where supported and licensed",
        "Mobile estimate and invoice test evidence; change log and admin guide"
      ],
      "scopeNote": "Bulk item volume, migration, cost validation and financial mappings depend on the agreed item limits and client approvals.",
      "headline": "A pricebook your team can trust.",
      "benefit": "Make it easier to find services, present consistent estimates and maintain approved prices and costs.",
      "sectionNames": [
        "Categories & items",
        "Costs & pricing",
        "Technician experience",
        "Transaction validation"
      ],
      "limit": "Up to 100 items and 10 categories; agreed sample estimate and invoice testing.",
      "related": [
        "priceupdate",
        "membership",
        "training"
      ]
    },
    {
      "id": "accounting",
      "name": "Accounting",
      "category": "Finance",
      "price": 950,
      "icon": "◎",
      "desc": "Approved financial configurations, integration review and reconciliation.",
      "includes": [
        "Chart and account mapping review",
        "Approved financial configuration",
        "Sample export and reconciliation"
      ],
      "steps": [
        "Review existing accounting architecture",
        "Obtain controller-approved mappings",
        "Configure supported financial settings",
        "Reconcile sample transactions",
        "Sign off with finance owner"
      ],
      "deliverables": [
        "Documented chart-of-accounts and business-unit mapping requirements",
        "Controller-approved revenue, payment, tax and account mapping configuration",
        "Test transaction export with documented exception/reconciliation result",
        "Finance-owner handover notes and approval register"
      ],
      "scopeNote": "Accounting policies, journal decisions, tax advice and bookkeeping remain the client finance team’s responsibility.",
      "headline": "Connect your operations and financials.",
      "benefit": "Build a consistent foundation for invoices, payments, exports and financial reconciliation.",
      "sectionNames": [
        "Financial setup",
        "Invoices & payments",
        "Exports & reconciliation",
        "Reporting & controls"
      ],
      "limit": "One legal entity, one supported connection and up to 20 mapping lines.",
      "related": [
        "report",
        "training"
      ]
    },
    {
      "id": "purchasing",
      "name": "Purchasing & Inventory",
      "category": "Finance",
      "price": 850,
      "icon": "▥",
      "desc": "Vendors, purchase orders, stock locations and inventory workflows.",
      "includes": [
        "Vendor and PO review",
        "Warehouse and truck setup",
        "Receiving workflow tests"
      ],
      "steps": [
        "Audit vendors and stock locations",
        "Approve purchasing workflows",
        "Configure permissions and inventory rules",
        "Test PO through receipt",
        "Sign off"
      ],
      "deliverables": [
        "Approved vendors, purchase-order permission settings and stock locations",
        "Defined purchase-order, receiving, return and adjustment workflow",
        "Representative job-linked PO and warehouse/truck stock test cases",
        "Inventory governance, exception log and staff handover"
      ],
      "scopeNote": "Inventory balances, vendor integrations and valuation decisions require source-data verification and separate finance approval.",
      "headline": "Bring clarity to purchasing and stock.",
      "benefit": "Organize vendors, purchase orders, receiving and stock locations into a consistent workflow.",
      "sectionNames": [
        "Vendors & POs",
        "Receiving",
        "Warehouse & truck stock",
        "Inventory accuracy"
      ],
      "limit": "Up to 2 stock locations, 20 vendors and 50 material records.",
      "related": [
        "form",
        "report",
        "autonotify"
      ]
    },
    {
      "id": "marketing",
      "name": "Marketing",
      "category": "Growth",
      "price": 850,
      "icon": "✳",
      "desc": "Campaign configuration, attribution, Marketing Pro capabilities, reputation and reporting.",
      "includes": [
        "Campaign creation, mapping, tracking numbers and lead attribution",
        "Supported Marketing Pro campaign and audience setup",
        "Review requests, business listings and approval-based review-response rules (when licensed)",
        "Marketing reporting and performance dashboards"
      ],
      "steps": [
        "Audit campaign names, sources and historical attribution",
        "Approve the campaign taxonomy and reporting definitions",
        "Configure supported campaign, notification, audience and reputation settings",
        "Validate lead-to-job campaign assignment and supported integrations",
        "Test review workflows with approved response policies",
        "Reconcile performance reports and obtain sign-off"
      ],
      "deliverables": [
        "Approved campaign taxonomy and source-to-phone number mapping",
        "Configured eligible Marketing Pro campaigns, audience and attribution settings",
        "Reputation/listing/review automation settings where licensed and approved",
        "Validated lead-to-booking-to-revenue dashboard and reporting definitions"
      ],
      "scopeNote": "Paid ad management, copywriting, social monitoring and all marketing outcome guarantees are excluded unless contracted separately.",
      "headline": "Make your marketing measurable.",
      "benefit": "Connect campaign setup, attribution, reputation and reporting to the outcomes your business cares about.",
      "sectionNames": [
        "Campaign management",
        "Attribution & integrations",
        "Reputation & listings",
        "Performance insights"
      ],
      "limit": "Up to 2 campaigns, agreed tracking-number attribution and one dashboard. Licensed extensions scoped separately.",
      "related": [
        "marketingintegration",
        "tracking",
        "autoreview",
        "autofollow",
        "listings",
        "reputation",
        "automembership"
      ]
    },
    {
      "id": "reporting",
      "name": "Reporting & Analytics",
      "category": "Growth",
      "price": 650,
      "icon": "◫",
      "desc": "Validated KPIs, reports, dashboards and management adoption.",
      "includes": [
        "Metric definitions",
        "Three example reports",
        "Management dashboard review"
      ],
      "steps": [
        "Define source-of-truth metrics",
        "Audit existing reports",
        "Build approved outputs",
        "Reconcile against job samples",
        "Train report owners"
      ],
      "deliverables": [
        "Signed KPI dictionary, filters, inclusion/exclusion definitions and ownership",
        "Configured reports and management dashboard within the approved quantity",
        "Sample data reconciliation against jobs, invoices or memberships",
        "Manager training and report-maintenance guide"
      ],
      "scopeNote": "Advanced BI development, external data warehouses and custom API pipelines are separate scoped services.",
      "headline": "Turn your data into better decisions.",
      "benefit": "Build trusted reports, useful dashboards and agreed definitions that your managers can act on.",
      "sectionNames": [
        "KPI definitions",
        "Dashboards",
        "Data accuracy",
        "Access & delivery"
      ],
      "limit": "Up to 3 reports and one management dashboard.",
      "related": [
        "report",
        "training",
        "autonotify"
      ]
    }
  ],
  "addons": [
    {
      "id": "webscheduler",
      "name": "Web Scheduler setup",
      "price": 250,
      "unit": "setup",
      "desc": "Configure a supported web scheduler for an agreed booking entry point.",
      "prereq": "Approved booking rules, scheduler access and eligible subscription.",
      "deliverable": "Configured booking entry point and sample booking test."
    },
    {
      "id": "schedulerpro",
      "name": "Scheduling Pro modification",
      "price": 175,
      "unit": "change",
      "desc": "Modify an existing Scheduling Pro configuration.",
      "prereq": "Existing licensed configuration and approved change.",
      "deliverable": "Change log and representative scheduling test."
    },
    {
      "id": "membership",
      "name": "Membership plan configuration",
      "price": 225,
      "unit": "plan",
      "desc": "Create or update an agreed membership plan.",
      "prereq": "Approved benefits, terms, pricing and billing rules.",
      "deliverable": "Configured plan and sample enrollment test."
    },
    {
      "id": "alerts",
      "name": "Chat notification / alert setup",
      "price": 85,
      "unit": "configuration",
      "desc": "Configure supported chat notifications and alerts.",
      "prereq": "Enabled chat feature and approved users/preferences.",
      "deliverable": "Notification preferences and delivery test."
    },
    {
      "id": "marketingintegration",
      "name": "Supported marketing integration",
      "price": 300,
      "unit": "integration",
      "desc": "Connect one supported marketing integration.",
      "prereq": "Licensed integration and authorized access.",
      "deliverable": "Connection and attribution test."
    },
    {
      "id": "tracking",
      "name": "Tracking number mapping",
      "price": 95,
      "unit": "number",
      "desc": "Map a tracking number to an approved campaign.",
      "prereq": "Number ownership and campaign mapping.",
      "deliverable": "Mapped number and attribution test."
    },
    {
      "id": "report",
      "name": "Custom report",
      "price": 175,
      "unit": "report",
      "desc": "Configure a report using agreed KPI definitions.",
      "prereq": "Data access and approved report requirements.",
      "deliverable": "One report and sample reconciliation."
    },
    {
      "id": "form",
      "name": "Field form configuration",
      "price": 125,
      "unit": "form",
      "desc": "Configure one supported field form.",
      "prereq": "Approved questions, visibility and workflow.",
      "deliverable": "Configured form and sample completion test."
    },
    {
      "id": "priceupdate",
      "name": "Pricebook item updates",
      "price": 120,
      "unit": "batch",
      "desc": "Update an agreed batch of pricebook records.",
      "prereq": "Approved item list, prices and costs.",
      "deliverable": "Updated batch, change log and sample validation."
    },
    {
      "id": "user",
      "name": "User / role adjustments",
      "price": 75,
      "unit": "batch",
      "desc": "Adjust an agreed batch of user roles and permissions.",
      "prereq": "Authorized user list and access approval.",
      "deliverable": "Updated roles and access test."
    },
    {
      "id": "template",
      "name": "Customer notification template",
      "price": 85,
      "unit": "template",
      "desc": "Configure one supported customer communication template.",
      "prereq": "Approved content and eligible channel.",
      "deliverable": "Template and sample delivery check."
    },
    {
      "id": "training",
      "name": "Additional training session",
      "price": 175,
      "unit": "session",
      "desc": "Deliver an additional focused training session.",
      "prereq": "Agreed topic, attendees and environment.",
      "deliverable": "Session and handover notes."
    },
    {
      "id": "autonotify",
      "name": "Workflow alert automation",
      "price": 180,
      "unit": "rule",
      "desc": "Configure one supported workflow alert rule.",
      "prereq": "Approved trigger, recipients and exceptions.",
      "deliverable": "Rule and trigger/exception test."
    },
    {
      "id": "automembership",
      "name": "Membership notification automation",
      "price": 225,
      "unit": "workflow",
      "desc": "Configure one supported membership notification workflow.",
      "prereq": "Approved membership rules and message content.",
      "deliverable": "Workflow and sample event test."
    },
    {
      "id": "autoreview",
      "name": "Supported review-request automation",
      "price": 240,
      "unit": "workflow",
      "desc": "Configure a supported review-request workflow.",
      "prereq": "Licensed reputation features and approved templates.",
      "deliverable": "Configured request rules and test."
    },
    {
      "id": "autofollow",
      "name": "Supported follow-up automation",
      "price": 275,
      "unit": "workflow",
      "desc": "Configure one supported follow-up automation.",
      "prereq": "Eligible feature, trigger and consent policy.",
      "deliverable": "Workflow and sample trigger test."
    },
    {
      "id": "listings",
      "name": "Marketing Pro listings configuration",
      "price": 260,
      "unit": "location",
      "desc": "Configure Marketing Pro listings for one location.",
      "prereq": "Licensed feature and verified business data.",
      "deliverable": "Configured listing settings and verification notes."
    },
    {
      "id": "reputation",
      "name": "Reputation auto-response rules (approved)",
      "price": 225,
      "unit": "rule set",
      "desc": "Configure approved supported review auto-response rules.",
      "prereq": "Eligible reputation feature and approved responses; sensitive complaints handled manually.",
      "deliverable": "Approved rules, safeguards and test results."
    }
  ]
};
window.ST_SELF_QUESTIONS={"foundation": ["Are company locations and business units easy to distinguish?", "Do employees have access to only the tools they need?", "Are inactive user accounts reviewed regularly?", "Are your job types consistently named and used?", "Do employees know which business unit to select?", "Are company and location details up to date?", "Do you have a designated ServiceTitan administrator?", "Are customer and location records mostly free of duplicates?", "Do you have clear procedures for changing system settings?", "Can new employees get the right permissions promptly?", "Do your office and field teams follow the same job workflow?", "Can you identify who made important settings changes?", "Are your active subscriptions and features documented?", "Do you review configuration after business changes?", "Are key operating procedures documented?", "Would your team say the current setup is easy to use?"], "communications": ["Are inbound calls consistently associated with the right campaign?", "Do tracking numbers have clear owners and purposes?", "Can your team identify the source of most incoming calls?", "Are call-routing settings periodically tested?", "Are your job types used consistently during booking?", "Do bookings appear in the correct business unit?", "Are expected booking confirmations configured?", "Are appointment questions clear to your customers?", "Do staff have the right permissions for booking tools?", "Are supported chat features configured for your team?", "Do staff receive the chat alerts they need?", "Are obsolete notifications disabled?", "Are customer-facing message templates reviewed?", "Do call and booking outcomes appear in your reporting?", "Are configuration changes tested before full use?", "Are the current communication tools meeting your needs?"], "scheduling": ["Do technicians have accurate schedules and shifts?", "Does capacity generally match your available staff?", "Are service zones current?", "Are booking durations realistic for each job type?", "Do dispatchers know which technicians have special skills?", "Are business-unit assignments accurate?", "Do customers receive clear arrival information?", "Are unavailable slots prevented from being offered?", "Can your team easily reschedule an appointment?", "Are cancellations recorded consistently?", "Are non-job events included in availability?", "Do technicians see correct assignments?", "Are unassigned jobs regularly reviewed?", "Is your dispatch board organized for daily work?", "Do you measure booking and dispatch efficiency?", "Is scheduling consistent across locations?"], "pricebook": ["Can technicians quickly find the services they need?", "Are your service descriptions clear to customers?", "Are outdated or duplicate services uncommon?", "Are material costs reasonably current?", "Are equipment costs reviewed regularly?", "Do estimates generally show the correct selling price?", "Are member discounts applied consistently?", "Are taxes and fees reviewed by your finance team?", "Are commonly needed materials linked to services?", "Are categories organized logically?", "Can the right business units see the right items?", "Do you have someone who approves pricebook changes?", "Are item updates tested before release?", "Do you know when the pricebook was last fully reviewed?", "Do invoice totals match approved estimate rules?", "Do technicians trust the pricebook information?"], "accounting": ["Do accounting exports run as expected?", "Are finance owners comfortable with account mappings?", "Can you reconcile sample invoices with accounting records?", "Are failed exports reviewed promptly?", "Are payment types configured consistently?", "Do you review unapplied payments?", "Are refunds and credits handled consistently?", "Are tax rules approved by a qualified finance owner?", "Can you distinguish revenue by appropriate business unit?", "Are cost mappings reviewed when the pricebook changes?", "Is the accounting integration owner clearly assigned?", "Are accounting permissions restricted appropriately?", "Do reports reconcile within agreed tolerances?", "Are export exceptions documented and resolved?", "Is your financial close process reliable?", "Would your finance team trust the current setup?"], "purchasing": ["Are vendors listed accurately and without unnecessary duplicates?", "Do technicians and office staff know when to create a PO?", "Are PO approvals clear?", "Are job-linked purchases recorded consistently?", "Do received quantities usually match purchase orders?", "Are partial receipts handled consistently?", "Are warehouse locations defined?", "Are truck stock locations accurate?", "Are transfers between locations recorded?", "Are stock adjustments reviewed?", "Are critical inventory items easy to find?", "Are vendor costs updated appropriately?", "Are open purchase orders reviewed regularly?", "Are purchasing permissions appropriate?", "Can your team trace a purchased material to a job?", "Is your purchasing process documented?"], "marketing": ["Are campaigns consistently named and categorized?", "Are active tracking numbers mapped to the right campaigns?", "Can you tell which campaigns produce booked jobs?", "Are advertising costs entered or imported reliably?", "Are leads from your website attributed consistently?", "Are booked and completed job metrics distinguished?", "Can you review campaign revenue against costs?", "Are old or duplicate campaigns cleaned up?", "Do you have approved customer messaging templates?", "Are available Marketing Pro features used as intended?", "Are customer audiences defined and reviewed?", "Are review requests configured appropriately?", "Are online business listings monitored if licensed?", "Are response rules approved before automation?", "Are marketing integrations routinely checked?", "Does leadership trust the marketing dashboard?"], "reporting": ["Does leadership agree on KPI definitions?", "Can you find the reports you need easily?", "Are dashboard data sources understood?", "Do reports use consistent date filters?", "Are business-unit filters correct?", "Can you reconcile revenue with sample transactions?", "Are important reports free of duplicates?", "Do report permissions match responsibilities?", "Are scheduled reports reaching the correct people?", "Are booking conversion metrics understood?", "Are technician metrics defined clearly?", "Are membership reports interpreted consistently?", "Are marketing metrics reviewed for attribution gaps?", "Do dashboards show actionable measures?", "Are report discrepancies documented and investigated?", "Do managers trust these reports for decisions?"]};
window.ST_SELF_SECTIONS={"foundation": [{"name": "Business structure", "indices": [0, 4, 5, 13]}, {"name": "Users & access", "indices": [1, 2, 6, 9]}, {"name": "Job setup", "indices": [3, 10, 14, 15]}, {"name": "Data & governance", "indices": [7, 8, 11, 12]}], "communications": [{"name": "Calls & attribution", "indices": [0, 1, 2, 3]}, {"name": "Booking configuration", "indices": [4, 5, 6, 7]}, {"name": "Chat notifications", "indices": [8, 9, 10, 11]}, {"name": "Communication visibility", "indices": [12, 13, 14, 15]}], "scheduling": [{"name": "Capacity planning", "indices": [1, 3, 7, 10]}, {"name": "Technician availability", "indices": [0, 4, 5, 11]}, {"name": "Zones & assignments", "indices": [2, 6, 12, 13]}, {"name": "Dispatch workflows", "indices": [8, 9, 14, 15]}], "pricebook": [{"name": "Organization & items", "indices": [1, 2, 8, 9]}, {"name": "Costs & pricing", "indices": [3, 4, 5, 6]}, {"name": "Technician usability", "indices": [0, 10, 12, 15]}, {"name": "Accuracy & maintenance", "indices": [7, 11, 13, 14]}], "accounting": [{"name": "Financial setup", "indices": [1, 7, 9, 10]}, {"name": "Invoices & payments", "indices": [4, 5, 6, 8]}, {"name": "Exports & reconciliation", "indices": [0, 2, 3, 13]}, {"name": "Reporting & controls", "indices": [11, 12, 14, 15]}], "purchasing": [{"name": "Vendors & POs", "indices": [0, 1, 2, 3]}, {"name": "Receiving", "indices": [4, 5, 12, 14]}, {"name": "Warehouse & truck stock", "indices": [6, 7, 8, 10]}, {"name": "Inventory accuracy", "indices": [9, 11, 13, 15]}], "marketing": [{"name": "Campaign management", "indices": [0, 7, 8, 10]}, {"name": "Attribution & integrations", "indices": [1, 4, 9, 14]}, {"name": "Reputation & listings", "indices": [11, 12, 13, 15]}, {"name": "Performance insights", "indices": [2, 3, 5, 6]}], "reporting": [{"name": "KPI definitions", "indices": [0, 3, 4, 9]}, {"name": "Dashboards", "indices": [1, 2, 10, 13]}, {"name": "Data accuracy", "indices": [5, 11, 12, 14]}, {"name": "Access & delivery", "indices": [6, 7, 8, 15]}]};
