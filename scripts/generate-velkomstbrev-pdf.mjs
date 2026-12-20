import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import PDFDocument from "pdfkit";
import QRCode from "qrcode";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outputPath = path.join(rootDir, "dokumenter", "velkomstbrev", "velkomstbrev.pdf");

const FONT_SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf";
const FONT_SANS_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf";
const FONT_SERIF_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf";

const URLS = {
  home: "https://skyttegaardvej.dk/",
  kontakt: "https://skyttegaardvej.dk/kontakt/",
  istaLogin: "https://skyttegaardvej.dk/ista-login/",
  hoforLogin: "https://skyttegaardvej.dk/hofor-login/",
  noegler: "https://skyttegaardvej.dk/noegler/",
  affald: "https://skyttegaardvej.dk/affald-storskrald/",
  parkering: "https://skyttegaardvej.dk/parkering/",
  kaelderrum: "https://skyttegaardvej.dk/kaelderrum/",
  vedligeholdelse: "https://skyttegaardvej.dk/vedligeholdelse/",
  husorden: "https://skyttegaardvej.dk/husorden-vedtaegter/",
  udlejning: "https://skyttegaardvej.dk/udlejning/",
  generalforsamling: "https://skyttegaardvej.dk/generalforsamling/",
  mailBoard: "mailto:bestyrelsen@skyttegaardvej.dk",
  mailDeas: "mailto:Kundeteam1@deas.dk"
};

const C = {
  coral: "#d9534f",
  coralDark: "#b93834",
  coralLight: "#fdf2f2",
  coralBorder: "#f3c6c5",
  ink: "#2b3137",
  body: "#3f464d",
  muted: "#6c757d",
  line: "#e2e6ea",
  cardBg: "#f8f9fa",
  cardBorder: "#dee2e6",
  white: "#ffffff",
  black: "#111827"
};

const MARGIN_X = 52;

function drawVectorQr(doc, text, x, y, size) {
  const qr = QRCode.create(text, { errorCorrectionLevel: "H" });
  const moduleCount = qr.modules.size;
  const quiet = 3;
  const total = moduleCount + quiet * 2;
  const cell = size / total;

  doc.save().rect(x, y, size, size).fillColor(C.white).fill();
  doc.fillColor(C.black);
  for (let r = 0; r < moduleCount; r += 1) {
    for (let c = 0; c < moduleCount; c += 1) {
      if (qr.modules.get(r, c)) {
        doc.rect(x + (c + quiet) * cell, y + (r + quiet) * cell, cell + 0.05, cell + 0.05).fill();
      }
    }
  }
  doc.restore();
}

function drawBrandEmblem(doc, cx, y, size) {
  doc.save();
  const x = cx - size / 2;
  const r = size * (14 / 64);
  doc.roundedRect(x, y, size, size, r).fillColor("#f56a6a").fill();

  // Crisp white house silhouette matching favicon.svg & og-logo.png
  const s = size / 64;
  doc
    .moveTo(x + 14 * s, y + 31 * s)
    .lineTo(x + 32 * s, y + 16 * s)
    .lineTo(x + 50 * s, y + 31 * s)
    .lineTo(x + 50 * s, y + 51 * s)
    .lineTo(x + 37 * s, y + 51 * s)
    .lineTo(x + 37 * s, y + 39 * s)
    .lineTo(x + 27 * s, y + 39 * s)
    .lineTo(x + 27 * s, y + 51 * s)
    .lineTo(x + 14 * s, y + 51 * s)
    .closePath()
    .fillColor(C.white)
    .fill();

  doc.roundedRect(x + 22 * s, y + 29 * s, 6 * s, 6 * s, 1 * s).fillColor("#f56a6a").fill();
  doc.roundedRect(x + 36 * s, y + 29 * s, 6 * s, 6 * s, 1 * s).fillColor("#f56a6a").fill();
  doc.restore();
}

function addInnerChrome(doc, pageNum) {
  const pageW = doc.page.width;
  const contentW = pageW - MARGIN_X * 2;
  const topY = 34;

  doc
    .font(FONT_SANS)
    .fontSize(8)
    .fillColor(C.muted)
    .text("Ejerforeningen Skyttegårdvej 1 til 11 / Vigerslevvej 144 til 148", MARGIN_X, topY, {
      width: contentW,
      align: "right",
      lineBreak: false
    });

  doc
    .moveTo(MARGIN_X, topY + 14)
    .lineTo(MARGIN_X + contentW, topY + 14)
    .lineWidth(0.6)
    .strokeColor(C.coralBorder)
    .stroke();

  const footerY = doc.page.height - 40;
  doc
    .moveTo(MARGIN_X, footerY - 8)
    .lineTo(MARGIN_X + contentW, footerY - 8)
    .lineWidth(0.5)
    .strokeColor(C.line)
    .stroke();

  doc
    .font(FONT_SANS)
    .fontSize(8)
    .fillColor(C.muted)
    .text(`Skyttegårdvej 1 til 11 / Vigerslevvej 144 til 148  |  Side ${pageNum}`, MARGIN_X, footerY, {
      width: contentW,
      align: "center",
      lineBreak: false
    });
}

function drawSectionTitle(doc, y, text) {
  const contentW = doc.page.width - MARGIN_X * 2;
  doc.font(FONT_SANS_BOLD).fontSize(12.2).fillColor(C.coral).text(text, MARGIN_X, y, { width: contentW });
  return doc.y + 4;
}

function drawParagraph(doc, y, text, opts = {}) {
  const contentW = doc.page.width - MARGIN_X * 2;
  doc
    .font(opts.bold ? FONT_SANS_BOLD : FONT_SANS)
    .fontSize(opts.fontSize || 9.1)
    .fillColor(opts.color || C.body)
    .text(text, MARGIN_X, y, {
      width: contentW,
      lineGap: opts.lineGap ?? 2.0
    });
  return doc.y + (opts.after ?? 4.5);
}

function drawLinkLine(doc, y, label, linkText, url) {
  const contentW = doc.page.width - MARGIN_X * 2;
  const x = MARGIN_X;
  doc.font(FONT_SANS_BOLD).fontSize(9.1).fillColor(C.ink);
  const labelW = doc.widthOfString(label);
  doc.text(label, x, y, { continued: true, width: contentW });
  doc
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text(linkText, { link: url, underline: true });
  void labelW;
  return doc.y + 5.5;
}

function drawNumberedList(doc, y, items, { indent = 14, fontSize = 8.9, lineGap = 1.6, itemGap = 2.5 } = {}) {
  const contentW = doc.page.width - MARGIN_X * 2;
  let curY = y;
  items.forEach((item, idx) => {
    const numStr = `${idx + 1}.`;
    doc.font(FONT_SANS_BOLD).fontSize(fontSize).fillColor(C.ink).text(numStr, MARGIN_X + 2, curY, {
      width: indent - 2,
      lineBreak: false
    });
    doc.font(FONT_SANS).fontSize(fontSize).fillColor(C.body).text(item, MARGIN_X + indent, curY, {
      width: contentW - indent,
      lineGap
    });
    curY = doc.y + itemGap;
  });
  return curY + 2;
}

function drawLabeledParagraph(doc, y, boldPrefix, restText, { fontSize = 9.0, lineGap = 1.8 } = {}) {
  const contentW = doc.page.width - MARGIN_X * 2;
  doc
    .font(FONT_SANS_BOLD)
    .fontSize(fontSize)
    .fillColor(C.ink)
    .text(boldPrefix, MARGIN_X, y, { width: contentW, continued: true, lineGap })
    .font(FONT_SANS)
    .fillColor(C.body)
    .text(restText, { lineGap });
  return doc.y + 4.5;
}

async function generatePdf() {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 0, bottom: 0, left: MARGIN_X, right: MARGIN_X },
    bufferPages: true,
    info: {
      Title: "Velkomstbrev - Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148",
      Author: "Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148",
      Subject: "Praktisk guide til nye ejere og beboere",
      Keywords: "velkomstbrev, ejerforening, skyttegårdvej, vigerslevvej, kælderrum, vedligeholdelse, ista, hofor"
    }
  });

  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  const pageW = doc.page.width;
  const contentW = pageW - MARGIN_X * 2;

  // =========================================================================
  // SIDE 1: ENKEL FORSIDE
  // =========================================================================
  doc.addNamedDestination("page-1");

  // Top accent bar matching og-logo.png
  doc.rect(0, 0, pageW, 5).fillColor("#f56a6a").fill();

  doc.font(FONT_SANS).fontSize(8.2).fillColor(C.muted).text("2500 VALBY  •  69 EJERLEJLIGHEDER", MARGIN_X, 38, {
    width: contentW * 0.65,
    lineBreak: false
  });
  doc.font(FONT_SANS_BOLD).fontSize(8.2).fillColor(C.coral).text("skyttegaardvej.dk", MARGIN_X, 38, {
    width: contentW,
    align: "right",
    link: URLS.home,
    lineBreak: false
  });

  const centerX = pageW / 2;
  drawBrandEmblem(doc, centerX, 212, 74);

  doc
    .font(FONT_SANS_BOLD)
    .fontSize(9)
    .fillColor(C.coral)
    .text("EJERFORENINGEN", MARGIN_X, 314, { width: contentW, align: "center" });

  doc
    .font(FONT_SERIF_BOLD)
    .fontSize(40)
    .fillColor(C.ink)
    .text("Velkomstbrev", MARGIN_X, 336, { width: contentW, align: "center" });

  doc
    .font(FONT_SANS_BOLD)
    .fontSize(14.5)
    .fillColor(C.coral)
    .text("Skyttegårdvej 1-11 & Vigerslevvej 144-148", MARGIN_X, 392, { width: contentW, align: "center" });

  doc.rect(centerX - 28, 424, 56, 2.5).fillColor("#f56a6a").fill();

  doc
    .font(FONT_SANS)
    .fontSize(11.5)
    .fillColor(C.body)
    .text("Praktisk guide til nye ejere og beboere", MARGIN_X, 446, { width: contentW, align: "center" });

  doc
    .font(FONT_SANS)
    .fontSize(9.5)
    .fillColor(C.muted)
    .text("Adgang, affald, parkering, kælderrum, vedligeholdelse, husorden og selvbetjening", MARGIN_X, 470, {
      width: contentW,
      align: "center"
    });

  // Minimal bottom footer on cover page
  const coverFooterY = doc.page.height - 52;
  doc.moveTo(MARGIN_X, coverFooterY - 12).lineTo(MARGIN_X + contentW, coverFooterY - 12).lineWidth(0.6).strokeColor(C.line).stroke();
  doc.font(FONT_SANS).fontSize(8.2).fillColor(C.muted).text("Ejerforeningen Skyttegårdvej 1 til 11 / Vigerslevvej 144 til 148  •  CVR 78234512", MARGIN_X, coverFooterY, {
    width: contentW * 0.68,
    lineBreak: false
  });
  doc.font(FONT_SANS_BOLD).fontSize(8.2).fillColor(C.coral).text("bestyrelsen@skyttegaardvej.dk", MARGIN_X, coverFooterY, {
    width: contentW,
    align: "right",
    link: URLS.mailBoard,
    lineBreak: false
  });

  // =========================================================================
  // SIDE 2: HURTIGT OVERBLIK & VIGTIGE KONTAKTER
  // =========================================================================
  doc.addPage();
  doc.addNamedDestination("page-2");
  addInnerChrome(doc, 2);

  doc.font(FONT_SANS_BOLD).fontSize(8.2).fillColor(C.coral).text("PRAKTISK START", MARGIN_X, 66);
  doc.font(FONT_SERIF_BOLD).fontSize(22).fillColor(C.ink).text("Hurtigt overblik", MARGIN_X, 80);
  doc.font(FONT_SANS).fontSize(9.2).fillColor(C.muted).text(
    "De vigtigste kontakter, selvbetjeningsgenveje og et samlet overblik over ejendommen.",
    MARGIN_X,
    110,
    { width: contentW }
  );
  doc.moveTo(MARGIN_X, 134).lineTo(MARGIN_X + contentW, 134).lineWidth(1.2).strokeColor(C.coral).stroke();

  doc.font(FONT_SANS_BOLD).fontSize(8.5).fillColor(C.muted).text("VIGTIGE KONTAKTER & SELVBETJENING", MARGIN_X, 152, {
    width: contentW
  });

  const cards = [
    {
      kicker: "EJENDOMMEN",
      title: "69 ejerlejligheder i Valby",
      lines: [
        "Skyttegårdvej 1-11 & Vigerslevvej 144-148",
        "Brugsret til kælderrum, have, cykelkælder & P-pladser"
      ],
      url: null
    },
    {
      kicker: "HJEMMESIDE & SELVBETJENING",
      title: "skyttegaardvej.dk",
      lines: [
        "Regler, dokumenter, prisblad, ventelister & login",
        "Klik her for at åbne foreningens hjemmeside"
      ],
      url: URLS.home
    },
    {
      kicker: "BESTYRELSEN",
      title: "bestyrelsen@skyttegaardvej.dk",
      lines: [
        "Fælles drift, parkering, kælderrum & husorden",
        "Henvendelser vedr. ejendommens fælles forhold"
      ],
      url: URLS.mailBoard
    },
    {
      kicker: "ADMINISTRATION & VVS DØGNVAGT",
      title: "DEAS A/S  •  70 30 20 20",
      lines: [
        "E-mail: Kundeteam1@deas.dk / SANW@deas.dk",
        "Akut VVS døgnvagt (FLD): 70 12 20 20"
      ],
      url: URLS.kontakt
    }
  ];

  const cardGap = 14;
  const cardW = (contentW - cardGap) / 2;
  const cardH = 84;
  const cardStartY = 172;

  cards.forEach((card, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = MARGIN_X + col * (cardW + cardGap);
    const cy = cardStartY + row * (cardH + cardGap);

    doc.save();
    doc.roundedRect(cx, cy, cardW, cardH, 6).lineWidth(0.8).fillAndStroke(C.cardBg, C.cardBorder);
    doc.roundedRect(cx, cy, cardW, cardH, 6).clip();
    doc.rect(cx, cy, 3.5, cardH).fillColor(C.coral).fill();
    doc.restore();

    doc.font(FONT_SANS_BOLD).fontSize(7.4).fillColor(C.coral).text(card.kicker, cx + 12, cy + 12, {
      width: cardW - 20,
      lineBreak: false
    });
    doc.font(FONT_SANS_BOLD).fontSize(10.5).fillColor(C.ink).text(card.title, cx + 12, cy + 25, {
      width: cardW - 20,
      link: card.url || undefined,
      lineBreak: false
    });
    doc.font(FONT_SANS).fontSize(7.9).fillColor(C.muted).text(card.lines[0], cx + 12, cy + 44, {
      width: cardW - 18,
      lineBreak: false
    });
    doc.font(FONT_SANS).fontSize(7.9).fillColor(C.muted).text(card.lines[1], cx + 12, cy + 57, {
      width: cardW - 18,
      lineBreak: false
    });
  });

  // QR callout box on page 2
  const calloutY = 382;
  const calloutH = 132;
  doc.save();
  doc.roundedRect(MARGIN_X, calloutY, contentW, calloutH, 6).lineWidth(0.9).fillAndStroke(C.coralLight, C.coralBorder);
  doc.roundedRect(MARGIN_X, calloutY, contentW, calloutH, 6).clip();
  doc.rect(MARGIN_X, calloutY, 4.5, calloutH).fillColor(C.coral).fill();
  doc.restore();

  const qrCardW = 98;
  const qrCardX = MARGIN_X + contentW - qrCardW - 14;
  const qrCardY = calloutY + 14;
  doc.save();
  doc.roundedRect(qrCardX, qrCardY, qrCardW, 104, 5).lineWidth(0.8).fillAndStroke(C.white, C.cardBorder);
  doc.restore();
  drawVectorQr(doc, URLS.home, qrCardX + 9, qrCardY + 6, 80);
  doc.font(FONT_SANS_BOLD).fontSize(7.3).fillColor(C.coral).text("skyttegaardvej.dk", qrCardX + 4, qrCardY + 90, {
    width: qrCardW - 8,
    align: "center",
    link: URLS.home,
    lineBreak: false
  });

  const leftCalloutW = qrCardX - (MARGIN_X + 20) - 16;
  doc.font(FONT_SANS_BOLD).fontSize(10.5).fillColor(C.ink).text("Om dette velkomstbrev", MARGIN_X + 20, calloutY + 18, {
    width: leftCalloutW
  });
  doc
    .font(FONT_SANS)
    .fontSize(9.0)
    .fillColor(C.body)
    .text(
      "Dokumentet gennemgår 12 centrale emner - fra nøglebrikker og affaldssortering til vedligeholdelse, forsikring, husorden, udlejning samt login til ISTA og HOFOR.\nScan QR-koden til højre for hurtig adgang til skyttegaardvej.dk.",
      MARGIN_X + 20,
      calloutY + 37,
      { width: leftCalloutW, lineGap: 2.2 }
    );
  doc
    .font(FONT_SANS_BOLD)
    .fontSize(9.2)
    .fillColor(C.coral)
    .text("Gå til indholdsfortegnelsen (Side 3) ->", MARGIN_X + 20, calloutY + 104, {
      goTo: "page-3",
      underline: false
    });

  // Self-service login shortcut box on page 2
  const loginBoxY = 542;
  const loginBoxH = 68;
  doc.save();
  doc.roundedRect(MARGIN_X, loginBoxY, contentW, loginBoxH, 6).lineWidth(0.8).fillAndStroke(C.cardBg, C.cardBorder);
  doc.roundedRect(MARGIN_X, loginBoxY, contentW, loginBoxH, 6).clip();
  doc.rect(MARGIN_X, loginBoxY, 3.5, loginBoxH).fillColor(C.coral).fill();
  doc.restore();
  doc.font(FONT_SANS_BOLD).fontSize(9.5).fillColor(C.ink).text("Varme og vand (ISTA & HOFOR)", MARGIN_X + 16, loginBoxY + 12, {
    width: contentW - 32
  });
  doc
    .font(FONT_SANS)
    .fontSize(8.7)
    .fillColor(C.body)
    .text(
      "Trin-for-trin hjælp til oprettelse og login for aflæsning af varme og vand på hjemmesiden:\n",
      MARGIN_X + 16,
      loginBoxY + 29,
      { width: contentW - 32, lineGap: 3.0, continued: true }
    )
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text("ISTA-login", { link: URLS.istaLogin, underline: true, continued: true })
    .font(FONT_SANS)
    .fillColor(C.body)
    .text("  •  ", { link: null, underline: false, continued: true })
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text("HOFOR-login", { link: URLS.hoforLogin, underline: true });

  // =========================================================================
  // SIDE 3: INDHOLDSFORTEGNELSE
  // =========================================================================
  doc.addPage();
  doc.addNamedDestination("page-3");
  addInnerChrome(doc, 3);

  doc.font(FONT_SANS_BOLD).fontSize(8.2).fillColor(C.coral).text("OVERBLIK", MARGIN_X, 66);
  doc.font(FONT_SERIF_BOLD).fontSize(22).fillColor(C.ink).text("Indholdsfortegnelse", MARGIN_X, 80);
  doc.font(FONT_SANS).fontSize(9.2).fillColor(C.muted).text("Klik på et afsnit herunder for at gå direkte til siden i velkomstbrevet.", MARGIN_X, 110);
  doc.moveTo(MARGIN_X, 130).lineTo(MARGIN_X + contentW, 130).lineWidth(1.2).strokeColor(C.coral).stroke();

  const tocItems = [
    { num: "•", title: "Introduktion - Kære nye ejer eller beboer", sub: "Velkomst, ejendommens 69 lejligheder, kælderrum og formål", pageLabel: "Side 4", dest: "page-4" },
    { num: "01", title: "Ejerforeningens hjemmeside", sub: "Central informationsportal på skyttegaardvej.dk", pageLabel: "Side 4", dest: "page-4" },
    { num: "02", title: "Bestyrelsen, DEAS samt ISTA & HOFOR", sub: "Opgavefordeling, kontakter og loginvejledninger", pageLabel: "Side 4", dest: "page-4" },
    { num: "03", title: "Nøglebrikker og adgang til ejendommen", sub: "Elektronisk adgang, bestilling og hurtig spærring", pageLabel: "Side 4-5", dest: "page-4" },
    { num: "04", title: "Affald og storskrald", sub: "Affaldsrum, miljøskab, storskraldsrum og sorteringsregler", pageLabel: "Side 5", dest: "page-5" },
    { num: "05", title: "Cykelparkering og bilparkering", sub: "Cykelkælder, venteliste, takster og DinParkering", pageLabel: "Side 5", dest: "page-5" },
    { num: "06", title: "Kælderrum og depotrum", sub: "Brugsret, de 11 ekstra rum til leje, venteliste og indboforsikring", pageLabel: "Side 5", dest: "page-5" },
    { num: "07", title: "Vaskeri", sub: "Andelsvaskeriforeningen FIVA i kælderen på Skyttegårdvej 9", pageLabel: "Side 6", dest: "page-6" },
    { num: "08", title: "Vedligeholdelse, indbrud og forsikring", sub: "Ejerens vs. foreningens ansvar, kælderrum, VVS og vandlukning", pageLabel: "Side 6", dest: "page-6" },
    { num: "09", title: "Husorden og vedtægter", sub: "Fælles retningslinjer og ejendommens grundlæggende regler", pageLabel: "Side 6", dest: "page-6" },
    { num: "10", title: "Udlejning af ejerlejligheder", sub: "Udlejningsblanket, helårsudlejning og Airbnb-grænser", pageLabel: "Side 7", dest: "page-7" },
    { num: "11", title: "Generalforsamling og prisblad", sub: "Referater, indkaldelser, årsregnskab, budget og prisblad", pageLabel: "Side 7", dest: "page-7" },
    { num: "12", title: "Lidt om nærområdet", sub: "Indkøb, bus, S-togstationer og grønne områder i Valby", pageLabel: "Side 7", dest: "page-7" },
    { num: "•", title: "Afslutningsvis & Kontakt", sub: "Fælles ansvar og direkte kontakt til bestyrelsen", pageLabel: "Side 7", dest: "page-7" }
  ];

  let tocY = 142;
  tocItems.forEach((item, idx) => {
    doc.save();
    doc.roundedRect(MARGIN_X, tocY + 2, 22, 20, 4).lineWidth(0.7).fillAndStroke(C.coralLight, C.coralBorder);
    doc.restore();
    doc.font(FONT_SANS_BOLD).fontSize(8.2).fillColor(C.coral).text(item.num, MARGIN_X, tocY + 7.5, {
      width: 22,
      align: "center",
      lineBreak: false
    });

    doc.font(FONT_SANS_BOLD).fontSize(9.5).fillColor(C.ink).text(item.title, MARGIN_X + 34, tocY + 1, {
      width: contentW - 104,
      goTo: item.dest,
      lineBreak: false
    });
    doc.font(FONT_SANS).fontSize(8.0).fillColor(C.muted).text(item.sub, MARGIN_X + 34, tocY + 14, {
      width: contentW - 104,
      goTo: item.dest,
      lineBreak: false
    });
    doc.font(FONT_SANS_BOLD).fontSize(8.8).fillColor(C.coral).text(item.pageLabel, MARGIN_X, tocY + 6, {
      width: contentW,
      align: "right",
      goTo: item.dest,
      lineBreak: false
    });

    tocY += 35;
    if (idx < tocItems.length - 1) {
      doc.moveTo(MARGIN_X, tocY - 4).lineTo(MARGIN_X + contentW, tocY - 4).lineWidth(0.4).strokeColor(C.line).stroke();
    }
  });

  // Bottom quick tip on page 3
  const tipY = 676;
  doc.save();
  doc.roundedRect(MARGIN_X, tipY, contentW, 56, 5).lineWidth(0.8).fillAndStroke(C.cardBg, C.cardBorder);
  doc.roundedRect(MARGIN_X, tipY, contentW, 56, 5).clip();
  doc.rect(MARGIN_X, tipY, 4, 56).fillColor(C.coral).fill();
  doc.restore();

  doc.font(FONT_SANS_BOLD).fontSize(9.2).fillColor(C.ink).text("Hurtig adgang til hjemmesiden", MARGIN_X + 16, tipY + 12, {
    width: contentW - 32
  });
  doc
    .font(FONT_SANS)
    .fontSize(8.6)
    .fillColor(C.body)
    .text("Alle røde ", MARGIN_X + 16, tipY + 29, { width: contentW - 32, continued: true })
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text('"Se her"', { continued: true })
    .font(FONT_SANS)
    .fillColor(C.body)
    .text("-links i dette dokument åbner direkte den relevante side på ", { continued: true })
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text("skyttegaardvej.dk", { link: URLS.home });

  // =========================================================================
  // SIDE 4: VELKOMMEN + 1 + 2 + 3 (start)
  // =========================================================================
  doc.addPage();
  doc.addNamedDestination("page-4");
  addInnerChrome(doc, 4);

  doc.font(FONT_SANS_BOLD).fontSize(17.5).fillColor(C.coral).text("VELKOMMEN", MARGIN_X, 62);
  doc.font(FONT_SANS_BOLD).fontSize(11.5).fillColor(C.coral).text("Ejerforeningen Skyttegårdvej 1 til 11 / Vigerslevvej 144 til 148", MARGIN_X, 85);
  doc.moveTo(MARGIN_X, 104).lineTo(MARGIN_X + contentW, 104).lineWidth(1.2).strokeColor(C.coral).stroke();

  const welcomeBoxY = 114;
  const welcomeBoxH = 52;
  doc.save();
  doc.rect(MARGIN_X, welcomeBoxY, contentW, welcomeBoxH).fillColor(C.coralLight).fill();
  doc.rect(MARGIN_X, welcomeBoxY, 3, welcomeBoxH).fillColor(C.coral).fill();
  doc.restore();
  doc.font(FONT_SANS_BOLD).fontSize(9.5).fillColor(C.ink).text("Kære nye ejer eller beboer", MARGIN_X + 12, welcomeBoxY + 9);
  doc
    .font(FONT_SANS)
    .fontSize(8.9)
    .fillColor(C.body)
    .text(
      "Velkommen til Ejerforeningen Skyttegårdvej 1 til 11 / Vigerslevvej 144 til 148. Vi er glade for at kunne byde dig velkommen til ejendommen og håber, at du bliver glad for at bo her.",
      MARGIN_X + 12,
      welcomeBoxY + 23,
      { width: contentW - 22, lineGap: 1.6 }
    );

  let y3 = welcomeBoxY + welcomeBoxH + 10;
  y3 = drawParagraph(
    doc,
    y3,
    "Ejerforeningen består af 69 ejerlejligheder fordelt på Skyttegårdvej 1 til 11 og Vigerslevvej 144 til 148 i Valby, hvor hver ejerlejlighed har brugsret til minimum et kælder-/loftsrum, som anvises og overdrages i forbindelse med salg. Henvendelse vedrørende kælder-/loftsrum sker til bestyrelsen."
  );
  y3 = drawParagraph(
    doc,
    y3,
    "Ejendommen har fælles have- og gårdarealer, cykelparkering i kælder og stativer, skralde- og storskraldsrum med miljøskab, ekstra kælderrum til leje samt egne parkeringspladser til biler og motorcykler. Foreningen administreres af DEAS i samarbejde med den valgte bestyrelse."
  );

  y3 += 3;
  y3 = drawSectionTitle(doc, y3, "1. Ejerforeningens hjemmeside");
  y3 = drawParagraph(doc, y3, "Vores hjemmeside er det centrale sted, hvor du finder opdateret information om ejerforeningen.");
  y3 = drawLinkLine(doc, y3, "Hjemmeside: ", "Se her", URLS.home);
  y3 = drawParagraph(doc, y3, "Her finder du blandt andet:", { after: 2 });
  y3 = drawNumberedList(
    doc,
    y3,
    [
      "Gældende husorden og vedtægter.",
      "Information om affald og storskrald.",
      "Bestilling af elektroniske nøglebrikker.",
      "Parkeringsmuligheder og ventelister.",
      "Leje af ekstra kælderrum og venteliste.",
      "Information om vedligeholdelse, kælderrum, indbrud og forsikring.",
      "Referater, regnskaber, budgetter og gældende prisblad.",
      "Kontaktoplysninger til bestyrelsen, DEAS samt loginvejledninger til ISTA og HOFOR."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );
  y3 = drawParagraph(doc, y3, "Vi anbefaler, at du gemmer hjemmesiden som bogmærke, så du altid nemt kan finde de relevante oplysninger.");

  y3 += 3;
  y3 = drawSectionTitle(doc, y3, "2. Bestyrelsen, DEAS samt ISTA og HOFOR");
  y3 = drawParagraph(
    doc,
    y3,
    "Bestyrelsen varetager blandt andet den overordnede drift, fællesarealer, husorden, parkeringspladser, kælderrum og ventelister. Bestyrelsen kan kontaktes på: bestyrelsen@skyttegaardvej.dk"
  );
  y3 = drawParagraph(
    doc,
    y3,
    "DEAS varetager den daglige ejendomsadministration, herunder ejerskifte, opkrævning af fællesudgifter, regnskab, økonomi og forsikringssager. DEAS e-mail: Kundeteam1@deas.dk / SANW@deas.dk  •  Telefon: 70 30 20 20."
  );

  doc
    .font(FONT_SANS_BOLD)
    .fontSize(8.9)
    .fillColor(C.ink)
    .text("ISTA og HOFOR (forbrug & selvbetjening): ", MARGIN_X, y3, { width: contentW, continued: true, lineGap: 1.8 })
    .font(FONT_SANS)
    .fillColor(C.body)
    .text("Se trin-for-trin vejledninger til login for varme/vand på kontaktsiden eller direkte her: ", { continued: true })
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text("ISTA-login", { link: URLS.istaLogin, underline: true, continued: true })
    .font(FONT_SANS)
    .fillColor(C.body)
    .text(" og ", { continued: true })
    .font(FONT_SANS_BOLD)
    .fillColor(C.coral)
    .text("HOFOR-login", { link: URLS.hoforLogin, underline: true });
  y3 = doc.y + 6;

  y3 = drawSectionTitle(doc, y3, "3. Nøglebrikker og adgang til ejendommen");
  y3 = drawParagraph(
    doc,
    y3,
    "Adgang til opgangene og de relevante fællesarealer sker via et elektronisk adgangssystem med personlige nøglebrikker eller nøglekort (bruges også til affaldsrummene)."
  );
  y3 = drawParagraph(
    doc,
    y3,
    "Ekstra nøglebrikker bestilles af ejeren eller faste beboere via hjemmesiden (prisen fremgår af det gældende prisblad og opkræves via DEAS)."
  );

  // =========================================================================
  // SIDE 5: 3 (slut) + 4 + 5 + 6
  // =========================================================================
  doc.addPage();
  doc.addNamedDestination("page-5");
  addInnerChrome(doc, 5);

  let y4 = 64;
  y4 = drawLabeledParagraph(
    doc,
    y4,
    "Vigtigt: ",
    "Hvis du mister en nøglebrik, skal du hurtigst muligt give besked til bestyrelsen, så den kan blive spærret. Oplys gerne brikkens nummer, hvis du har det."
  );
  y4 = drawLinkLine(doc, y4, "Læs mere og bestil her: ", "Se her", URLS.noegler);

  y4 += 4;
  y4 = drawSectionTitle(doc, y4, "4. Affald og storskrald");
  y4 = drawParagraph(doc, y4, "Ejendommen har affaldsrum (åbnes med din almindelige nøglebrik) på siden af Vigerslevvej 148 og mellem Skyttegårdvej 5 og 7.");
  y4 = drawLabeledParagraph(doc, y4, "Storskrald: ", "Storskraldsrummet er placeret ved Skyttegårdvej 5, ved kældernedgangen fra haven.");
  y4 = drawLabeledParagraph(
    doc,
    y4,
    "Miljøskab: ",
    "Miljøskabet er placeret i skraldeburet mellem Skyttegårdvej 5 og 7. Her afleveres bl.a. farligt affald såsom maling, batterier, kemikalier og småt elektronik."
  );
  y4 = drawParagraph(doc, y4, "Vigtige regler:", { bold: true, color: C.ink, after: 2 });
  y4 = drawNumberedList(
    doc,
    y4,
    [
      "Affald skal sorteres efter Københavns Kommunes gældende sorteringsordning.",
      "Affald må aldrig stilles ved siden af containerne, og containerlågene skal altid kunne lukkes helt.",
      "Større mængder affald og byggeaffald skal afleveres på genbrugspladsen.",
      "Ureglementeret henstilling af affald kan medføre et gebyr (se prisbladet)."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );
  y4 = drawLinkLine(doc, y4, "Se placeringer, billeder og yderligere information her: ", "Se her", URLS.affald);

  y4 += 4;
  y4 = drawSectionTitle(doc, y4, "5. Cykelparkering og bilparkering");
  y4 = drawLabeledParagraph(doc, y4, "Cykelparkering: ", "Det er gratis at parkere cykler i ejendommens cykelkældre og udendørs cykelstativer.");
  y4 = drawLabeledParagraph(
    doc,
    y4,
    "Bil- og motorcykelparkering: ",
    "Foreningens 9 bilpladser og 2 MC-pladser administreres af bestyrelsen med venteliste. Priser fremgår af prisbladet og opkræves månedligt via DEAS."
  );
  y4 = drawLabeledParagraph(
    doc,
    y4,
    "DinParkering (tlf. 70 20 89 70): ",
    "Holder en uvedkommende på din tildelte plads, skal du kontakte DinParkering. Hav pladsnummer og registreringsnummer klar."
  );
  y4 = drawLinkLine(doc, y4, "Læs mere om parkering og ventelister her: ", "Se her", URLS.parkering);

  y4 += 4;
  y4 = drawSectionTitle(doc, y4, "6. Kælderrum og depotrum");
  y4 = drawParagraph(
    doc,
    y4,
    "Hver lejlighed har brugsret til minimum et almindeligt kælder-/loftsrum (anvises og overdrages ved salg; henvendelse sker til bestyrelsen). Derudover råder foreningen over 11 ekstra kælderrum (3-27 m²), som beboerne kan leje via venteliste."
  );
  y4 = drawParagraph(doc, y4, "Vær opmærksom på følgende regler:", { bold: true, color: C.ink, after: 2 });
  y4 = drawNumberedList(
    doc,
    y4,
    [
      "Lejede kælderrum må kun benyttes af beboere og må ikke fremlejes eller anvendes til erhverv.",
      "Rum skal holdes aflåst. Opbevaring sker på eget ansvar (ejendele ved f.eks. tyveri samt egen hængelås dækkes af din indboforsikring).",
      "Vægge og eventuelle integrerede dørlåse tilhører foreningen (også ved indbrud), mens selvforskyldte skader som f.eks. boring i væggene påhviler ejeren/lejeren."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );
  y4 = drawLinkLine(doc, y4, "Se den aktuelle oversigt og venteliste her: ", "Se her", URLS.kaelderrum);

  // =========================================================================
  // SIDE 6: 7 + 8 + 9
  // =========================================================================
  doc.addPage();
  doc.addNamedDestination("page-6");
  addInnerChrome(doc, 6);

  let y5 = 64;
  y5 = drawSectionTitle(doc, y5, "7. Vaskeri");
  y5 = drawParagraph(
    doc,
    y5,
    "I kælderen på Skyttegårdvej 9 findes et vaskeri, som drives af Andelsvaskeriforeningen FIVA. FIVA er en selvstændig forening og ikke en del af ejerforeningens drift. Henvendelser om medlemskab og drift rettes direkte til FIVA på vaskeri@skyttegaardvej.dk."
  );

  y5 += 4;
  y5 = drawSectionTitle(doc, y5, "8. Vedligeholdelse, indbrud og forsikring");
  y5 = drawParagraph(
    doc,
    y5,
    "Den enkelte ejer/lejer har som udgangspunkt ansvaret for den indvendige vedligeholdelse af lejligheden samt egne forhold i kælderrum, bl.a.:"
  );
  y5 = drawNumberedList(
    doc,
    y5,
    [
      "Gulve, indvendige vægge og lofter.",
      "Indvendige døre, låse og beslag.",
      "Indvendig vedligeholdelse af vinduer.",
      "Sanitet, armaturer og radiatorer.",
      "Individuelle rørforgreninger og installationer inde i lejligheden samt lejlighedens elinstallationer.",
      "Kælderrum: egne hængelåse og tyveri af opbevarede ejendele (dækkes af indboforsikring) samt selvforskyldte skader som boring i vægge."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );

  y5 = drawParagraph(doc, y5, "Ejerforeningen varetager blandt andet:", { bold: true, color: C.ink, after: 2 });
  y5 = drawNumberedList(
    doc,
    y5,
    [
      "Facader, murværk, tag samt udvendig vedligeholdelse af vinduer og yderdøre.",
      "Fællesarealer, trappeopgange, dørtelefoner og ejendommens fælles adgangssystem.",
      "Fælles lodrette vand- og varmerør samt faldstammer frem til de individuelle forgreninger.",
      "Kælderrum: vægge i både almindelige depotrum og ekstra lejede kælderrum samt eventuelle integrerede dørlåse (låsekasse, hvor nøglen følger rummet), også ved indbrud."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );

  y5 = drawLinkLine(doc, y5, "Læs mere om vedligeholdelse, forsikring og vandlukning her: ", "Se her", URLS.vedligeholdelse);
  y5 = drawLabeledParagraph(
    doc,
    y5,
    "Vandlukning og VVS-arbejde (FLD tlf. 70 12 20 20): ",
    "Planlagt arbejde på vandinstallationer skal koordineres med autoriseret VVS (Finn L. & Davidsen A/S), og der skal ophænges varslingsseddel i opgangen mindst 3-5 dage før. Ved akut rørbrud lukkes afspærringshanen straks, og FLD døgnvagt kontaktes."
  );

  y5 += 4;
  y5 = drawSectionTitle(doc, y5, "9. Husorden og vedtægter");
  y5 = drawParagraph(
    doc,
    y5,
    "Husordenen fastlægger de fælles regler for hensyn, nattero, husdyrforbud og brug af fællesarealer, mens vedtægterne beskriver ejerforeningens formål, organisering, rettigheder og vedligeholdelsespligt. Vi opfordrer alle nye ejere og beboere til at sætte sig grundigt ind i begge dokumenter."
  );
  y5 = drawLinkLine(doc, y5, "Du finder husorden og vedtægter her: ", "Se her", URLS.husorden);

  // =========================================================================
  // SIDE 7: 10 + 11 + 12 + AFSLUTNINGSVIS
  // =========================================================================
  doc.addPage();
  doc.addNamedDestination("page-7");
  addInnerChrome(doc, 7);

  let y6 = 64;
  y6 = drawSectionTitle(doc, y6, "10. Udlejning af ejerlejligheder");
  y6 = drawParagraph(doc, y6, "Ejerforeningens vedtægter indeholder særlige regler for udlejning og fremleje:", { after: 2 });
  y6 = drawNumberedList(
    doc,
    y6,
    [
      "Almindelig udlejning eller udlån af hele lejligheden kræver bestyrelsens godkendelse via foreningens udlejningsblanket.",
      "Korttidsudlejning, f.eks. via Airbnb, må højst omfatte 4 separate udlejninger og maksimalt 30 dage sammenlagt pr. kalenderår.",
      "Ved korttidsudlejning skal bestyrelsen senest ved udlejningens start have oplyst lejerens navn, kontaktoplysninger og lejeperiode.",
      "Erhvervs- og hoteldrift er ikke tilladt, og lejede kælderrum eller parkeringspladser må ikke fremlejes særskilt."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );
  y6 = drawLinkLine(doc, y6, "Information og officiel udlejningsblanket findes her: ", "Se her", URLS.udlejning);

  y6 += 4;
  y6 = drawSectionTitle(doc, y6, "11. Generalforsamling og prisblad");
  y6 = drawParagraph(
    doc,
    y6,
    "Generalforsamlingen er ejerforeningens øverste besluttende organ og afholdes ordinært hvert forår (senest 5 måneder efter regnskabsårets udløb). Her behandles bl.a. årsregnskab, driftsbudget, forslag og beslutninger om ejendommens fremtid."
  );
  y6 = drawLinkLine(doc, y6, "Referater, indkaldelser, regnskaber, budget og gældende prisblad: ", "Se her", URLS.generalforsamling);

  y6 += 4;
  y6 = drawSectionTitle(doc, y6, "12. Lidt om nærområdet");
  y6 = drawParagraph(doc, y6, "Ejendommen ligger i det vestlige Valby tæt på daglige indkøb, offentlig transport og grønne områder:", { after: 2 });
  y6 = drawNumberedList(
    doc,
    y6,
    [
      "Dagli'Brugsen Skyttegården ca. 40 m fra ejendommen samt flere supermarkeder inden for 1,5 km.",
      "Bus 10 ved Landlystvej (ca. 65 m) samt S-tog fra Hvidovre, Danshøj og Ålholm Station.",
      "Vigerslevparken til gåture, løb og fritidsaktiviteter samt flere skoler i nærområdet."
    ],
    { fontSize: 8.7, lineGap: 1.4, itemGap: 1.6 }
  );

  y6 += 4;
  y6 = drawSectionTitle(doc, y6, "Afslutningsvis");
  y6 = drawParagraph(
    doc,
    y6,
    "Vi ønsker at skabe et godt, trygt og velfungerende bomiljø, hvor vi sammen passer på ejendommen og dens fælles faciliteter. Skulle du have spørgsmål eller opleve forhold, der kræver opmærksomhed, er du altid velkommen til at kontakte bestyrelsen."
  );
  y6 = drawParagraph(doc, y6, "Endnu en gang hjerteligt velkommen!\nMed venlig hilsen\nBestyrelsen - Ejerforeningen Skyttegårdvej 1 til 11 / Vigerslevvej 144 til 148", {
    bold: true,
    color: C.ink,
    after: 4
  });
  drawLinkLine(doc, y6, "E-mail: bestyrelsen@skyttegaardvej.dk  •  Hjemmeside: ", "Se her", URLS.home);

  doc.end();
  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  console.log(`Generated updated 7-page velkomstbrev PDF at ${outputPath}`);
}

generatePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
