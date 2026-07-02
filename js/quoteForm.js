/* ═══════════════════════════════════════════════════════════
   NAF — Quote Form  (js/quoteForm.js)
   PDF: Multi-page proposal matching NAF reference format
   Page 1 : Cover letter
   Page 2 : Appendix A – Commercial Bid / Rate Card
   Page 3+ : Appendix B – Contract Terms & Conditions
═══════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var SHEET_URL =
      "https://script.google.com/macros/s/AKfycbzlI6xN4kLIT1sA0hmN3gu2v0rohFcdLJkk-nbrUOF_ikXY-GmdgJWpkIZjraLmk4x_/exec";

    /* ── Salary data — Zone A grand totals (from Minimum_Wages_Breakup_Details_2.pdf) ── */
    var SD = {
      "Security Officer": { "8 HRS": 35978, "12 HRS": 53603 },
      "Asst. Security Officer": { "8 HRS": 33827, "12 HRS": 50280 },
      "Security Supervisor": { "8 HRS": 32212, "12 HRS": 47784 },
      "Chief Watchman / Elite": { "8 HRS": 31676, "12 HRS": 46955 },
      "Security Guard": { "8 HRS": 28069, "12 HRS": 41947 },
      Housekeeping: { "8 HRS": 21243, "12 HRS": 30050 },
      /* ── Per-day rate roles (stored as daily rate; monthly = fixed rate per person) ── */
      "Housekeeper-Male": {
        "8 HRS": 1250,
        "12 HRS": 1875,
        _daily: true,
        _monthly8: 28000,
        _monthly12: 28000,
      },
      "Housekeeper-Female": {
        "8 HRS": 950,
        "12 HRS": 1425,
        _daily: true,
        _monthly8: 24000,
        _monthly12: 24000,
      },
      "Event Security Guard": {
        "8 HRS": 2500,
        "12 HRS": 3750,
        _daily: true,
        _monthly8: 30000,
        _monthly12: 45000,
      },
      "Body Guard": {
        "8 HRS": 3500,
        "12 HRS": 5250,
        _daily: true,
        _monthly8: 40000,
        _monthly12: 60000,
      },
    };

    /* ── Full wage breakup data for Appendix B ── */
    var WB = {
      "Security Officer": {
        "12 HRS": {
          basic: 16104,
          da: 10192,
          spl: 13148,
          gross: 39444,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1265,
          bonus: 583,
          uni: 100,
          cl: 1297,
          nh: 973,
          subtotal: 7167,
          total: 46611,
          admin: 2331,
          agency: 4661,
          grand: 53603,
        },
        "8 HRS": {
          basic: 16104,
          da: 10192,
          spl: 0,
          gross: 26296,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1265,
          bonus: 583,
          uni: 100,
          cl: 865,
          nh: 648,
          subtotal: 6411,
          total: 32707,
          admin: 0,
          agency: 3271,
          grand: 35978,
        },
      },
      "Asst. Security Officer": {
        "12 HRS": {
          basic: 14336,
          da: 10192,
          spl: 12264,
          gross: 36792,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1180,
          bonus: 583,
          uni: 100,
          cl: 1210,
          nh: 907,
          subtotal: 6930,
          total: 43722,
          admin: 2186,
          agency: 4372,
          grand: 50280,
        },
        "8 HRS": {
          basic: 14336,
          da: 10192,
          spl: 0,
          gross: 24528,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1180,
          bonus: 583,
          uni: 100,
          cl: 806,
          nh: 605,
          subtotal: 6224,
          total: 30752,
          admin: 0,
          agency: 3075,
          grand: 33827,
        },
      },
      "Security Supervisor": {
        "12 HRS": {
          basic: 13008,
          da: 10192,
          spl: 11600,
          gross: 34800,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1116,
          bonus: 583,
          uni: 100,
          cl: 1144,
          nh: 858,
          subtotal: 6751,
          total: 41551,
          admin: 2078,
          agency: 4155,
          grand: 47784,
        },
        "8 HRS": {
          basic: 13008,
          da: 10192,
          spl: 0,
          gross: 23200,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1116,
          bonus: 583,
          uni: 100,
          cl: 763,
          nh: 572,
          subtotal: 6084,
          total: 29284,
          admin: 0,
          agency: 2928,
          grand: 32212,
        },
      },
      "Chief Watchman / Elite": {
        "12 HRS": {
          basic: 12567,
          da: 10192,
          spl: 11380,
          gross: 34139,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1095,
          bonus: 583,
          uni: 100,
          cl: 1122,
          nh: 842,
          subtotal: 6692,
          total: 40830,
          admin: 2042,
          agency: 4083,
          grand: 46955,
        },
        "8 HRS": {
          basic: 12567,
          da: 10192,
          spl: 0,
          gross: 22759,
          pf_ee: 1800,
          mediclaim_ee: 500,
          pt: 208,
          lw: 2,
          tot_ded: 2510,
          pf_er: 1950,
          mediclaim_er: 1000,
          grat: 1095,
          bonus: 583,
          uni: 100,
          cl: 748,
          nh: 561,
          subtotal: 6037,
          total: 28796,
          admin: 0,
          agency: 2880,
          grand: 31676,
        },
      },
      "Security Guard": {
        "12 HRS": {
          basic: 9915,
          da: 10192,
          spl: 10054,
          gross: 30161,
          pf_ee: 1800,
          esi_ee: 226,
          pt: 208,
          lw: 2,
          tot_ded: 2236,
          pf_er: 1950,
          esi_er: 980,
          grat: 967,
          bonus: 583,
          uni: 100,
          cl: 992,
          nh: 744,
          subtotal: 6316,
          total: 36476,
          admin: 0,
          agency: 3648,
          grand: 41947,
        },
        "8 HRS": {
          basic: 9915,
          da: 10192,
          spl: 0,
          gross: 20107,
          pf_ee: 1800,
          esi_ee: 151,
          pt: 208,
          lw: 2,
          tot_ded: 2161,
          pf_er: 1950,
          esi_er: 653,
          grat: 967,
          bonus: 583,
          uni: 100,
          cl: 661,
          nh: 496,
          subtotal: 5410,
          total: 25517,
          admin: 0,
          agency: 2552,
          grand: 28069,
        },
      },
      Housekeeping: {
        "12 HRS": {
          basic: 14690,
          da: 0,
          spl: 7345,
          gross: 22035,
          pf_ee: 1763,
          esi_ee: 165,
          pt: 208,
          lw: 2,
          tot_ded: 2138,
          pf_er: 1910,
          esi_er: 716,
          grat: 707,
          bonus: 583,
          uni: 100,
          cl: 724,
          nh: 543,
          subtotal: 5283,
          total: 27318,
          admin: 0,
          agency: 2732,
          grand: 30050,
        },
        "8 HRS": {
          basic: 14690,
          da: 0,
          spl: 0,
          gross: 14690,
          pf_ee: 1763,
          esi_ee: 110,
          pt: 208,
          lw: 2,
          tot_ded: 2083,
          pf_er: 1910,
          esi_er: 477,
          grat: 707,
          bonus: 583,
          uni: 100,
          cl: 483,
          nh: 362,
          subtotal: 4622,
          total: 19312,
          admin: 0,
          agency: 1931,
          grand: 21243,
        },
      },
    };

    var REQUIRED = [
      "qf_name",
      "qf_phone",
      "qf_role",
      "qf_hours",
      "qf_headcount",
      "qf_company",
    ];
    var ALL_FIELDS = [
      "qf_name",
      "qf_company",
      "qf_phone",
      "qf_email",
      "qf_service",
      "qf_property",
      "qf_city",
      "qf_area",
      "qf_role",
      "qf_hours",
      "qf_headcount",
      "qf_message",
    ];

    var form = document.getElementById("quoteForm");
    var btn = document.getElementById("qf_btn");
    var btnText = document.getElementById("qf_btn_text");
    var btnIcon = document.getElementById("qf_btn_icon");
    var spinner = document.getElementById("qf_btn_spinner");
    if (!form) return;

    var calcData = null;

    function $id(id) {
      return document.getElementById(id);
    }
    function gval(id) {
      var el = $id(id);
      return el ? el.value : "";
    }
    function inr(n) {
      if (!n || n <= 0) return "--";
      var s = String(Math.trunc(n));
      if (s.length <= 3) return "Rs." + s;
      var last3 = s.slice(-3),
        rest = s.slice(0, -3),
        parts = [];
      while (rest.length > 0) {
        parts.unshift(rest.slice(-2));
        rest = rest.slice(0, -2);
      }
      return "Rs." + parts.join(",") + "," + last3;
    }

    /* ── Button state ── */
    function setLoading(on) {
      btn.disabled = on;
      btn.style.opacity = on ? "0.8" : "1";
      btn.style.cursor = on ? "not-allowed" : "pointer";
      if (btnText)
        btnText.innerHTML = on
          ? "Submitting&hellip;"
          : "Submit Request &amp; Download Proposal";
      if (btnIcon) btnIcon.style.display = on ? "none" : "inline";
      if (spinner) spinner.style.display = on ? "inline-block" : "none";
    }
    function refreshButtonState() {
      var ok = REQUIRED.every(function (id) {
        return ($id(id) || { value: "" }).value.trim() !== "";
      });
      btn.disabled = !ok;
      btn.style.opacity = ok ? "1" : "0.5";
      btn.style.cursor = ok ? "pointer" : "not-allowed";
    }

    /* ── Toast ── */
    function showToast(msg, type) {
      var t = $id("toastMsg");
      if (!t) return;
      t.innerHTML =
        type === "error"
          ? '<i class="bi bi-exclamation-circle-fill me-2"></i>' + msg
          : '<i class="bi bi-check-circle-fill me-2"></i>' + msg;
      t.style.background =
        type === "error"
          ? "linear-gradient(135deg,#e74c3c,#c0392b)"
          : "linear-gradient(135deg,#00ADAA,#007a78)";
      t.classList.add("show");
      setTimeout(function () {
        t.classList.remove("show");
      }, 4000);
    }

    /* ── Field errors ── */
    function setFieldError(el, msg) {
      el.classList.add("is-invalid");
      var e = el.parentElement
        ? el.parentElement.querySelector(".naf-field-error")
        : null;
      if (e) {
        e.textContent = msg;
        e.style.display = "block";
      }
    }
    function clearFieldError(el) {
      if (!el) return;
      el.classList.remove("is-invalid");
      el.classList.remove("error");
      var e = el.parentElement
        ? el.parentElement.querySelector(".naf-field-error")
        : null;
      if (e) e.style.display = "none";
    }

    /* ── Validate ── */
    function validate() {
      var valid = true,
        first = null;
      var ne = $id("qf_name"),
        nv = ne ? ne.value.trim() : "";
      if (!nv) {
        setFieldError(ne, "Full name is required.");
        if (!first) first = ne;
        valid = false;
      } else if (nv.length < 3) {
        setFieldError(ne, "Name must be at least 3 characters.");
        if (!first) first = ne;
        valid = false;
      } else if (!/^[a-zA-Z\s.'"-]+$/.test(nv)) {
        setFieldError(ne, "Name should contain letters only.");
        if (!first) first = ne;
        valid = false;
      } else {
        clearFieldError(ne);
      }
      var pe = $id("qf_phone"),
        pr = pe ? pe.value.trim() : "",
        pd = pr.replace(/\D/g, "");
      if (!pr) {
        setFieldError(pe, "Phone number is required.");
        if (!first) first = pe;
        valid = false;
      } else if (pd.length < 10) {
        setFieldError(pe, "Enter a valid 10-digit phone number.");
        if (!first) first = pe;
        valid = false;
      } else if (pd.length > 12) {
        setFieldError(pe, "Phone number seems too long.");
        if (!first) first = pe;
        valid = false;
      } else {
        clearFieldError(pe);
      }
      var ee = $id("qf_email"),
        ev = ee ? ee.value.trim() : "";
      if (ev && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ev)) {
        setFieldError(ee, "Enter a valid email (e.g. you@company.com).");
        if (!first) first = ee;
        valid = false;
      } else {
        clearFieldError(ee);
      }
      if (!valid) {
        showToast(
          "Please fix the highlighted fields before submitting.",
          "error",
        );
        if (first) {
          first.focus();
          first.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
      return valid;
    }

    /* ── Reset ── */
    function resetForm() {
      form.reset();
      ALL_FIELDS.forEach(function (id) {
        clearFieldError($id(id));
      });
      var p = $id("qfCalcResult");
      if (p) p.style.display = "none";
      calcData = null;
      refreshButtonState();
    }

    /* ── Calc ── */
    function runCalc() {
      var role = gval("qf_role"),
        hrs = gval("qf_hours"),
        hc = parseInt(gval("qf_headcount") || "0", 10);
      var panel = $id("qfCalcResult");
      if (!role || !hrs || !hc || hc < 1) {
        if (panel) panel.style.display = "none";
        calcData = null;
        refreshButtonState();
        return;
      }
      var roleData = SD[role];
      if (!roleData || !roleData[hrs]) {
        if (panel) panel.style.display = "none";
        calcData = null;
        refreshButtonState();
        return;
      }

      var isDaily = !!roleData._daily;
      var rateVal =
        roleData[
          hrs
        ]; /* per-day for daily roles; per-person/month for statutory roles */
      var perPerson, perDay, monthly, annual;

      if (isDaily) {
        perDay = rateVal;
        /* Use fixed monthly rate from SD if available, else fall back to daily × 26 */
        var fixedMonthly =
          hrs === "8 HRS"
            ? roleData._monthly8 || perDay * 26
            : roleData._monthly12 || perDay * 26;
        perPerson = fixedMonthly;
        monthly = fixedMonthly * hc;
        annual = monthly * 12;
      } else {
        perDay = null;
        perPerson = rateVal;
        monthly = perPerson * hc;
        annual = monthly * 12;
      }

      calcData = {
        role: role,
        hrs: hrs,
        hc: hc,
        perPerson: perPerson,
        perDay: perDay,
        isDaily: isDaily,
        monthly: monthly,
        annual: annual,
      };

      var rl = $id("calcRoleLabel");
      if (rl) rl.textContent = role;

      var sb = $id("calcShiftBadge");
      if (sb) sb.textContent = hrs;

      var hd = $id("calcHeadcountDisplay");
      if (hd) hd.textContent = hc + " person" + (hc > 1 ? "s" : "");

      /* Per-day row — daily-rate roles only */
      var pdRow = $id("calcPerDayRow");
      var pdVal = $id("calcPerDayDisplay");
      if (pdRow) pdRow.style.display = isDaily ? "" : "none";
      if (pdVal && isDaily) pdVal.textContent = inr(perDay) + " / day";

      /* Monthly / highlight row — always shown */
      var md = $id("calcMonthlyDisplay");
      var tl = $id("calcTotalLabel");
      var hlRow = md ? md.closest(".qf-calc-total-highlight") : null;
      if (hlRow) hlRow.style.display = "";
      if (tl) tl.textContent = "Total Cost / Month";
      if (md) md.textContent = inr(monthly) + " / month";

      if (panel) panel.style.display = "";
      refreshButtonState();
    }

    /* ── Service code ── */
    function getSvcCode() {
      var el = $id("qf_service");
      if (!el) return "FM";
      return el.value && el.value !== "" ? el.value : "FM";
    }

    /* ── Ref number ── */
    function padSeq(n) {
      var s = String(n);
      while (s.length < 3) s = "0" + s;
      return s;
    }
    function buildRefFallback(code) {
      var now = new Date(),
        seq = padSeq(Math.floor(Math.random() * 900) + 1);
      var d = now.getDate(),
        mo = now.getMonth() + 1;
      return (
        "NAF/" +
        seq +
        "-" +
        (d < 10 ? "0" : "") +
        d +
        (mo < 10 ? "0" : "") +
        mo +
        "/" +
        code +
        "/" +
        now.getFullYear()
      );
    }
    function fetchRef(cb) {
      var code = getSvcCode();
      fetch(SHEET_URL + "?action=nextRef&svc=" + encodeURIComponent(code), {
        method: "GET",
        redirect: "follow",
      })
        .then(function (r) {
          if (!r.ok) throw 0;
          return r.json();
        })
        .then(function (d) {
          cb(
            d && d.refNum && /^NAF\/\d+/.test(d.refNum)
              ? d.refNum
              : buildRefFallback(code),
          );
        })
        .catch(function () {
          cb(buildRefFallback(code));
        });
    }

    function buildPDF(fv, headerImg, footerImg, thirdPageImg, signImg) {
      var jsPDF = window.jspdf && window.jspdf.jsPDF;
      if (!jsPDF) {
        console.warn("jsPDF not loaded");
        return null;
      }

      var doc = new jsPDF({ unit: "mm", format: "a4" });
      var PW = 210,
        PH = 297;

      /* ── Image-derived layout constants
         imgheader.png : 1080×434px natural = 84.4mm, clamped to 55mm so
                         all cover-letter content fits on one page
         imgfooter.png : 1080×172px → 33.4mm                              */
      var HDR_H = 65; /* clamped for single-page fit */
      var FTR_H = Math.round(((PW * 172) / 1080) * 10) / 10; /* 33.4 mm  */
      var FTR_Y = PH - FTR_H; /* 263.6 mm */
      var CONT_Y = HDR_H + 5; /* 58 mm    */
      var CONT_B = FTR_Y ; /* 261.6 mm */
      var ML = 14,
        MR = 14;
      var TW = PW - ML - MR; /* 182 mm   */

      /* Right-column address block is baked into imgheader.png (top 55mm only).
         Body content below header uses full text width with no right-column overlap. */
      var RCX = 130; /* used only for date alignment on ref line */
      var BODY_W = TW; /* 182mm — full width for all body text     */

      /* ── Colours (extracted from reference PDF pixel samples) ── */
      var TEAL = [0, 173, 170]; /* #00ADAA  table headers, Grand Total  */
      var NAVY = [1, 1, 125]; /* #113a74  bold headings, table head   */
      var ORANGE = [204, 102, 0]; /* #CC6600  scope labels, bullets       */
      var RED = [255, 0, 0]; /* #FF0000  red text                     */
      var DGREY = [60, 60, 60]; /* body text                            */
      var LGREY = [220, 220, 220]; /* table grid lines                     */
      var LTEAL = [232, 248, 248]; /* Sub Total / GST rows                 */
      var LTEAL2 = [245, 252, 252]; /* Total Head count row                 */
      var WHITE = [255, 255, 255];
      var BLACK = [0, 0, 0];
      var SANDAL = [253, 246, 201]; /* #FDF6C9 */
      var BLACK = [0, 0, 0];

      /* ── Typography — tightened to fit all content on page 1 ── */
      var FS_H1 = 12;
      var FS_H2 = 9.5; /* slightly smaller than 10 */
      var FS_BODY = 8.8; /* slightly smaller than 9  */
      var FS_SM = 8;
      var LH = 4.3; /* reduced from 4.8 — single-page key */
      var LH_SM = 4.0;
      var GAP_P = 1.5; /* reduced paragraph gap    */
      var GAP_S = 3.5; /* reduced section gap      */

      /* ── Helpers ── */
      function sf(style, size, col) {
        doc.setFont("helvetica", style);
        doc.setFontSize(size);
        doc.setCharSpace(0);
        if (col) doc.setTextColor(col[0], col[1], col[2]);
      }
      function wrap(txt, x, y, w, lh) {
        var lines = doc.splitTextToSize(txt, w);
        doc.text(lines, x, y);
        return y + lines.length * (lh || LH);
      }

      /* ── Date string ── */
      var now = new Date(),
        day = now.getDate();
      var sfx =
        day === 1 || day === 21 || day === 31
          ? "st"
          : day === 2 || day === 22
            ? "nd"
            : day === 3 || day === 23
              ? "rd"
              : "th";
      var MOS = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      var dateStr =
        day + sfx + " " + MOS[now.getMonth()] + " " + now.getFullYear();

      /* ── Header & Footer image drawers ── */
      function drawHeader() {
        if (headerImg) {
          doc.addImage(headerImg, "PNG", 0, 0, PW, HDR_H);
        } else {
          /* Fallback text header */
          doc.setFillColor(NAVY[0], NAVY[1], NAVY[2]);
          doc.rect(0, 0, PW, 20, "F");
          sf("bold", 11, WHITE);
          doc.text("NAF FACILITY MANAGEMENT & SECURITY PVT. LTD.", PW / 2, 13, {
            align: "center",
          });
        }
      }
      function drawFooter() {
        if (footerImg) {
          doc.addImage(footerImg, "PNG", 0, FTR_Y, PW, FTR_H);
        } else {
          doc.setFillColor(NAVY[0], NAVY[1], NAVY[2]);
          doc.rect(0, FTR_Y, PW, FTR_H, "F");
          sf("normal", 7, WHITE);
          doc.text(
            "receptionind@alfareedagroupintl.com  |  www.alfareedagroupintl.com",
            PW / 2,
            FTR_Y + 10,
            { align: "center" },
          );
        }
      }

      /* ── Signature image helper ── */
      function drawSign(x, y) {
        if (signImg) {
          var sw = 34,
            sh = Math.round((sw * 72) / 196); /* 34 × 12.5mm */
          doc.addImage(signImg, "PNG", x, y, sw, sh);
          return y + sh + 2;
        }
        return y + 6;
      }

      /* ── y-guard: add new page if not enough room ── */
      var y = CONT_Y;
      function needPage(needed) {
        if (y + needed > CONT_B) {
          drawFooter();
          doc.addPage();
          drawHeader();
          drawFooter();
          y = CONT_Y;
        }
      }

      /* ════════════════════════════════════════════════════════════════
         PAGE 1 — COVER LETTER
         Reference: sample PDF page 1
         - Header image full width at top
         - Footer image full width at bottom
         - Content sits within CONT_Y → CONT_B, left column only (BODY_W)
           (right column is baked into the header image)
      ════════════════════════════════════════════════════════════════ */
      drawHeader();
      drawFooter();
      y = CONT_Y;

      /* Ref number + Date — same line, ref left, date right of left column */
      sf("bold", FS_BODY, BLACK);
      doc.text("Ref: " + fv.refNum, ML, y);
      doc.text(dateStr, RCX - 8, y, { align: "right" });
      y += GAP_S + 1;

      /* To block */
      sf("bold", FS_BODY, BLACK);
      doc.text("To", ML, y);
      y += LH + 0.5;
      if (fv.company) {
        sf("bold", FS_BODY, BLACK);
        doc.text(fv.company + ",", ML, y);
        y += LH;
      }
      if (fv.address) {
        sf("normal", FS_BODY, DGREY);
        var addrLines = doc.splitTextToSize(fv.address + ",", BODY_W);
        doc.text(addrLines, ML, y);
        y += addrLines.length * LH;
      }
      if (fv.city) {
        sf("normal", FS_BODY, DGREY);
        doc.text(fv.city + ".", ML, y);
        y += LH;
      }
      y += GAP_P + 1;

      /* Kind Attn — matches reference exactly: bold name, teal email, normal phone */
      sf("bold", FS_BODY, BLACK);
      var attnPre = "Kind Attn: " + fv.name + "- ";
      doc.text(attnPre, ML, y);
      var cx = ML + doc.getTextWidth(attnPre);
      if (fv.email) {
        sf("normal", FS_BODY, NAVY);
        doc.text(fv.email, cx, y);
        cx += doc.getTextWidth(fv.email);
      }
      if (fv.phone) {
        sf("normal", FS_BODY, BLACK);
        doc.text(" -" + fv.phone, cx, y);
      }
      y += GAP_S + 2;

      /* Subject line — bold underlined */
      sf("bold", FS_BODY, DGREY);
      var subj = "Proposal for Security & Facility Managed services - Reg";
      doc.text(subj, ML, y);
      doc.setDrawColor(DGREY[0], DGREY[1], DGREY[2]);
      doc.setLineWidth(0.4);
      doc.line(ML, y + 1, ML + doc.getTextWidth(subj), y + 1);
      y += GAP_S + 2;

      /* Greetings — grey bold then orange/teal bold on next line */
      sf("bold", FS_H2, DGREY);
      doc.text(
        "Greetings from NAF FACILITY MANAGEMENT & SECURITY PVT.LTD.,",
        ML,
        y,
      );
      y += LH + 0.5;
      sf("bold", FS_H2, ORANGE);
      doc.text("(SUBSIDIARY OF AL NAJMA AL FAREEDA INTL. GROUP UAE)", ML, y);
      y += LH + GAP_P + 2;

      /* Intro paragraph 1 */
      sf("normal", FS_BODY, DGREY);
      y = wrap(
        "We are pleased to submit our proposal for providing comprehensive " +
          (fv.service || "Security & Facility Management Services") +
          " for your esteemed organization.",
        ML,
        y,
        BODY_W,
        LH,
      );
      y += GAP_P + 1;

      /* Intro paragraph 2 — "NAF FM & SECURITY PVT.LTD., ..." in bold */
      var p2pre =
        "Further to your enquiry, I am here with you sharing the commercials for your kind consideration. Meanwhile, I would like to take this opportunity to introduce ";
      var p2bold =
        "NAF FM & SECURITY PVT.LTD., (A Subsidiary of AL NAJMA AL FAREEDA INTL. FACILITIES MGMT SERVICES., DUBAI),";
      var p2rest =
        " an ISO 9001, ISO 14001 & OHSAS 18001 Certified by TUV NORD and a professionally Managed Organization providing Comprehensive Security services and Integrated Facility Management solutions to Corporates, Commercial establishments, residential complexes and industrial facilities.";

      /* Render as a continuous flow: measure each segment and line-wrap manually */
      var p2full = p2pre + p2bold + p2rest;
      /* Step 1: render normal text up to the bold phrase */
      sf("normal", FS_BODY, DGREY);
      var preLines = doc.splitTextToSize(p2pre, BODY_W);
      /* Last pre-line may be partial — measure its width to know where bold starts */
      var lastPreLine = preLines[preLines.length - 1];
      var lastPreW = doc.getTextWidth(lastPreLine);
      /* Render all pre-lines except the last one normally */
      if (preLines.length > 1) {
        doc.text(preLines.slice(0, -1), ML, y);
        y += (preLines.length - 1) * LH;
      }
      /* Step 2: flow bold phrase inline after the partial last pre-line */
      var boldStartX = ML + lastPreW;
      var boldWords = p2bold.split(" ");
      var curX = boldStartX;
      var curY = y;
      sf("normal", FS_BODY, DGREY);
      doc.text(lastPreLine, ML, curY); /* draw the partial pre-line */
      sf("bold", FS_BODY, DGREY);
      boldWords.forEach(function (word) {
        var ww = doc.getTextWidth(word + " ");
        if (curX + ww > ML + BODY_W + 1) {
          curY += LH;
          curX = ML;
        }
        doc.text(word + " ", curX, curY);
        curX += ww;
      });
      /* Step 3: flow rest text inline after bold */
      sf("normal", FS_BODY, DGREY);
      var restWords = p2rest.split(" ");
      restWords.forEach(function (word) {
        var ww = doc.getTextWidth(word + " ");
        if (curX + ww > ML + BODY_W + 1) {
          curY += LH;
          curX = ML;
        }
        doc.text(word + " ", curX, curY);
        curX += ww;
      });
      y = curY + LH;
      y += GAP_S;

      /* Scope of Services */
      needPage(44);
      sf("bold", FS_BODY, NAVY);
      doc.text("Scope of Services provided in INDIA.", ML, y);
      y += LH + 0.5;
      [
        "Trained Security Guards and Supervisors",
        "Tech enables Security Solutions",
        "House Keeping & Janitorial Services",
        "Need based office & residential maintenance support.",
        "Total Property Management with includes Soft and Hard services.",
      ].forEach(function (s) {
        needPage(7);
        sf("bold", FS_BODY, NAVY);
        doc.text("*", ML + 1, y);
        sf("normal", FS_BODY, DGREY);
        var ln = doc.splitTextToSize(s, BODY_W - 8);
        doc.text(ln, ML + 7, y);
        y += ln.length * LH + 0.5;
      });
      y += GAP_S - 0.5;

      /* Few of our Long-standing clients — two column grid */
      needPage(34);
      sf("bold", FS_BODY, NAVY);
      doc.text(
        "Few of our Long-standing clients in Chennai \u2013 Tamil Nadu.",
        ML,
        y,
      );
      y += LH + 0.5;
      var clients = [
        "APEEJAY BUSINESS CENTER",
        "TANISHQ JEWELLERY",
        "HOTEL SAKTHI PARK INN",
        "ABT MARUTI LIMITED",
        "G SQUARE REALITIES",
        "AUDI, MAHINDRA & MAHINDRA, HONDA",
        "ARIHANT FOUNDATIONS",
        "",
      ];
      var colW2 = BODY_W / 2;
      for (var ci = 0; ci < clients.length; ci += 2) {
        needPage(7);
        if (clients[ci]) {
          sf("bold", FS_BODY, NAVY);
          doc.text("*", ML + 1, y);
          sf("normal", FS_BODY, DGREY);
          doc.text(clients[ci], ML + 7, y);
        }
        if (clients[ci + 1]) {
          sf("bold", FS_BODY, NAVY);
          doc.text("*", ML + colW2 + 1, y);
          sf("normal", FS_BODY, DGREY);
          var rln = doc.splitTextToSize(clients[ci + 1], colW2 - 8);
          doc.text(rln, ML + colW2 + 7, y);
        }
        y += LH + 0.4;
      }
      y += GAP_S - 0.5;

      /* Thanks & Regards + signature block */
      needPage(46);
      sf("normal", FS_BODY, BLACK);
      doc.text("Thanks & Regards", ML, y);
      y += LH + 1.5;
      y = drawSign(ML, y);
      sf("bold", FS_H2, NAVY);
      doc.text("Sathya Gopi R", ML, y);
      y += LH;
      sf("normal", FS_BODY, DGREY);
      doc.text("General Manager - India", ML, y);
      y += LH;
      doc.text("M: +91-7397772202", ML, y);
      y += GAP_S;

      /* Enclosures */
      sf("bold", FS_BODY, BLACK);
      doc.text("Encl:", ML, y);
      sf("normal", FS_BODY, DGREY);
      doc.text("Appendix A- Commercial Bid- Rate Card", ML + 14, y);
      y += LH;
      doc.text("Appendix B  - Contract Terms", ML + 14, y);

      /* ════════════════════════════════════════════════════════════════
         PAGE 2 — APPENDIX A: COMMERCIAL BID / RATE CARD
         Reference: sample PDF page 2 — 8-row table, totals, sign block
      ════════════════════════════════════════════════════════════════ */
      doc.addPage();
      drawHeader();
      drawFooter();
      y = CONT_Y + 3;

      /* APPENDIX A centred heading */
      sf("bold", FS_H1, BLACK);
      doc.text("APPENDIX A", PW / 2, y, { align: "center" });
      y += 7;
      sf("bold", FS_H2, RED);
      doc.text(
        "Commercial Bid \u2013 Security & Facility Managed Services \u2013 Rate Card",
        PW / 2,
        y,
        { align: "center" },
      );
      y += 10;

      /* Build table rows — user's selected role fills row 1, rest are named defaults */
      var ROLE_LIST = [
        "Asst. Security Officer/ASO-Male-Civilian",
        "Security Guard- Male- Civilian",
        "Security Guard \u2013 Male-Civilian",
        "House Keeper - Male",
        "House Keeper - Female",
        "Office Boy",
        "Pantry Assistant",
        "Multi Skilled Technician",
      ];

      var tableRows = [];
      var subTotal = 0,
        totalHC = 0;

      if (fv.calc) {
        /* Row 1 = user's selection with real data */
        var isDaily = fv.calc.isDaily;
        var rateDisp = isDaily ? "-" : inr(fv.calc.perPerson);
        tableRows.push([
          "1",
          fv.calc.role,
          String(fv.calc.hc),
          fv.city || "",
          rateDisp,
          inr(fv.calc.monthly),
        ]);
        subTotal = fv.calc.monthly;
        totalHC = fv.calc.hc;
        /* Remaining rows as blanks */
        for (var ri = 0; ri < ROLE_LIST.length - 1; ri++) {
          tableRows.push([
            String(ri + 2),
            ROLE_LIST[ri + 1],
            "-",
            "-",
            "-",
            "-",
          ]);
        }
      } else {
        ROLE_LIST.forEach(function (r, i) {
          tableRows.push([String(i + 1), r, "-", "-", "-", "-"]);
        });
      }

      var gstAmt = Math.trunc(subTotal * 0.18);
      var grandTot = subTotal + gstAmt;

      
      doc.autoTable({
        startY: y,
        head: [
          [
            { content: "S.No", styles: { halign: "center" } },
            { content: "Manpower Category", styles: { halign: "center" } },
            { content: "Proposed\nHead count", styles: { halign: "center" } },
            { content: "Place of deployment", styles: { halign: "center" } },
            { content: "Rate/Month\n(Rs.)", styles: { halign: "center" } },
            { content: "Total/Month\n(Rs.)", styles: { halign: "center" } },
          ],
        ],
        body: tableRows,
        foot: [
          /* Total head count row */
          [
            {
              content: "Total Head count",
              colSpan: 2,
              styles: {
                fontStyle: "bold",
                textColor: NAVY,
                halign: "center",
                fillColor: WHITE,
                lineColor: LGREY,
                lineWidth: 0.3,
              },
            },
            {
              content: totalHC ? String(totalHC) : "",
              styles: {
                fontStyle: "bold",
                textColor: NAVY,
                halign: "center",
                fillColor: WHITE,
                lineColor: LGREY,
                lineWidth: 0.3,
              },
            },
            {
              content: "",
              styles: { fillColor: WHITE, lineColor: LGREY, lineWidth: 0.3 },
            },
            {
              content: "Sub Total",
              styles: {
                fontStyle: "bold",
                fillColor: SANDAL,
                halign: "center",
                textColor: BLACK,
                lineColor: LGREY,
                lineWidth: 0.6,
              },
            },
            {
              content: inr(subTotal),
              styles: {
                fontStyle: "bold",
                fillColor: SANDAL,
                halign: "center",
                textColor: BLACK,
                lineColor: LGREY,
                lineWidth: 0.3,
              },
            },
          ],
          [
            {
              content: "",
              colSpan: 4,
              styles: { fillColor: WHITE, lineColor: LGREY, lineWidth: 0.3 },
            },
            {
              content: "Add GST @ 18%",
              styles: {
                fontStyle: "bold",
                fillColor: SANDAL,
                halign: "center",
                textColor: BLACK,
                lineColor: LGREY,
                lineWidth: 0.6,
              },
            },
            {
              content: inr(gstAmt),
              styles: {
                fontStyle: "bold",
                fillColor: SANDAL,
                halign: "center",
                textColor: BLACK,
                lineColor: LGREY,
                lineWidth: 0.3,
              },
            },
          ],
          [
            {
              content: "",
              colSpan: 4,
              styles: { fillColor: WHITE, lineColor: LGREY, lineWidth: 0.3 },
            },
            {
              content: "Grand Total",
              styles: {
                fontStyle: "bold",
                fillColor: SANDAL,
                halign: "center",
                textColor: NAVY,
                lineColor: LGREY,
                lineWidth: 0.3,
              },
            },
            {
              content: inr(grandTot),
              styles: {
                fontStyle: "bold",
                fillColor: SANDAL,
                halign: "center",
                textColor: NAVY,
                lineColor: LGREY,
                lineWidth: 0.3,
              },
            },
          ],
        ],
        headStyles: {
          fillColor: NAVY,
          textColor: WHITE,
          fontStyle: "bold",
          fontSize: FS_BODY,
          lineColor: WHITE,
          lineWidth: 0.4,
          cellPadding: 3.5,
        },
        bodyStyles: {
          fontSize: FS_BODY,
          textColor: DGREY,
          lineColor: LGREY,
          lineWidth: 0.3,
          cellPadding: 3,
        },
        footStyles: {
          fontSize: FS_BODY,
          lineColor: LGREY,
          lineWidth: 0.3,
          cellPadding: 3.2,
        },
        columnStyles: {
          0: { cellWidth: 13, halign: "center" },
          1: { cellWidth: 52, halign: "left" },
          2: { cellWidth: 25, halign: "center" },
          3: { cellWidth: 36, halign: "center" },
          4: { cellWidth: 28, halign: "center" },
          5: { cellWidth: 33, halign: "center" },
        },
        margin: { left: ML, right: MR },
        styles: { font: "helvetica", cellPadding: 1 },
        theme: "grid",
        didParseCell: function (data) {
          /* Alternating row shading — light teal on odd body rows */
          if (data.section === "body" && data.row.index % 2 === 1) {
            data.cell.styles.fillColor = [255, 255, 255];
          }
        },
      });
      y = doc.lastAutoTable.finalY + 5;

      /* Footnote asterisk note */
      sf("italic", FS_SM, DGREY);
      y = wrap(
        "*The above rates are inclusive of Uniform, Transportation, accommodation ( If any) , " +
          "Statutory payments like PF/ESI , administrative and Consultancy fees.",
        ML,
        y,
        TW,
        LH_SM,
      );
      y += GAP_S + 2;

      /* Thanks & Regards + signature (Appendix A page) */
      sf("normal", FS_BODY, BLACK);
      doc.text("Thanks & Regards", ML, y);
      y += LH + 2;
      y = drawSign(ML, y);
      sf("bold", FS_H2, NAVY);
      doc.text("Sathya Gopi R", ML, y);
      y += LH;
      sf("normal", FS_BODY, DGREY);
      doc.text("General Manager \u2013 India", ML, y);
      y += LH;
      doc.text("Mobile: +91 73977 72202", ML, y);

      /* Page label — bottom right above footer, matching reference exactly */
      sf("normal", FS_SM, DGREY);
      doc.text("Appendix A \u2013 Page 1 of 1", PW - MR, CONT_B - 1, {
        align: "right",
      });

      /* ════════════════════════════════════════════════════════════════
         PAGE 3 — STATIC: APPENDIX B CONTRACT TERMS (3rdpage.png)
         Rendered as full-page image — no header/footer drawn over it
         (the 3rdpage.png already contains its own header and footer)
      ════════════════════════════════════════════════════════════════ */
      doc.addPage();
      if (thirdPageImg) {
        /* Stretch the 1067×1600px image to fill full A4 (210×297mm) */
        doc.addImage(thirdPageImg, "PNG", 0, 0, PW, PH);
      } else {
        /* Fallback if image failed to load */
        drawHeader();
        drawFooter();
        y = CONT_Y;
        sf("bold", FS_H1, BLACK);
        doc.text("APPENDIX B", PW / 2, y, { align: "center" });
        y += 7;
        sf("bold", FS_H1, ORANGE);
        doc.text("CONTRACT TERMS & CONDITIONS", PW / 2, y, { align: "center" });
      }

      return doc;
    }

    /* ── Load all 4 images then build PDF ── */
    function generatePDFWithLogo(fv, callback) {
      function loadImg(path) {
        return fetch(path)
          .then(function (r) {
            return r.blob();
          })
          .then(function (b) {
            return new Promise(function (res) {
              var fr = new FileReader();
              fr.onloadend = function () {
                res(fr.result);
              };
              fr.onerror = function () {
                res(null);
              };
              fr.readAsDataURL(b);
            });
          })
          .catch(function () {
            return Promise.resolve(null);
          });
      }
      Promise.all([
        loadImg("logo/imgheader.png") /* r[0] header   */,
        loadImg("logo/imgfooter.png") /* r[1] footer   */,
        loadImg("logo/3rdpage.png") /* r[2] page 3   */,
        loadImg("logo/GM_Sign.png") /* r[3] signature */,
      ]).then(function (r) {
        callback(buildPDF(fv, r[0], r[1], r[2], r[3]));
      });
    }

    /* ── PDF Modal ── */
    function injectModal() {
      if ($id("pdfModal")) return;
      var d = document.createElement("div");
      d.innerHTML =
        '<div class="qf-pdf-modal-backdrop" id="pdfModal">' +
        '<div class="qf-pdf-modal">' +
        '<div class="qf-pdf-modal-icon"><i class="bi bi-file-earmark-check-fill"></i></div>' +
        "<h3>Submitted Successfully!</h3>" +
        "<p>Your enquiry has been received. Your reference number is:</p>" +
        '<div class="qf-pdf-ref" id="modalRefNum">\u2014</div>' +
        "<p>Your proposal PDF has been generated. Download it below.</p>" +
        '<a id="pdfDownloadBtn" href="#" class="btn-pdf-download">' +
        '<i class="bi bi-download"></i> Download Proposal PDF</a>' +
        '<button class="btn-pdf-close" id="pdfModalClose">Close &amp; Return</button>' +
        "</div></div>";
      document.body.appendChild(d.firstChild);
      var cb = $id("pdfModalClose");
      if (cb) cb.addEventListener("click", closeModal);
      var bk = $id("pdfModal");
      if (bk)
        bk.addEventListener("click", function (ev) {
          if (ev.target === bk) closeModal();
        });
    }
    function openModal(refNum, pdfUrl) {
      var m = $id("pdfModal"),
        r = $id("modalRefNum"),
        dl = $id("pdfDownloadBtn");
      if (r) r.textContent = refNum;
      if (dl && pdfUrl) {
        dl.href = pdfUrl;
        dl.download = "NAF_Proposal_" + refNum.replace(/\//g, "-") + ".pdf";
        dl.style.display = "inline-flex";
      } else if (dl) dl.style.display = "none";
      if (m) m.classList.add("open");
    }
    function closeModal() {
      var m = $id("pdfModal");
      if (m) m.classList.remove("open");
    }
    function loadPdfScripts(cb) {
      if (window.jspdf && window.jspdf.jsPDF) {
        cb();
        return;
      }
      var s1 = document.createElement("script");
      s1.src =
        "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
      s1.onload = function () {
        var s2 = document.createElement("script");
        s2.src =
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js";
        s2.onload = cb;
        document.head.appendChild(s2);
      };
      document.head.appendChild(s1);
    }

    /* ── Role filter: allowed values per service selection ── */
    var ROLE_GROUPS = {
      all: [
        "Housekeeper-Male",
        "Housekeeper-Female",
        "Security Officer",
        "Asst. Security Officer",
        "Security Supervisor",
        "Chief Watchman / Elite",
        "Security Guard",
        "Event Security Guard",
        "Body Guard",
      ],
      cleaning: ["Housekeeper-Male", "Housekeeper-Female"],
      event: ["Event Security Guard", "Body Guard"],
    };

    function filterRolesByService() {
      var svcEl = $id("qf_service");
      var roleEl = $id("qf_role");
      if (!svcEl || !roleEl) return;

      var selOpt = svcEl.options[svcEl.selectedIndex];
      var filter = (selOpt && selOpt.getAttribute("data-role-filter")) || "all";
      var allowed = ROLE_GROUPS[filter] || ROLE_GROUPS.all;

      /* Show/hide individual options */
      var opts = roleEl.querySelectorAll("option[value]");
      opts.forEach(function (opt) {
        if (!opt.value) return;
        var show = allowed.indexOf(opt.value) !== -1;
        opt.style.display = show ? "" : "none";
        opt.disabled = !show;
      });

      /* Hide optgroups that have no visible child options */
      roleEl.querySelectorAll("optgroup").forEach(function (grp) {
        var anyVisible = false;
        grp.querySelectorAll("option").forEach(function (o) {
          if (!o.disabled) anyVisible = true;
        });
        grp.style.display = anyVisible ? "" : "none";
        grp.disabled = !anyVisible;
      });

      /* Reset role if currently selected value is no longer in allowed list */
      if (roleEl.value && allowed.indexOf(roleEl.value) === -1) {
        roleEl.value = "";
        var panel = $id("qfCalcResult");
        if (panel) panel.style.display = "none";
        calcData = null;
        refreshButtonState();
      }
    }

    /* ── Boot ── */
    injectModal();
    loadPdfScripts(function () {});

    /* Service → role filter wiring */
    var svcSelectEl = $id("qf_service");
    if (svcSelectEl) {
      svcSelectEl.addEventListener("change", function () {
        filterRolesByService();
        runCalc();
      });
      filterRolesByService(); /* apply on load for browser-restored values */
    }

    ["qf_role", "qf_hours", "qf_headcount"].forEach(function (id) {
      var el = $id(id);
      if (!el) return;
      el.addEventListener("change", runCalc);
      if (el.tagName === "INPUT") el.addEventListener("input", runCalc);
    });

    /* ── Submit ── */
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;
      setLoading(true);

      fetchRef(function (refNum) {
        var svcEl = $id("qf_service");
        var svcTxt = svcEl
          ? ((svcEl.options[svcEl.selectedIndex] || {}).text || "")
              .replace(/\s*\((?:SS|FM|OTC)\)\s*$/, "")
              .trim()
          : "";
        var fv = {
          refNum: refNum,
          name: ($id("qf_name") || { value: "" }).value.trim(),
          company: ($id("qf_company") || { value: "" }).value.trim(),
          address: ($id("qf_address") || { value: "" }).value.trim(),
          phone: ($id("qf_phone") || { value: "" }).value.trim(),
          email: ($id("qf_email") || { value: "" }).value.trim(),
          service: svcTxt || "",
          property: ($id("qf_property") || { value: "" }).value.trim(),
          city: ($id("qf_city") || { value: "" }).value.trim(),
          area: ($id("qf_area") || { value: "" }).value.trim(),
          message: ($id("qf_message") || { value: "" }).value.trim(),
          calc: calcData,
        };
        var payload = {
          formType: "quote",
          refNum: refNum,
          svcCode: getSvcCode(),
          name: fv.name,
          company: fv.company,
          phone: fv.phone,
          email: fv.email,
          service: fv.service,
          property: fv.property,
          city: fv.city,
          area: fv.area,
          role: calcData ? calcData.role : "",
          hours: calcData ? calcData.hrs : "",
          headcount: calcData ? String(calcData.hc) : "",
          totalCost: calcData ? inr(calcData.monthly) : "",
          message: fv.message,
        };
        var sent = false;
        function onSuccess() {
          if (sent) return;
          sent = true;
          setLoading(false);
          resetForm();
          showToast(
            "Request submitted! We\u2019ll contact you within 24 hours.",
            "success",
          );
          loadPdfScripts(function () {
            generatePDFWithLogo(fv, function (pdfDoc) {
              var url = pdfDoc
                ? URL.createObjectURL(pdfDoc.output("blob"))
                : null;
              openModal(refNum, url);
            });
          });
        }
        fetch(SHEET_URL, {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify(payload),
        })
          .then(onSuccess)
          .catch(function () {
            if (!sent) {
              sent = true;
              setLoading(false);
              showToast(
                "Something went wrong. Please call 044 \u2013 4210 9251.",
                "error",
              );
            }
          });
        setTimeout(onSuccess, 3000);
      });
    });

    /* ── Live watchers ── */
    ALL_FIELDS.forEach(function (id) {
      var el = $id(id);
      if (!el) return;
      el.addEventListener(
        el.tagName === "SELECT" ? "change" : "input",
        function () {
          clearFieldError(this);
          refreshButtonState();
        },
      );
    });

    refreshButtonState();
  });
})();
