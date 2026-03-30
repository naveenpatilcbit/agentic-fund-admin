const panel = document.getElementById("assistant-panel");
const assistantEyebrow = document.getElementById("assistant-eyebrow");
const assistantTitle = document.getElementById("assistant-title");
const closePanelButton = document.getElementById("close-panel");
const uploadInput = document.getElementById("statement-upload");
const chatThread = document.getElementById("chat-thread");
const uploadCard = document.getElementById("upload-card");
const uploadLabelTitle = document.getElementById("upload-label-title");
const uploadLabelCopy = document.getElementById("upload-label-copy");
const agentActionCard = document.getElementById("agent-action-card");
const agentActionTitle = document.getElementById("agent-action-title");
const agentActionCopy = document.getElementById("agent-action-copy");
const agentSecondaryAction = document.getElementById("agent-secondary-action");
const agentPrimaryAction = document.getElementById("agent-primary-action");
const confirmCard = document.getElementById("confirm-card");
const confirmTitleText = document.getElementById("confirm-title-text");
const confirmLaterButton = document.getElementById("confirm-later");
const confirmReconcileButton = document.getElementById("confirm-reconcile");
const artifactCard = document.getElementById("artifact-card");
const artifactTitle = document.getElementById("artifact-title");
const artifactCopy = document.getElementById("artifact-copy");
const artifactGrid = document.getElementById("artifact-grid");
const artifactSecondaryAction = document.getElementById("artifact-secondary-action");
const artifactPrimaryAction = document.getElementById("artifact-primary-action");

const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll(".nav-item[data-view-target]");
const viewButtons = document.querySelectorAll("[data-view-target]");
const agentTriggers = document.querySelectorAll("[data-open-agent]");
const backToOverview = document.getElementById("back-to-overview");

const taskItemPrimary = document.getElementById("task-item-primary");
const taskItemStatus = document.getElementById("task-item-status");
const taskCountBadge = document.getElementById("task-count-badge");
const sidebarTaskCount = document.getElementById("sidebar-task-count");
const sidebarExceptionCount = document.getElementById("sidebar-exception-count");

const stageExtractionCard = document.getElementById("stage-extraction-card");
const stageReconciliationCard = document.getElementById("stage-reconciliation-card");
const stageExtractionStatus = document.getElementById("stage-extraction-status");
const stageReconciliationStatus = document.getElementById("stage-reconciliation-status");

const extractionStage = document.getElementById("extraction-stage");
const reconciliationStage = document.getElementById("reconciliation-stage");
const extractionStatus = document.getElementById("extraction-status");
const extractionResults = document.getElementById("extraction-results");
const timelineValidate = document.getElementById("timeline-validate");
const timelineParse = document.getElementById("timeline-parse");
const timelineNormalize = document.getElementById("timeline-normalize");

const summaryFile = document.getElementById("summary-file");
const summaryTotalTransactions = document.getElementById("summary-total-transactions");
const summaryCredits = document.getElementById("summary-credits");
const summaryDebits = document.getElementById("summary-debits");

const reviewExtractionLaterButton = document.getElementById("review-extraction-later");
const proceedToReconciliationButton = document.getElementById("proceed-to-reconciliation");

const reconciliationStatus = document.getElementById("reconciliation-status");
const consentState = document.getElementById("consent-state");
const summaryMatched = document.getElementById("summary-matched");
const summaryReview = document.getElementById("summary-review");
const summaryReviewedCount = document.getElementById("summary-reviewed-count");
const summaryReviewedCopy = document.getElementById("summary-reviewed-copy");

const transactionList = document.getElementById("transaction-list");
const transactionReviewBadge = document.getElementById("transaction-review-badge");
const transactionSearch = document.getElementById("transaction-search");
const stateFilterTabs = document.querySelectorAll(".state-filter-tab");
const reviewProgressLabel = document.getElementById("review-progress-label");
const reviewProgressFill = document.getElementById("review-progress-fill");
const selectedTransactionTitle = document.getElementById("selected-transaction-title");
const selectedTransactionState = document.getElementById("selected-transaction-state");
const previousTransactionButton = document.getElementById("previous-transaction");
const nextTransactionButton = document.getElementById("next-transaction");
const transactionMeta = document.getElementById("transaction-meta");
const citationList = document.getElementById("citation-list");
const candidateList = document.getElementById("candidate-list");
const confirmCandidateMatchButton = document.getElementById("confirm-candidate-match");
const markUnmatchedButton = document.getElementById("mark-unmatched");
const manualEventType = document.getElementById("manual-event-type");
const manualEventTarget = document.getElementById("manual-event-target");
const manualNote = document.getElementById("manual-note");
const proposeManualMatchButton = document.getElementById("propose-manual-match");
const saveTransactionDraftButton = document.getElementById("save-transaction-draft");
const transactionReviewDecision = document.getElementById("transaction-review-decision");
const transactionOverrideAmount = document.getElementById("transaction-override-amount");
const transactionEditorNote = document.getElementById("transaction-editor-note");
const approveTransactionReviewButton = document.getElementById("approve-transaction-review");

let introMessageShown = false;
let extractedFileName = "March Bank Statement - SVB Operating 0219";
let selectedTransactionId = "txn-1";
let selectedCandidateId = null;
let transactionSearchQuery = "";
let activeStateFilter = "all";
let currentAgentId = "bank_reconciliation";
let currentArtifactMode = "";
let uploadedTemplateName = "Northstar_Client_OnePager_Template.pptx";
let uploadedFundDocumentName = "Northstar_Fund_II_PPM.pdf";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
};

const createCitation = (title, text, source) => ({
  title,
  text,
  source
});

const createGeneratedTransactions = () => {
  const seeded = [
    {
      id: "txn-1",
      label: "Credit 14 Mar 2026",
      amount: "+$1.00M",
      description: "Horizon Ridge Capital Contribution",
      status: "Suggested match",
      statusClass: "info",
      date: "14 Mar 2026",
      bankAmount: "$1,000,000",
      direction: "Credit",
      account: "SVB Operating 0219",
      reviewState: "unreviewed",
      reviewDecision: "Needs review",
      overrideAmount: "",
      reviewerNote: "",
      citations: [
        createCitation(
          "Bank statement row 18",
          "Horizon Ridge Capital Contribution / Value date 14 Mar 2026 / Credit 1,000,000",
          "March_SVB_0219.csv"
        ),
        createCitation(
          "Import trace",
          "Parsed from uploaded bank statement during extraction step.",
          "Extraction job #EXT-2026-03-14"
        )
      ],
      candidates: [
        {
          id: "cand-1a",
          title: "Horizon Ridge LP - March capital call receipt",
          amount: "$1,420,000 expected",
          confidence: "Partial match",
          reason: "Short by $420K, but partner name and narration align.",
          meta: "Capital Call Receipt",
          citations: [
            createCitation(
              "Capital call notice CC-2026-03-018",
              "Partner Horizon Ridge LP / March call amount 1,420,000",
              "System event"
            )
          ]
        },
        {
          id: "cand-1b",
          title: "Horizon Ridge LP - Partial receipt",
          amount: "$1,000,000 expected",
          confidence: "Possible",
          reason: "Can be manually posted as a partial receipt if reviewer agrees.",
          meta: "Receipt proposal",
          citations: [
            createCitation(
              "Open receipt proposal",
              "No posted receipt exists yet for the partial bank amount.",
              "System suggestion"
            )
          ]
        }
      ]
    },
    {
      id: "txn-2",
      label: "Debit 15 Mar 2026",
      amount: "-$1.35M",
      description: "Aurora Stack wire",
      status: "Suggested match",
      statusClass: "info",
      date: "15 Mar 2026",
      bankAmount: "$1,350,000",
      direction: "Debit",
      account: "SVB Operating 0219",
      reviewState: "unreviewed",
      reviewDecision: "Needs review",
      overrideAmount: "",
      reviewerNote: "",
      citations: [
        createCitation(
          "Bank statement row 19",
          "Aurora Stack wire / Debit 1,350,000 / Ref OUT-8814",
          "March_SVB_0219.csv"
        )
      ],
      candidates: [
        {
          id: "cand-2a",
          title: "Aurora Stack - Convertible note funding",
          amount: "$1,350,000 expected",
          confidence: "High confidence",
          reason: "Exact amount, date, and wire description match.",
          meta: "Investment Wire",
          citations: [
            createCitation(
              "Investment event INV-2026-031",
              "Aurora Stack convertible note funding approved for 1,350,000",
              "System event"
            )
          ]
        }
      ]
    },
    {
      id: "txn-3",
      label: "Credit 18 Mar 2026",
      amount: "+$9.8K",
      description: "SVB miscellaneous credit",
      status: "No confident match",
      statusClass: "warning",
      date: "18 Mar 2026",
      bankAmount: "$9,800",
      direction: "Credit",
      account: "SVB Operating 0219",
      reviewState: "unreviewed",
      reviewDecision: "Needs review",
      overrideAmount: "",
      reviewerNote: "",
      citations: [
        createCitation(
          "Bank statement row 27",
          "SVB miscellaneous credit / Credit 9,800",
          "March_SVB_0219.csv"
        )
      ],
      candidates: []
    },
    {
      id: "txn-4",
      label: "Credit 20 Mar 2026",
      amount: "+$2.60M",
      description: "Cedar Peak incoming transfer",
      status: "Combined receipt",
      statusClass: "warning",
      date: "20 Mar 2026",
      bankAmount: "$2,600,000",
      direction: "Credit",
      account: "SVB Operating 0219",
      reviewState: "unreviewed",
      reviewDecision: "Needs review",
      overrideAmount: "",
      reviewerNote: "",
      citations: [
        createCitation(
          "Bank statement row 31",
          "Cedar Peak incoming transfer / Credit 2,600,000",
          "March_SVB_0219.csv"
        )
      ],
      candidates: [
        {
          id: "cand-4a",
          title: "Cedar Peak LP - March notice A",
          amount: "$1,400,000 expected",
          confidence: "Grouped",
          reason: "Looks like part one of a combined receipt.",
          meta: "Capital Call Receipt",
          citations: [
            createCitation(
              "Capital call notice CC-2026-03-024A",
              "March capital call allocation 1,400,000",
              "System event"
            )
          ]
        },
        {
          id: "cand-4b",
          title: "Cedar Peak LP - March notice B",
          amount: "$1,200,000 expected",
          confidence: "Grouped",
          reason: "Looks like part two of a combined receipt.",
          meta: "Capital Call Receipt",
          citations: [
            createCitation(
              "Capital call notice CC-2026-03-024B",
              "March capital call allocation 1,200,000",
              "System event"
            )
          ]
        }
      ]
    }
  ];

  const templates = [
    { prefix: "Blue Summit capital contribution", direction: "Credit", category: "Capital Call Receipt", amount: 1850000 },
    { prefix: "Lattice Bio dividend", direction: "Credit", category: "Income Credit", amount: 420000 },
    { prefix: "Harbor Legal vendor payment", direction: "Debit", category: "Expense Payment", amount: 92000 },
    { prefix: "Northstar management fee", direction: "Debit", category: "Expense Payment", amount: 1800000 },
    { prefix: "Helio Robotics funding wire", direction: "Debit", category: "Investment Wire", amount: 850000 },
    { prefix: "Orchid Harbor contribution", direction: "Credit", category: "Capital Call Receipt", amount: 980000 }
  ];

  for (let index = 5; index <= 142; index += 1) {
    const template = templates[(index - 5) % templates.length];
    const isWarning = index % 6 === 0;
    const isCombined = index % 11 === 0;
    const day = String(((index - 1) % 28) + 1).padStart(2, "0");
    const date = `${day} Mar 2026`;
    const amountValue = template.amount + ((index % 5) * 1000);
    const directionLabel = template.direction === "Credit" ? "+" : "-";
    const bankAmount = formatCurrency(amountValue);
    const description = `${template.prefix} ${String(index).padStart(3, "0")}`;

    const item = {
      id: `txn-${index}`,
      label: `${template.direction} ${date}`,
      amount: `${directionLabel}${bankAmount}`,
      description,
      status: isCombined
        ? "Combined receipt"
        : isWarning
          ? "No confident match"
          : "Suggested match",
      statusClass: isCombined || isWarning ? "warning" : "info",
      date,
      bankAmount,
      direction: template.direction,
      account: "SVB Operating 0219",
      reviewState: "unreviewed",
      reviewDecision: "Needs review",
      overrideAmount: "",
      reviewerNote: "",
      citations: [
        createCitation(
          `Bank statement row ${index + 20}`,
          `${description} / ${template.direction} / ${bankAmount}`,
          "March_SVB_0219.csv"
        ),
        createCitation(
          "Extraction trace",
          `Normalized during extraction using description and amount parsing rules for row ${index + 20}.`,
          "Extraction job #EXT-2026-03-14"
        )
      ],
      candidates: []
    };

    if (isCombined) {
      item.candidates = [
        {
          id: `cand-${index}-a`,
          title: `${template.prefix} allocation A`,
          amount: formatCurrency(Math.round(amountValue * 0.55)),
          confidence: "Grouped",
          reason: "First part of a likely combined transaction.",
          meta: template.category,
          citations: [
            createCitation(
              `System event EVT-${index}-A`,
              `Grouped system event for ${template.prefix}, allocation A.`,
              "System event"
            )
          ]
        },
        {
          id: `cand-${index}-b`,
          title: `${template.prefix} allocation B`,
          amount: formatCurrency(amountValue - Math.round(amountValue * 0.55)),
          confidence: "Grouped",
          reason: "Second part of a likely combined transaction.",
          meta: template.category,
          citations: [
            createCitation(
              `System event EVT-${index}-B`,
              `Grouped system event for ${template.prefix}, allocation B.`,
              "System event"
            )
          ]
        }
      ];
    } else if (!isWarning) {
      item.candidates = [
        {
          id: `cand-${index}-a`,
          title: `${template.prefix} matched event`,
          amount: `${bankAmount} expected`,
          confidence: "High confidence",
          reason: "Exact amount and description similarity produced a strong match.",
          meta: template.category,
          citations: [
            createCitation(
              `System event EVT-${index}`,
              `${template.category} recorded for ${bankAmount} on ${date}.`,
              "System event"
            )
          ]
        }
      ];
    }

    seeded.push(item);
  }

  return seeded;
};

const transactionReviewItems = createGeneratedTransactions();

const renderArtifactGrid = (items) => {
  artifactGrid.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "artifact-row";
    row.innerHTML = `
      <span>${item.label}</span>
      <strong>${item.value}</strong>
    `;
    artifactGrid.appendChild(row);
  });
};

const showArtifactCard = ({
  title,
  copy,
  items,
  secondaryLabel,
  primaryLabel,
  mode
}) => {
  artifactTitle.textContent = title;
  artifactCopy.textContent = copy;
  artifactSecondaryAction.textContent = secondaryLabel;
  artifactPrimaryAction.textContent = primaryLabel;
  currentArtifactMode = mode;
  renderArtifactGrid(items);
  artifactCard.classList.remove("hidden");
};

const showOnePagerMappingPreview = () => {
  showArtifactCard({
    title: "Mapped template sections",
    copy:
      "I matched the uploaded client template to the latest fund and portfolio data before generating the draft.",
    items: [
      { label: "Template file", value: uploadedTemplateName },
      { label: "Fund header", value: "Northstar Ventures Fund II · 2021 Vintage · USD" },
      { label: "Core metrics", value: "$420.0M committed · $318.6M called · $31.8M cash" },
      { label: "Portfolio block", value: "12 active companies · Aurora Stack · Lattice Bio · ApexCloud" },
      { label: "Performance block", value: "TVPI 1.42x · DPI 0.36x · 1 KPI follow-up pending" }
    ],
    secondaryLabel: "Review sources",
    primaryLabel: "Generate first draft",
    mode: "one_pager_mapped"
  });
};

const showOnePagerDraftPreview = () => {
  showArtifactCard({
    title: "Draft one-pager ready",
    copy:
      "The first draft preserves the client layout and fills each section with current fund data. Nothing is finalized until you approve export.",
    items: [
      { label: "Output", value: "Northstar_OnePager_Draft_v1.pptx" },
      { label: "Template preserved", value: "1 page · 8 content blocks filled" },
      { label: "Highlighted items", value: "Capital deployment, top holdings, KPI callouts, cash posture" },
      { label: "LLM note", value: "One KPI callout kept amber because ApexCloud March KPIs are still missing" },
      { label: "Approval status", value: "Draft only · Awaiting user export approval" }
    ],
    secondaryLabel: "Review mapped data",
    primaryLabel: "Download PPT draft",
    mode: "one_pager_generated"
  });
};

const showFundSetupExtractionPreview = () => {
  showArtifactCard({
    title: "Extracted fund setup fields",
    copy:
      "I parsed the uploaded fund document and mapped the sections that can seed fund setup, partner records, and baseline import data.",
    items: [
      { label: "Source file", value: uploadedFundDocumentName },
      { label: "Fund name", value: "Northstar Ventures Fund II" },
      { label: "Vintage and domicile", value: "2021 · Delaware LP" },
      { label: "Commitment target", value: "$420.0M" },
      { label: "Entities found", value: "1 fund · 1 GP · 28 LP references" },
      { label: "Open data gaps", value: "Bank accounts, contact emails, and fee schedule need confirmation" }
    ],
    secondaryLabel: "Review extracted fields",
    primaryLabel: "Create draft import",
    mode: "fund_setup_extracted"
  });
};

const showFundSetupImportPreview = () => {
  showArtifactCard({
    title: "Draft import package ready",
    copy:
      "I created a review-only import package from the extracted PDF content so the ops team can confirm the setup before any records are saved.",
    items: [
      { label: "Draft package", value: "Northstar_Fund_Setup_Draft_v1" },
      { label: "Records staged", value: "Fund profile, legal entity shell, partner list, commitment summary" },
      { label: "Confidence", value: "High on header data · medium on partner roster extracted from PDF tables" },
      { label: "Needs manual review", value: "Partner banking instructions, management fee schedule, reporting contacts" },
      { label: "Save posture", value: "Nothing imported yet · Awaiting user approval" }
    ],
    secondaryLabel: "Review sources",
    primaryLabel: "Approve draft import",
    mode: "fund_setup_generated"
  });
};

const downloadOnePagerDeck = async () => {
  const PptxGenJS = window.PptxGenJS;

  if (!PptxGenJS) {
    appendMessage(
      "PPT export is unavailable right now because the browser slide library did not load. Refresh once and try again."
    );
    return;
  }

  artifactPrimaryAction.disabled = true;
  artifactPrimaryAction.textContent = "Preparing download...";

  try {
    const pptx = new PptxGenJS();
    const fileName = "Northstar_OnePager_Draft_v1.pptx";
    const shapeType = pptx.ShapeType || PptxGenJS.ShapeType || {};

    pptx.layout = "LAYOUT_WIDE";
    pptx.author = "Atlas Admin Prototype";
    pptx.company = "Atlas Admin";
    pptx.subject = "Northstar Ventures Fund II one-pager";
    pptx.title = "Northstar Ventures Fund II - Client One-Pager";
    pptx.lang = "en-US";

    const slide = pptx.addSlide();

    slide.background = { color: "F7F9FC" };
    slide.addShape(shapeType.rect, {
      x: 0,
      y: 0,
      w: 13.333,
      h: 0.65,
      fill: { color: "081C3A" },
      line: { color: "081C3A" }
    });
    slide.addText("Northstar Ventures Fund II", {
      x: 0.6,
      y: 0.92,
      w: 6.4,
      h: 0.4,
      fontSize: 22,
      bold: true,
      color: "081C3A",
      fontFace: "Aptos"
    });
    slide.addText("Client one-pager draft generated from current operating data", {
      x: 0.6,
      y: 1.33,
      w: 5.8,
      h: 0.28,
      fontSize: 9.5,
      color: "516074",
      fontFace: "Aptos"
    });
    slide.addText("31 Mar 2026", {
      x: 11.4,
      y: 0.95,
      w: 1.2,
      h: 0.22,
      align: "right",
      fontSize: 9,
      color: "D9E5F3",
      fontFace: "Aptos"
    });

    const metricCards = [
      { x: 0.6, fill: "FFF2E8", title: "Committed Capital", value: "$420.0M", note: "28 LPs and 1 GP" },
      { x: 3.2, fill: "EEF4FF", title: "Capital Called", value: "$318.6M", note: "75.9% utilization" },
      { x: 5.8, fill: "EEF9F0", title: "Available Cash", value: "$31.8M", note: "Across 3 bank accounts" },
      { x: 8.4, fill: "FFF8E7", title: "Open Receipts", value: "$14.2M", note: "6 notices awaiting settlement" }
    ];

    metricCards.forEach((card) => {
      slide.addShape(shapeType.rect, {
        x: card.x,
        y: 1.9,
        w: 2.25,
        h: 1.18,
        fill: { color: card.fill },
        line: { color: "D8E0EA", pt: 1 }
      });
      slide.addText(card.title, {
        x: card.x + 0.16,
        y: 2.08,
        w: 1.9,
        h: 0.2,
        fontSize: 8.5,
        color: "516074",
        fontFace: "Aptos"
      });
      slide.addText(card.value, {
        x: card.x + 0.16,
        y: 2.34,
        w: 1.9,
        h: 0.32,
        fontSize: 18,
        bold: true,
        color: "081C3A",
        fontFace: "Aptos"
      });
      slide.addText(card.note, {
        x: card.x + 0.16,
        y: 2.72,
        w: 1.9,
        h: 0.18,
        fontSize: 7.8,
        color: "6A788C",
        fontFace: "Aptos"
      });
    });

    slide.addShape(shapeType.rect, {
      x: 0.6,
      y: 3.45,
      w: 5.95,
      h: 2.72,
      fill: { color: "FFFFFF" },
      line: { color: "D8E0EA", pt: 1 }
    });
    slide.addText("Fund Snapshot", {
      x: 0.86,
      y: 3.72,
      w: 2.0,
      h: 0.24,
      fontSize: 12,
      bold: true,
      color: "081C3A",
      fontFace: "Aptos"
    });
    slide.addText(
      [
        { text: "Vintage: ", options: { bold: true, color: "081C3A" } },
        { text: "2021\n" },
        { text: "Strategy: ", options: { bold: true, color: "081C3A" } },
        { text: "Early-growth technology\n" },
        { text: "Top holdings: ", options: { bold: true, color: "081C3A" } },
        { text: "Aurora Stack, Lattice Bio, ApexCloud\n" },
        { text: "Realizations: ", options: { bold: true, color: "081C3A" } },
        { text: "ApexCloud partial exit completed\n" },
        { text: "Income signals: ", options: { bold: true, color: "081C3A" } },
        { text: "Interest and dividend inflows are current" }
      ],
      {
        x: 0.86,
        y: 4.08,
        w: 5.2,
        h: 1.55,
        fontSize: 9.6,
        color: "516074",
        breakLine: false,
        margin: 0,
        valign: "top",
        fontFace: "Aptos"
      }
    );

    slide.addShape(shapeType.rect, {
      x: 6.82,
      y: 3.45,
      w: 5.92,
      h: 2.72,
      fill: { color: "FFFFFF" },
      line: { color: "D8E0EA", pt: 1 }
    });
    slide.addText("Operational Watchlist", {
      x: 7.08,
      y: 3.72,
      w: 2.5,
      h: 0.24,
      fontSize: 12,
      bold: true,
      color: "081C3A",
      fontFace: "Aptos"
    });

    const watchList = [
      { title: "Capital call reminders", note: "4 LP notices due within 2 business days", color: "F97316" },
      { title: "Portfolio reporting", note: "ApexCloud March KPIs still outstanding", color: "F59E0B" },
      { title: "Bank operations", note: "March SVB statement ready for extraction and review", color: "3B82F6" }
    ];

    watchList.forEach((item, index) => {
      const y = 4.15 + (index * 0.63);
      slide.addShape(shapeType.rect, {
        x: 7.1,
        y,
        w: 0.18,
        h: 0.18,
        fill: { color: item.color },
        line: { color: item.color }
      });
      slide.addText(item.title, {
        x: 7.42,
        y: y - 0.03,
        w: 2.3,
        h: 0.2,
        fontSize: 9.2,
        bold: true,
        color: "081C3A",
        fontFace: "Aptos"
      });
      slide.addText(item.note, {
        x: 7.42,
        y: y + 0.2,
        w: 4.7,
        h: 0.2,
        fontSize: 8.4,
        color: "516074",
        fontFace: "Aptos"
      });
    });

    slide.addText(`Template source: ${uploadedTemplateName}`, {
      x: 0.6,
      y: 6.62,
      w: 4.2,
      h: 0.18,
      fontSize: 7.5,
      color: "6A788C",
      fontFace: "Aptos"
    });
    slide.addText("Draft only. User approval required before downstream distribution.", {
      x: 8.1,
      y: 6.62,
      w: 4.6,
      h: 0.18,
      align: "right",
      fontSize: 7.5,
      color: "6A788C",
      fontFace: "Aptos"
    });

    const blob = await pptx.write({ outputType: "blob", compression: true });
    const url = window.URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => {
      window.URL.revokeObjectURL(url);
    }, 1000);

    appendMessage(
      `Downloaded ${fileName}. The PPT keeps the one-pager layout and uses the current demo fund data as the first draft.`
    );
    artifactPrimaryAction.textContent = "Download again";
  } catch (error) {
    appendMessage(
      `The PPT draft could not be generated in this browser session. ${error && error.message ? `Reason: ${error.message}. ` : ""}Please try again after refreshing the page.`
    );
    artifactPrimaryAction.textContent = "Download PPT draft";
  } finally {
    artifactPrimaryAction.disabled = false;
  }
};

const agentRegistry = {
  fund_ops: {
    eyebrow: "Fund Operations Agent",
    title: "Operations Inbox Coordinator",
    intro:
      "I can route you to specialist agents for LP reminders, KPI follow-ups, or bank reconciliation. Which item do you want to work on first?",
    mode: "inbox"
  },
  investor_collections: {
    eyebrow: "Collections Agent",
    title: "Capital Call Reminder Workflow",
    intro:
      "4 LP capital call notices are due within 2 business days. I can prepare and send reminders before the due date slips.",
    actionTitle: "Do you want to send LP reminder drafts?",
    actionCopy:
      "I found Horizon Ridge LP, Blue Summit LP, Cedar Peak LP, and Orchid Harbor LP nearing due date. I can queue reminder emails for review.",
    primaryLabel: "Prepare reminders",
    secondaryLabel: "Review LPs",
    mode: "action"
  },
  portfolio_reporting: {
    eyebrow: "Portfolio Reporting Agent",
    title: "Missing KPI Follow-up",
    intro:
      "ApexCloud has not uploaded March KPIs and the reporting deadline is tomorrow. I can draft a follow-up to the company contact.",
    actionTitle: "Do you want to notify the company contact?",
    actionCopy:
      "I can send a KPI reminder to Maya Chen at ApexCloud, include the reporting deadline, and request the missing package.",
    primaryLabel: "Send follow-up draft",
    secondaryLabel: "Review company",
    mode: "action"
  },
  fund_setup_import: {
    eyebrow: "Fund Setup & Import Agent",
    title: "Fund Data Import From PDFs",
    intro:
      "Upload a PPM, subscription package, fact sheet, or other fund PDF and I will extract setup-ready fields for fund creation and data import.",
    mode: "template_upload",
    uploadTitle: "Upload fund document",
    uploadCopy: "PDF, scanned PDF, or image reference",
    uploadAccept: ".pdf,.png,.jpg,.jpeg"
  },
  one_pager_studio: {
    eyebrow: "One-Pager Studio Agent",
    title: "Template-Driven Fund Snapshot",
    intro:
      "Upload the client's one-pager template and I will map the latest fund data into the requested layout before generating a draft.",
    mode: "template_upload",
    uploadTitle: "Upload client one-pager template",
    uploadCopy: "PPTX, PDF, or image-based reference template",
    uploadAccept: ".ppt,.pptx,.pdf,.png,.jpg,.jpeg"
  },
  bank_reconciliation: {
    eyebrow: "Bank Reconciliation Agent",
    title: "Bank Statement Intake",
    intro:
      "Hey, you have not uploaded your March bank statement for Silicon Valley Bank - Operating 0219 yet. Upload it here and I will first extract the bank transactions.",
    mode: "bank_upload",
    uploadTitle: "Upload bank statement",
    uploadCopy: "CSV, XLSX or PDF",
    uploadAccept: ".csv,.xlsx,.xls,.pdf"
  }
};

const showView = (targetId) => {
  views.forEach((view) => {
    view.classList.toggle("hidden", view.id !== targetId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.viewTarget === targetId);
  });
};

const appendMessage = (text, type = "assistant") => {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.appendChild(paragraph);
  chatThread.appendChild(message);
  chatThread.scrollTop = chatThread.scrollHeight;
};

const openPanel = () => {
  panel.classList.remove("hidden");
};

const resetAssistantSurface = () => {
  uploadCard.classList.add("hidden");
  agentActionCard.classList.add("hidden");
  confirmCard.classList.add("hidden");
  artifactCard.classList.add("hidden");
  currentArtifactMode = "";
};

const setAgentContext = (agentId) => {
  const config = agentRegistry[agentId] || agentRegistry.bank_reconciliation;
  currentAgentId = agentId;
  assistantEyebrow.textContent = config.eyebrow;
  assistantTitle.textContent = config.title;
  resetAssistantSurface();
  uploadInput.value = "";
  uploadInput.accept = config.uploadAccept || "";
  uploadLabelTitle.textContent = config.uploadTitle || "Upload file";
  uploadLabelCopy.textContent = config.uploadCopy || "Accepted file types vary by workflow";

  if (config.mode === "bank_upload" || config.mode === "template_upload") {
    uploadCard.classList.remove("hidden");
  } else if (config.mode === "action") {
    agentActionTitle.textContent = config.actionTitle;
    agentActionCopy.textContent = config.actionCopy;
    agentPrimaryAction.textContent = config.primaryLabel;
    agentSecondaryAction.textContent = config.secondaryLabel;
    agentActionCard.classList.remove("hidden");
  }

  return config;
};

const clearChatThread = () => {
  chatThread.innerHTML = "";
};

const openAgent = (agentId) => {
  const config = setAgentContext(agentId);
  clearChatThread();
  openPanel();
  appendMessage(config.intro);
};

const showIntroAssistantMessage = () => {
  if (introMessageShown || currentAgentId !== "bank_reconciliation") {
    return;
  }

  appendMessage(agentRegistry.bank_reconciliation.intro);
  introMessageShown = true;
};

const getReviewStateMeta = (transaction) => {
  switch (transaction.reviewState) {
    case "approved":
      return { label: "Approved", badge: "success", cardClass: "approved" };
    case "manual":
      return { label: "Manual Proposal", badge: "info", cardClass: "manual" };
    case "draft":
      return { label: "Draft", badge: "info", cardClass: "draft" };
    case "unmatched":
      return { label: "Unmatched", badge: "warning", cardClass: "unmatched" };
    default:
      return { label: "Unreviewed", badge: "warning", cardClass: "unreviewed" };
  }
};

const getFilteredTransactions = () => {
  return transactionReviewItems.filter((item) => {
    const matchesSearch = !transactionSearchQuery || [
      item.label,
      item.description,
      item.date,
      item.bankAmount,
      item.direction
    ]
      .join(" ")
      .toLowerCase()
      .indexOf(transactionSearchQuery) !== -1;

    const matchesState =
      activeStateFilter === "all" || item.reviewState === activeStateFilter;

    return matchesSearch && matchesState;
  });
};

const updateReviewProgress = () => {
  const reviewedCount = transactionReviewItems.filter(
    (item) => item.reviewState !== "unreviewed"
  ).length;
  const approvedCount = transactionReviewItems.filter(
    (item) => item.reviewState === "approved"
  ).length;
  const manualCount = transactionReviewItems.filter(
    (item) => item.reviewState === "manual"
  ).length;
  const draftCount = transactionReviewItems.filter(
    (item) => item.reviewState === "draft"
  ).length;
  const unmatchedCount = transactionReviewItems.filter(
    (item) => item.reviewState === "unmatched"
  ).length;
  const percent = Math.round((reviewedCount / transactionReviewItems.length) * 100);

  reviewProgressLabel.textContent = `Reviewed ${reviewedCount} of ${transactionReviewItems.length} transactions`;
  reviewProgressFill.style.width = `${percent}%`;
  summaryReviewedCount.textContent = `${reviewedCount} of ${transactionReviewItems.length}`;
  summaryReviewedCopy.textContent = `${approvedCount} approved, ${manualCount} manual, ${draftCount} drafts, ${unmatchedCount} unmatched`;
};

const setBadgeState = (element, kind, text) => {
  element.className = `badge ${kind}`;
  element.textContent = text;
};

const resetWorkbench = () => {
  const suggestedCount = transactionReviewItems.filter((item) => item.statusClass === "info").length;
  const reviewCount = transactionReviewItems.length - suggestedCount;

  taskItemPrimary.classList.remove("hidden");
  taskCountBadge.textContent = "1 active";
  sidebarTaskCount.textContent = "1";
  sidebarExceptionCount.textContent = "0";

  stageExtractionCard.classList.add("active");
  stageReconciliationCard.classList.remove("active");
  setBadgeState(stageExtractionStatus, "warning", "Queued");
  setBadgeState(stageReconciliationStatus, "info", "Locked until extraction");
  setBadgeState(extractionStatus, "info", "Waiting");
  setBadgeState(reconciliationStatus, "info", "Waiting");
  setBadgeState(consentState, "warning", "Awaiting review");
  setBadgeState(taskItemStatus, "warning", "Extraction queued");

  extractionStage.classList.remove("hidden");
  reconciliationStage.classList.add("hidden");
  extractionResults.classList.add("hidden");

  timelineValidate.classList.remove("active", "done");
  timelineParse.classList.remove("active", "done");
  timelineNormalize.classList.remove("active", "done");

  summaryFile.textContent = extractedFileName;
  summaryTotalTransactions.textContent = "0";
  summaryCredits.textContent = "0";
  summaryDebits.textContent = "0";
  summaryMatched.textContent = String(suggestedCount);
  summaryReview.textContent = String(reviewCount);
  transactionReviewBadge.textContent = `${transactionReviewItems.length} extracted transactions`;
  updateReviewProgress();
};

const renderTransactionReview = () => {
  const filteredItems = getFilteredTransactions();

  if (
    !filteredItems.some((item) => item.id === selectedTransactionId) &&
    filteredItems.length
  ) {
    selectedTransactionId = filteredItems[0].id;
    selectedCandidateId = filteredItems[0].candidates.length ? filteredItems[0].candidates[0].id : null;
  }

  transactionList.innerHTML = "";

  filteredItems.forEach((item) => {
    const reviewMeta = getReviewStateMeta(item);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `transaction-card ${reviewMeta.cardClass}${item.id === selectedTransactionId ? " active" : ""}`;
    button.innerHTML = `
      <div class="transaction-card-head">
        <strong>${item.label}</strong>
        <div class="transaction-card-status">
          <span class="badge ${item.statusClass}">${item.status}</span>
          <span class="badge ${reviewMeta.badge}">${reviewMeta.label}</span>
        </div>
      </div>
      <p>${item.description}</p>
      <div class="transaction-card-foot">
        <small>${item.amount}</small>
        <small>${item.date}</small>
      </div>
    `;
    button.addEventListener("click", () => {
      selectedTransactionId = item.id;
      selectedCandidateId = item.candidates.length ? item.candidates[0].id : null;
      renderTransactionReview();
    });
    transactionList.appendChild(button);
  });

  transactionReviewBadge.textContent = `${filteredItems.length} of ${transactionReviewItems.length} transactions`;
  updateReviewProgress();

  const selectedTransaction = transactionReviewItems.find(
    (item) => item.id === selectedTransactionId
  );

  if (!selectedTransaction) {
    selectedTransactionTitle.textContent = "No transaction matches this search";
    transactionMeta.innerHTML = "";
    citationList.innerHTML = "";
    candidateList.innerHTML = "";
    previousTransactionButton.disabled = true;
    nextTransactionButton.disabled = true;
    return;
  }

  if (!selectedCandidateId && selectedTransaction.candidates.length) {
    selectedCandidateId = selectedTransaction.candidates[0].id;
  }

  selectedTransactionTitle.textContent = selectedTransaction.description;
  const selectedReviewMeta = getReviewStateMeta(selectedTransaction);
  setBadgeState(selectedTransactionState, selectedReviewMeta.badge, selectedReviewMeta.label);

  const selectedIndex = filteredItems.findIndex(
    (item) => item.id === selectedTransaction.id
  );
  previousTransactionButton.disabled = selectedIndex <= 0;
  nextTransactionButton.disabled =
    selectedIndex === -1 || selectedIndex >= filteredItems.length - 1;

  transactionMeta.innerHTML = `
    <div>
      <strong>Date</strong>
      <span>${selectedTransaction.date}</span>
    </div>
    <div>
      <strong>Direction</strong>
      <span>${selectedTransaction.direction}</span>
    </div>
    <div>
      <strong>Amount</strong>
      <span>${selectedTransaction.bankAmount}</span>
    </div>
    <div>
      <strong>Account</strong>
      <span>${selectedTransaction.account}</span>
    </div>
    <div>
      <strong>System State</strong>
      <span>${selectedTransaction.status}</span>
    </div>
    <div>
      <strong>Review Decision</strong>
      <span>${selectedTransaction.reviewDecision}</span>
    </div>
    <div class="transaction-meta-note">
      <strong>Reviewer Note</strong>
      <span>${selectedTransaction.reviewerNote || "No note captured yet"}</span>
    </div>
  `;

  transactionReviewDecision.value = selectedTransaction.reviewDecision;
  transactionOverrideAmount.value = selectedTransaction.overrideAmount;
  transactionEditorNote.value = selectedTransaction.reviewerNote;

  citationList.innerHTML = "";
  selectedTransaction.citations.forEach((citation) => {
    const item = document.createElement("div");
    item.className = "citation-item";
    item.innerHTML = `
      <strong>${citation.title}</strong>
      <p>${citation.text}</p>
      <small>${citation.source}</small>
    `;
    citationList.appendChild(item);
  });

  candidateList.innerHTML = "";

  if (!selectedTransaction.candidates.length) {
    candidateList.innerHTML = `
      <div class="candidate-card">
        <div class="candidate-head">
          <strong>No system candidate found</strong>
          <span class="badge warning">Manual review</span>
        </div>
        <p class="candidate-reason">
          The system could not find a confident matching event for this bank transaction.
          Use manual matching or keep it unmatched for later.
        </p>
      </div>
    `;
    return;
  }

  const selectedCandidate = selectedTransaction.candidates.find(
    (candidate) => candidate.id === selectedCandidateId
  );

  if (selectedCandidate && selectedCandidate.citations) {
    selectedCandidate.citations.forEach((citation) => {
      const item = document.createElement("div");
      item.className = "citation-item";
      item.innerHTML = `
        <strong>${citation.title}</strong>
        <p>${citation.text}</p>
        <small>${citation.source}</small>
      `;
      citationList.appendChild(item);
    });
  }

  selectedTransaction.candidates.forEach((candidate) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `candidate-card${candidate.id === selectedCandidateId ? " selected" : ""}`;
    card.innerHTML = `
      <div class="candidate-head">
        <strong>${candidate.title}</strong>
        <span class="badge info">${candidate.confidence}</span>
      </div>
      <p class="candidate-meta">${candidate.meta} · ${candidate.amount}</p>
      <p class="candidate-reason">${candidate.reason}</p>
      ${
        candidate.citations && candidate.citations.length
          ? `<small class="candidate-meta">${candidate.citations[0].title} · ${candidate.citations[0].source}</small>`
          : ""
      }
    `;
    card.addEventListener("click", () => {
      selectedCandidateId = candidate.id;
      renderTransactionReview();
    });
    candidateList.appendChild(card);
  });
};

const startExtractionTask = () => {
  resetWorkbench();
  showView("tasks-view");
  panel.classList.add("hidden");

  setTimeout(() => {
    setBadgeState(extractionStatus, "warning", "Running");
    setBadgeState(stageExtractionStatus, "warning", "Running");
    setBadgeState(taskItemStatus, "warning", "Extraction running");
    timelineValidate.classList.add("active");
  }, 700);

  setTimeout(() => {
    timelineValidate.classList.remove("active");
    timelineValidate.classList.add("done");
    timelineParse.classList.add("active");
  }, 1700);

  setTimeout(() => {
    timelineParse.classList.remove("active");
    timelineParse.classList.add("done");
    timelineNormalize.classList.add("active");
  }, 2800);

  setTimeout(() => {
    timelineNormalize.classList.remove("active");
    timelineNormalize.classList.add("done");
    extractionResults.classList.remove("hidden");
    setBadgeState(extractionStatus, "success", "Completed");
    setBadgeState(stageExtractionStatus, "success", "Completed");
    setBadgeState(stageReconciliationStatus, "warning", "Ready to start");
    setBadgeState(taskItemStatus, "info", "Extraction complete");
    const creditCount = transactionReviewItems.filter((item) => item.direction === "Credit").length;
    const debitCount = transactionReviewItems.length - creditCount;
    summaryTotalTransactions.textContent = String(transactionReviewItems.length);
    summaryCredits.textContent = String(creditCount);
    summaryDebits.textContent = String(debitCount);
    appendMessage(
      `Extraction completed. I found ${transactionReviewItems.length} transactions in the statement. Review the extracted rows, then start reconciliation when you are ready.`
    );
  }, 3900);
};

const startReconciliationStep = () => {
  const suggestedCount = transactionReviewItems.filter((item) => item.statusClass === "info").length;
  const reviewCount = transactionReviewItems.length - suggestedCount;

  stageReconciliationCard.classList.add("active");
  extractionStage.classList.add("hidden");
  reconciliationStage.classList.remove("hidden");
  setBadgeState(stageReconciliationStatus, "warning", "Running");
  setBadgeState(reconciliationStatus, "warning", "Running");
  setBadgeState(taskItemStatus, "warning", "Reconciliation review");
  sidebarExceptionCount.textContent = String(reviewCount);
  summaryMatched.textContent = String(suggestedCount);
  summaryReview.textContent = String(reviewCount);
  activeStateFilter = "all";
  transactionSearchQuery = "";
  transactionSearch.value = "";
  stateFilterTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.stateFilter === activeStateFilter);
  });
  renderTransactionReview();

  setTimeout(() => {
    setBadgeState(stageReconciliationStatus, "success", "Ready for review");
    setBadgeState(reconciliationStatus, "success", "Ready for review");
    setBadgeState(taskItemStatus, "warning", `Review ${transactionReviewItems.length} items`);
    appendMessage(
      `Reconciliation suggestions are ready. All ${transactionReviewItems.length} bank transactions are available for individual review and edit.`
    );
  }, 1200);
};

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.viewTarget) {
      showView(button.dataset.viewTarget);
    }
  });
});

agentTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openAgent(trigger.dataset.openAgent);
  });
});

backToOverview.addEventListener("click", () => {
  showView("overview-view");
});

closePanelButton.addEventListener("click", () => {
  panel.classList.add("hidden");
});

uploadInput.addEventListener("change", (event) => {
  const files = event.target.files;
  const file = files && files.length ? files[0] : null;

  if (!file) {
    return;
  }

  if (currentAgentId === "one_pager_studio") {
    uploadedTemplateName = file.name;
    appendMessage(`Uploaded ${file.name}`, "user");
    appendMessage(
      "I parsed the client template and identified the requested one-pager sections. Here is the latest fund data I plan to map into the draft."
    );
    showOnePagerMappingPreview();
    return;
  }

  if (currentAgentId === "fund_setup_import") {
    uploadedFundDocumentName = file.name;
    appendMessage(`Uploaded ${file.name}`, "user");
    appendMessage(
      "I extracted the core fund setup fields from the uploaded PDF. Here is the review package before I prepare a draft import."
    );
    showFundSetupExtractionPreview();
    return;
  }

  extractedFileName = file.name;
  appendMessage(`Uploaded ${file.name}`, "user");
  appendMessage(
    "I have the file. Do you want me to extract the bank transactions first?"
  );
  confirmTitleText.textContent = "Do you want to extract transactions from this bank statement?";
  confirmLaterButton.textContent = "Not now";
  confirmReconcileButton.textContent = "Yes, extract";
  confirmCard.classList.remove("hidden");
});

confirmLaterButton.addEventListener("click", () => {
  appendMessage("Not now. Leave it for later.", "user");
  appendMessage(
    "No problem. The statement stays available and extraction can be started later from the assistant."
  );
  confirmCard.classList.add("hidden");
});

agentSecondaryAction.addEventListener("click", () => {
  if (currentAgentId === "investor_collections") {
    appendMessage("Review LPs first.", "user");
    appendMessage(
      "Due soon: Horizon Ridge LP, Blue Summit LP, Cedar Peak LP, and Orchid Harbor LP. I can still prepare reminder drafts whenever you are ready."
    );
  } else if (currentAgentId === "portfolio_reporting") {
    appendMessage("Review company first.", "user");
    appendMessage(
      "ApexCloud last submitted KPIs in February. Missing package: revenue, burn, cash runway, and headcount metrics."
    );
  }
});

agentPrimaryAction.addEventListener("click", () => {
  if (currentAgentId === "investor_collections") {
    appendMessage("Prepare reminders.", "user");
    appendMessage(
      "Reminder drafts are ready for 4 LPs. I included due date, notice amount, and payment instructions for review before sending."
    );
  } else if (currentAgentId === "portfolio_reporting") {
    appendMessage("Send follow-up draft.", "user");
    appendMessage(
      "I drafted a KPI reminder for ApexCloud's finance contact with the reporting deadline and the missing KPI checklist."
    );
  }
});

artifactSecondaryAction.addEventListener("click", () => {
  if (currentAgentId !== "one_pager_studio" && currentAgentId !== "fund_setup_import") {
    return;
  }

  if (currentAgentId === "one_pager_studio" && currentArtifactMode === "one_pager_generated") {
    appendMessage("Review mapped data.", "user");
    appendMessage(
      "This draft pulls from the fund dashboard, capital call ledger, investment register, and latest KPI records. ApexCloud remains flagged because March KPIs are still missing."
    );
    showOnePagerMappingPreview();
    return;
  }

  if (currentAgentId === "fund_setup_import" && currentArtifactMode === "fund_setup_generated") {
    appendMessage("Review sources.", "user");
    appendMessage(
      "This draft package is sourced from the uploaded PDF header, legal terms section, and the LP commitment tables detected during extraction."
    );
    showFundSetupExtractionPreview();
    return;
  }

  appendMessage("Review sources.", "user");
  appendMessage(
    currentAgentId === "fund_setup_import"
      ? "I extracted the fund name, vintage, domicile, target commitments, and LP roster hints from the uploaded PDF. Sensitive operational details are still marked for manual confirmation."
      : "Source set: committed capital and called capital from the fund dashboard, available cash from linked bank balances, portfolio names from the investment register, and KPI callouts from company reporting records."
  );
});

artifactPrimaryAction.addEventListener("click", () => {
  if (currentAgentId !== "one_pager_studio" && currentAgentId !== "fund_setup_import") {
    return;
  }

  if (currentAgentId === "one_pager_studio" && currentArtifactMode === "one_pager_generated") {
    appendMessage("Download PPT draft.", "user");
    downloadOnePagerDeck();
    return;
  }

  if (currentAgentId === "fund_setup_import" && currentArtifactMode === "fund_setup_generated") {
    appendMessage("Approve draft import.", "user");
    appendMessage(
      "The draft import package is now marked ready for ops review. Nothing has been persisted yet, and the remaining low-confidence fields still require confirmation."
    );
    artifactPrimaryAction.textContent = "Approved for review";
    artifactPrimaryAction.disabled = true;
    return;
  }

  if (currentAgentId === "fund_setup_import") {
    appendMessage("Create draft import.", "user");
    appendMessage(
      "I’m assembling a review-only fund setup package from the extracted PDF fields now."
    );

    setTimeout(() => {
      appendMessage(
        "Draft import package generated. I staged the setup fields and flagged the rows that should be checked manually before any records are created."
      );
      showFundSetupImportPreview();
    }, 900);
    return;
  }

  appendMessage("Generate first draft.", "user");
  appendMessage(
    "I’m filling the client template now and composing a first-pass one-pager draft using the mapped fund data."
  );

  setTimeout(() => {
    appendMessage(
      "Draft generated. I kept the client structure, filled the requested fields, and flagged the missing KPI callout instead of inventing data."
    );
    showOnePagerDraftPreview();
  }, 900);
});

confirmReconcileButton.addEventListener("click", () => {
  appendMessage("Yes, extract the statement.", "user");
  appendMessage(
    "Starting extraction now. I will create a pending task and show the extracted transactions first."
  );
  confirmCard.classList.add("hidden");
  startExtractionTask();
});

reviewExtractionLaterButton.addEventListener("click", () => {
  appendMessage(
    "Extraction output reviewed later. Reconciliation has not started yet."
  );
});

proceedToReconciliationButton.addEventListener("click", () => {
  appendMessage("Proceed to reconciliation.", "user");
  appendMessage(
    "Starting reconciliation using the extracted bank transactions."
  );
  startReconciliationStep();
});

transactionSearch.addEventListener("input", (event) => {
  transactionSearchQuery = event.target.value.trim().toLowerCase();
  renderTransactionReview();
});

stateFilterTabs.forEach((button) => {
  button.addEventListener("click", () => {
    activeStateFilter = button.dataset.stateFilter;
    stateFilterTabs.forEach((tab) => {
      tab.classList.toggle("active", tab === button);
    });
    renderTransactionReview();
  });
});

previousTransactionButton.addEventListener("click", () => {
  const filteredItems = getFilteredTransactions();
  const currentIndex = filteredItems.findIndex((item) => item.id === selectedTransactionId);

  if (currentIndex > 0) {
    selectedTransactionId = filteredItems[currentIndex - 1].id;
    selectedCandidateId = filteredItems[currentIndex - 1].candidates.length
      ? filteredItems[currentIndex - 1].candidates[0].id
      : null;
    renderTransactionReview();
  }
});

nextTransactionButton.addEventListener("click", () => {
  const filteredItems = getFilteredTransactions();
  const currentIndex = filteredItems.findIndex((item) => item.id === selectedTransactionId);

  if (currentIndex !== -1 && currentIndex < filteredItems.length - 1) {
    selectedTransactionId = filteredItems[currentIndex + 1].id;
    selectedCandidateId = filteredItems[currentIndex + 1].candidates.length
      ? filteredItems[currentIndex + 1].candidates[0].id
      : null;
    renderTransactionReview();
  }
});

confirmCandidateMatchButton.addEventListener("click", () => {
  const transaction = transactionReviewItems.find((item) => item.id === selectedTransactionId);
  const candidate = transaction
    ? transaction.candidates.find((item) => item.id === selectedCandidateId)
    : null;

  if (!transaction || !candidate) {
    appendMessage(
      "No candidate is selected for this transaction. Use manual matching if the system cannot decide."
    );
    return;
  }

  transaction.reviewState = "approved";
  transaction.reviewDecision = "Approve suggested match";
  transaction.reviewerNote = candidate.title;
  setBadgeState(selectedTransactionState, "success", "Candidate confirmed");
  setBadgeState(consentState, "info", "Partial review captured");
  renderTransactionReview();
  appendMessage(
    `You confirmed the suggested event for ${transaction.description}: ${candidate.title}.`
  );
});

markUnmatchedButton.addEventListener("click", () => {
  const transaction = transactionReviewItems.find((item) => item.id === selectedTransactionId);

  if (transaction) {
    transaction.reviewState = "unmatched";
    transaction.reviewDecision = "Keep unmatched";
    transaction.reviewerNote = "Left unmatched by reviewer";
    transaction.status = "Left unmatched";
    transaction.statusClass = "warning";
  }

  setBadgeState(selectedTransactionState, "warning", "Left unmatched");
  renderTransactionReview();
  appendMessage(
    "This bank transaction was left unmatched for now and can be revisited later."
  );
});

proposeManualMatchButton.addEventListener("click", () => {
  const transaction = transactionReviewItems.find((item) => item.id === selectedTransactionId);
  const note = manualNote.value.trim() || "No note added";

  if (transaction) {
    transaction.reviewState = "manual";
    transaction.reviewDecision = "Approve manual match";
    transaction.reviewerNote = note;
    transaction.status = "Manual proposal";
    transaction.statusClass = "info";
  }

  setBadgeState(selectedTransactionState, "info", "Manual proposal");
  setBadgeState(consentState, "info", "Manual proposal captured");
  renderTransactionReview();
  appendMessage(
    `Manual match proposed for ${
      transaction ? transaction.description : "selected transaction"
    } using ${manualEventType.value} -> ${manualEventTarget.value}. Note: ${note}.`
  );
});

saveTransactionDraftButton.addEventListener("click", () => {
  const transaction = transactionReviewItems.find((item) => item.id === selectedTransactionId);

  if (!transaction) {
    return;
  }

  transaction.reviewDecision = transactionReviewDecision.value;
  transaction.overrideAmount = transactionOverrideAmount.value;
  transaction.reviewerNote = transactionEditorNote.value.trim();
  transaction.reviewState = "draft";
  transaction.status = "Draft edited";
  transaction.statusClass = "info";
  renderTransactionReview();
  appendMessage(
    `Draft saved for ${transaction.description}. This transaction remains editable and not finally posted.`
  );
});

approveTransactionReviewButton.addEventListener("click", () => {
  const transaction = transactionReviewItems.find((item) => item.id === selectedTransactionId);

  if (!transaction) {
    return;
  }

  transaction.reviewDecision = transactionReviewDecision.value;
  transaction.overrideAmount = transactionOverrideAmount.value;
  transaction.reviewerNote = transactionEditorNote.value.trim();
  transaction.reviewState = transaction.reviewDecision === "Keep unmatched" ? "unmatched" : "approved";
  transaction.status = "Approved by user";
  transaction.statusClass = transaction.reviewDecision === "Keep unmatched" ? "warning" : "success";
  setBadgeState(consentState, "info", "Individual approval captured");
  renderTransactionReview();
  appendMessage(
    `Transaction approved individually: ${transaction.description}. Reviewer decision: ${transaction.reviewDecision}.`
  );
});

window.addEventListener("load", () => {
  setTimeout(() => {
    setAgentContext("bank_reconciliation");
    openPanel();
    showIntroAssistantMessage();
  }, 700);
});
