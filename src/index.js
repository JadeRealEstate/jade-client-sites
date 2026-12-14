// Jade client sites (Cloudflare Worker) — per-client app: Today, published-page tabs,
// Tour (Love/Maybe/Pass + notes, per rater), ranked homes, Messages, Settings.
/* ===== Questionnaire (inlined; single-file worker) ===== */
// AUTO-GENERATED — Jade Standard questionnaire templates (buyer + seller).
// Edit the generator, not this file. Shared by the agent app and the hub Worker.
const JADE_STANDARD = {
  "buyer": {
    "sections": [
      {
        "title": "Let's start with the basics",
        "desc": "Before we get started, I'd love to learn a little more about you, your goals, and what you're looking for in a home. This helps me better understand your timeline, priorities, budget, and anything that may make the process smoother for you.",
        "questions": [
          {
            "id": "name",
            "label": "Your name",
            "type": "text",
            "required": true
          },
          {
            "id": "phone",
            "label": "Your phone number",
            "type": "tel",
            "required": true
          },
          {
            "id": "email",
            "label": "Your email address",
            "type": "email",
            "required": true
          },
          {
            "id": "comm",
            "label": "Preferred way to communicate",
            "type": "select",
            "required": true,
            "options": [
              "Call",
              "Text",
              "Email"
            ]
          },
          {
            "id": "besttime",
            "label": "Best time to reach you",
            "type": "select",
            "required": true,
            "options": [
              "Morning",
              "Afternoon",
              "Evening",
              "Anytime"
            ]
          }
        ]
      },
      {
        "title": "Your Current Situation",
        "desc": "A few questions about where you are now, your timeline, and whether there are any moving pieces we should plan around.",
        "questions": [
          {
            "id": "livingSituation",
            "label": "Are you currently renting, owning, or living with family/friends?",
            "type": "select",
            "required": true,
            "options": [
              "Renting",
              "Owning",
              "Living with family/friends"
            ]
          },
          {
            "id": "moveTiming",
            "label": "When does your lease end, or when would you ideally like to move?",
            "type": "text",
            "required": true
          },
          {
            "id": "needToSell",
            "label": "Do you need to sell a home before buying?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No",
              "Not sure"
            ]
          },
          {
            "id": "decisionMakers",
            "label": "Will anyone else be part of the decision-making process?",
            "type": "text",
            "required": true
          },
          {
            "id": "workingWithLender",
            "label": "Are you working with a lender yet?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No"
            ]
          },
          {
            "id": "preapproved",
            "label": "Have you been pre-approved?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No",
              "In progress"
            ]
          }
        ]
      },
      {
        "title": "Budget & Financing",
        "desc": "This helps me understand your price range, monthly payment goals, and where you are in the lending/pre-approval process.",
        "questions": [
          {
            "id": "priceRange",
            "label": "What price range are you hoping to stay within?",
            "type": "text",
            "required": true
          },
          {
            "id": "monthlyPayment",
            "label": "Do you have a monthly payment goal?",
            "type": "text",
            "required": true
          },
          {
            "id": "downPayment",
            "label": "How much are you planning to put down, if known?",
            "type": "text",
            "required": true
          },
          {
            "id": "financialConcerns",
            "label": "Are there any financial concerns you want me to be aware of?",
            "type": "textarea",
            "required": true
          }
        ]
      },
      {
        "title": "Home Search Preferences",
        "desc": "Tell me what you're looking for in a home, including location, layout, must-haves, nice-to-haves, and dealbreakers.",
        "questions": [
          {
            "id": "areas",
            "label": "What areas or neighborhoods are you interested in?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "avoidAreas",
            "label": "Are there any areas you want to avoid?",
            "type": "text",
            "required": true
          },
          {
            "id": "beds",
            "label": "Ideal number of bedrooms",
            "type": "select",
            "required": true,
            "options": [
              "Studio",
              "1",
              "2",
              "3",
              "4",
              "5+"
            ],
            "allowOther": true
          },
          {
            "id": "baths",
            "label": "Ideal number of bathrooms",
            "type": "select",
            "required": true,
            "options": [
              "1",
              "1.5",
              "2",
              "2.5",
              "3+"
            ],
            "allowOther": true
          },
          {
            "id": "optionsVolume",
            "label": "Do you like to see a lot of options, or only the strongest matches?",
            "type": "select",
            "required": true,
            "options": [
              "I like to see a lot of options",
              "Only the strongest matches"
            ]
          },
          {
            "id": "homeTypes",
            "label": "What kind of home do you want to look at? (Check all that apply)",
            "type": "checkbox",
            "required": true,
            "options": [
              "Single-family",
              "Townhome",
              "Condo",
              "Multi-family",
              "Land / lot",
              "New construction"
            ],
            "allowOther": true
          },
          {
            "id": "openToUpdates",
            "label": "Are you open to cosmetic updates?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No",
              "Depends"
            ]
          },
          {
            "id": "mustHaves",
            "label": "Must-haves",
            "type": "textarea",
            "required": true
          },
          {
            "id": "niceToHaves",
            "label": "Nice-to-haves",
            "type": "textarea",
            "required": true
          },
          {
            "id": "dealbreakers",
            "label": "Dealbreakers",
            "type": "textarea",
            "required": true
          }
        ]
      },
      {
        "title": "Lifestyle & Priorities",
        "desc": "A home is more than the number of bedrooms and bathrooms. This section helps me understand what matters most in your day-to-day life.",
        "questions": [
          {
            "id": "proximity",
            "label": "Do you need to be close to work, school, family, parks, restaurants, trails, etc.?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "pets",
            "label": "Do you have pets we should keep in mind?",
            "type": "text",
            "required": true
          },
          {
            "id": "theOne",
            "label": "What would make a home feel like “the one” to you?",
            "type": "textarea",
            "required": true
          }
        ]
      },
      {
        "title": "Timeline & Motivation",
        "desc": "This helps me understand how quickly you'd like to move and what is driving the search.",
        "questions": [
          {
            "id": "buyTimeline",
            "label": "Are you looking to buy:",
            "type": "select",
            "required": true,
            "options": [
              "As soon as possible",
              "1–3 months",
              "3–6 months",
              "6–12 months",
              "Just exploring for now"
            ]
          },
          {
            "id": "drivingMove",
            "label": "What is driving the move?",
            "type": "textarea",
            "required": true
          }
        ]
      },
      {
        "title": "Final Questions",
        "desc": "Optional — the fun stuff.",
        "questions": [
          {
            "id": "coffeeOrder",
            "label": "What's your coffee order, drink order, or favorite little treat?",
            "type": "text",
            "required": false
          },
          {
            "id": "anythingElse",
            "label": "Is there anything you want me to know that would make this process easier, smoother, or more personal for you?",
            "type": "textarea",
            "required": false
          }
        ]
      }
    ]
  },
  "seller": {
    "sections": [
      {
        "title": "Let's start with the basics",
        "desc": "Before we get started, I'd love to learn a little more about you and your goals. This helps me better understand your timeline, priorities, and anything that may make the process smoother for you.",
        "questions": [
          {
            "id": "name",
            "label": "Your name",
            "type": "text",
            "required": true
          },
          {
            "id": "phone",
            "label": "Your phone number",
            "type": "tel",
            "required": true
          },
          {
            "id": "email",
            "label": "Your email address",
            "type": "email",
            "required": true
          },
          {
            "id": "address",
            "label": "Your property address",
            "type": "text",
            "required": true
          },
          {
            "id": "comm",
            "label": "Preferred way to communicate",
            "type": "select",
            "required": true,
            "options": [
              "Call",
              "Text",
              "Email"
            ]
          },
          {
            "id": "besttime",
            "label": "Best time to reach you",
            "type": "select",
            "required": true,
            "options": [
              "Morning",
              "Afternoon",
              "Evening",
              "Anytime"
            ]
          }
        ]
      },
      {
        "title": "Ownership & Mortgage Details",
        "desc": "This helps me understand what may need to be factored into your sale, including mortgage balance, title, HOA, or any other known obligations.",
        "questions": [
          {
            "id": "hasMortgage",
            "label": "Do you currently have a mortgage on the property?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No"
            ]
          },
          {
            "id": "oweAmount",
            "label": "About how much do you owe, if known?",
            "type": "text",
            "required": true
          },
          {
            "id": "otherLiens",
            "label": "Are there any other liens, loans, or HOA balances we should know about?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "othersOnTitle",
            "label": "Is anyone else on title?",
            "type": "text",
            "required": true
          },
          {
            "id": "allOwnersInvolved",
            "label": "Will all owners be involved in the sale decision?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No"
            ]
          }
        ]
      },
      {
        "title": "Your Selling Goals",
        "desc": "Tell me why you're thinking about selling, what you're hoping to accomplish, and what timing looks like for you.",
        "questions": [
          {
            "id": "whySelling",
            "label": "Why are you thinking about selling?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "sellByDate",
            "label": "Are you hoping to sell by a certain date?",
            "type": "text",
            "required": true
          },
          {
            "id": "nextHome",
            "label": "Do you already have your next home or plan figured out?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "buySellOrder",
            "label": "Do you need to buy before you sell, sell before you buy, or are you flexible?",
            "type": "select",
            "required": false,
            "options": [
              "Buy before I sell",
              "Sell before I buy",
              "Flexible"
            ]
          }
        ]
      },
      {
        "title": "Pricing Expectations",
        "desc": "This helps me understand your ideal outcome, whether you have a price in mind, and what you may need to net from the sale.",
        "questions": [
          {
            "id": "priceInMind",
            "label": "Do you have a price in mind?",
            "type": "text",
            "required": true
          },
          {
            "id": "howArrived",
            "label": "How did you come up with that number?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "needToNet",
            "label": "Is there a specific amount you need to walk away with?",
            "type": "text",
            "required": true
          }
        ]
      },
      {
        "title": "Property Details",
        "desc": "A few details about the home, including property type and general features.",
        "questions": [
          {
            "id": "beds",
            "label": "Bedrooms",
            "type": "select",
            "required": true,
            "options": [
              "Studio",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6+"
            ],
            "allowOther": true
          },
          {
            "id": "baths",
            "label": "Bathrooms",
            "type": "select",
            "required": true,
            "options": [
              "1",
              "1.5",
              "2",
              "2.5",
              "3",
              "3.5",
              "4+"
            ],
            "allowOther": true
          },
          {
            "id": "sqft",
            "label": "Finished square footage, if known",
            "type": "text",
            "required": true
          },
          {
            "id": "lot",
            "label": "Lot size, if known",
            "type": "text",
            "required": true
          },
          {
            "id": "yearBuilt",
            "label": "Year built, if known",
            "type": "text",
            "required": true
          },
          {
            "id": "hoa",
            "label": "Monthly HOA amount, if applicable",
            "type": "text",
            "required": false
          }
        ]
      },
      {
        "title": "Home Condition & Updates",
        "desc": "Share any updates, repairs, improvements, or known issues so we can talk through preparation and positioning.",
        "questions": [
          {
            "id": "updates",
            "label": "What updates have you made to the home?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "majorIssues",
            "label": "Are there any major repairs or issues we should know about?",
            "type": "textarea",
            "required": true
          },
          {
            "id": "roofAge",
            "label": "Age of roof, if known",
            "type": "text",
            "required": true
          },
          {
            "id": "hvacAge",
            "label": "Age of HVAC, if known",
            "type": "text",
            "required": true
          },
          {
            "id": "waterHeaterAge",
            "label": "Age of water heater, if known",
            "type": "text",
            "required": true
          },
          {
            "id": "claimsPermits",
            "label": "Any insurance claims, permits, or past inspection items?",
            "type": "textarea",
            "required": true
          }
        ]
      },
      {
        "title": "What You Love About the Home",
        "desc": "Share what you love about the home and neighborhood, and any details that should be highlighted in marketing.",
        "questions": [
          {
            "id": "fellInLove",
            "label": "What made you fall in love with the home when you bought it?",
            "type": "textarea",
            "required": false
          },
          {
            "id": "favFeatures",
            "label": "What are your favorite features?",
            "type": "textarea",
            "required": false
          },
          {
            "id": "compliments",
            "label": "What do neighbors or guests usually compliment?",
            "type": "textarea",
            "required": false
          },
          {
            "id": "loveNeighborhood",
            "label": "What do you love about the neighborhood?",
            "type": "textarea",
            "required": false
          }
        ]
      },
      {
        "title": "Showing & Prep Preferences",
        "desc": "This helps me understand your comfort level with showings, repairs, staging, and overall listing prep.",
        "questions": [
          {
            "id": "staging",
            "label": "Are you open to staging recommendations?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No",
              "Open to discussing"
            ]
          },
          {
            "id": "smallRepairs",
            "label": "Are you willing to do small repairs or touch-ups before listing?",
            "type": "radio",
            "required": true,
            "options": [
              "Yes",
              "No",
              "Maybe"
            ]
          },
          {
            "id": "prepLevel",
            "label": "Do you prefer minimal prep, full prep, or somewhere in between?",
            "type": "select",
            "required": true,
            "options": [
              "Minimal prep",
              "Somewhere in between",
              "Full prep"
            ]
          },
          {
            "id": "schedules",
            "label": "Are there pets, kids, tenants, or schedules we need to work around for showings?",
            "type": "textarea",
            "required": true
          }
        ]
      },
      {
        "title": "Marketing Angle",
        "desc": "Optional — anything you'd love to see highlighted.",
        "questions": [
          {
            "id": "highlights",
            "label": "Are there any features, upgrades, views, neighborhood perks, or lifestyle details you want highlighted?",
            "type": "textarea",
            "required": false
          },
          {
            "id": "localSpots",
            "label": "Favorite local spots nearby? Coffee shops, parks, restaurants, trails, schools, etc.",
            "type": "textarea",
            "required": false
          }
        ]
      },
      {
        "title": "Final Questions",
        "desc": "Optional — the fun stuff.",
        "questions": [
          {
            "id": "coffeeOrder",
            "label": "What's your coffee order, drink order, or favorite little treat?",
            "type": "text",
            "required": false
          },
          {
            "id": "anythingElse",
            "label": "Is there anything about the sale that feels stressful, exciting, or important for us to know upfront?",
            "type": "textarea",
            "required": false
          }
        ]
      }
    ]
  }
};

// Public questionnaire form (buyer/seller) rendered by the hub Worker.
// Client fills it via a shareable link; answers POST straight into questionnaire_responses.
const escH = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Contrast helpers (brand colorways can be any lightness; keep text readable).
const _isHex6 = (c) => /^#[0-9a-fA-F]{6}$/.test(c || '');
const _rgb6 = (h) => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const _lum6 = (h) => { const v=_rgb6(h).map(x=>{x/=255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4)}); return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2]; };
const _ct6 = (a,b) => { const la=_lum6(a)+0.05, lb=_lum6(b)+0.05; return la>lb?la/lb:lb/la; };
const textOn6 = (bg) => { try{ if(!_isHex6(bg)) return '#15201a'; const w=_ct6('#ffffff',bg), d=_ct6('#15201a',bg); return w>=d?'#ffffff':'#15201a'; }catch{ return '#15201a'; } };
const readableOn6 = (color,bg) => { try{ bg=_isHex6(bg)?bg:'#ffffff'; if(!_isHex6(color)) return textOn6(bg); if(_ct6(color,bg)>=4.5) return color; const toward=_lum6(bg)>0.5?0:255; let c=_rgb6(color); for(let i=0;i<16;i++){ c=c.map(x=>Math.round(x+(toward-x)*0.16)); const h='#'+c.map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,'0')).join(''); if(_ct6(h,bg)>=4.5) return h; } return textOn6(bg); }catch{ return textOn6(bg); } };

function field(q) {
  const req = q.required ? ' required' : '';
  const nm = 'q_' + q.id;
  const star = q.required ? ' <span class="req">*</span>' : '';
  let inner = '';
  if (q.type === 'textarea') {
    inner = `<textarea class="in" name="${nm}" data-qid="${escH(q.id)}"${req} rows="3" placeholder="${escH(q.placeholder||'')}"></textarea>`;
  } else if (q.type === 'select') {
    const opts = (q.options||[]).map(o => `<option value="${escH(o)}">${escH(o)}</option>`).join('');
    const other = q.allowOther ? `<option value="Other">Other…</option>` : '';
    inner = `<select class="in" name="${nm}" data-qid="${escH(q.id)}"${req}><option value="" disabled selected>Choose one…</option>${opts}${other}</select>`;
    if (q.allowOther) inner += `<input class="in otherbox" name="${nm}__other" data-other="${escH(q.id)}" placeholder="Tell us more" style="display:none;margin-top:8px">`;
  } else if (q.type === 'radio') {
    inner = `<div class="opts" data-qid="${escH(q.id)}" data-req="${q.required?1:0}">` + (q.options||[]).map((o,i) =>
      `<label class="opt"><input type="radio" name="${nm}" value="${escH(o)}"${q.required&&i===0?'':''}> <span>${escH(o)}</span></label>`).join('') + `</div>`;
  } else if (q.type === 'checkbox') {
    inner = `<div class="opts" data-qid="${escH(q.id)}" data-req="${q.required?1:0}" data-multi="1">` + (q.options||[]).map(o =>
      `<label class="opt"><input type="checkbox" name="${nm}" value="${escH(o)}"> <span>${escH(o)}</span></label>`).join('');
    if (q.allowOther) inner += `<label class="opt"><input type="checkbox" name="${nm}" value="Other"> <span>Other</span></label><input class="in otherbox" name="${nm}__other" data-other="${escH(q.id)}" placeholder="Tell us more" style="display:none;margin-top:8px">`;
    inner += `</div>`;
  } else {
    const t = q.type === 'email' ? 'email' : q.type === 'tel' ? 'tel' : 'text';
    inner = `<input class="in" type="${t}" name="${nm}" data-qid="${escH(q.id)}"${req} placeholder="${escH(q.placeholder||'')}">`;
  }
  return `<div class="q"><label class="qlab">${escH(q.label)}${star}</label>${inner}</div>`;
}

function section(sec, i, total) {
  const qs = (sec.questions||[]).map(field).join('');
  return `<div class="sec" data-sec="${i}"${i===0?'':' hidden'}>
    <div class="secmeta">Section ${i+1} of ${total}</div>
    <h2>${escH(sec.title)}</h2>
    ${sec.desc?`<p class="secdesc">${escH(sec.desc)}</p>`:''}
    ${qs}
  </div>`;
}

function renderQuestionnairePage(opts) {
  const { agentId, type, schema, templateId, agentName, brand, sb, anon } = opts;
  const secs = (schema && schema.sections) || [];
  const total = secs.length;
  const heading = type === 'seller' ? 'Seller Questionnaire' : 'Buyer Questionnaire';
  const who = agentName ? `${escH(agentName)} · Jade Real Estate` : 'Jade Real Estate';
  const b = brand || {};
  const HEX6 = (c) => /^#[0-9a-fA-F]{6}$/.test(c || '');
  const brandOn = !!b.brandQuestionnaires || !!(schema && schema.colorway && HEX6(schema.colorway.bg));
  // Agent-chosen colorway (saved on the template schema) overrides the palette,
  // same brand colors the custom sites use — so the questionnaire matches.
  const cw = (schema && schema.colorway && HEX6(schema.colorway.bg)) ? schema.colorway : null;
  const colorsOn = brandOn || !!cw;
  const primary = cw ? cw.bg : ((brandOn && b.primaryColor) ? b.primaryColor : '#335143');
  const secondary = (cw && HEX6(cw.btn)) ? cw.btn : ((brandOn && b.secondaryColor) ? b.secondaryColor : '#546751');
  const accent = (cw && HEX6(cw.chip)) ? cw.chip : ((brandOn && b.accentColor) ? b.accentColor : '#b08d57');
  const _qsk = styleKey(b.style); const _qhead = _qsk==='luxury' ? "'Cormorant Garamond',Georgia,serif" : _qsk==='editorial' ? "'Fraunces',Georgia,serif" : "'DM Serif Display',Georgia,serif";
  const brandCss = colorsOn ? `<style>:root{--jade:${escH(primary)};--jade2:${escH(secondary)};--gold:${escH(accent)}}</style>` : '';
  // Logo: agent chooses their own brand or the Jade Real Estate wordmark (saved per questionnaire).
  const agentLogo = (b.logos && (b.logos.horizontal || b.logos.square)) || b.logoUrl || '';
  const agentNm = b.displayName || b.business || agentName || '';
  const logoChoice = (schema && (schema.logoChoice === 'jade' || schema.logoChoice === 'agent')) ? schema.logoChoice : (brandOn ? 'agent' : 'jade');
  const jadeMark = `<span class="jmark"><span class="jm1">Jade</span><span class="jm2">Real Estate</span></span>`;
  const markHtml = (logoChoice === 'jade')
    ? jadeMark
    : (agentLogo ? `<img class="brandlogo" src="${escH(agentLogo)}" alt="${escH(agentNm)}">` : (agentNm ? `<span class="mark">${escH(agentNm)}</span>` : jadeMark));
  // Contrast-safe: brand colors used as TEXT on the light card/page get darkened if needed.
  const _txtH = readableOn6(primary, '#ffffff');
  const _txtMeta = readableOn6(accent, '#ffffff');
  const _txtWho = readableOn6(secondary, '#f2efeb');
  const _txtMark = readableOn6(primary, '#f2efeb');
  const _btnBg = cw ? secondary : primary;
  const _onBtn = textOn6(_btnBg);
  const colorOverride = colorsOn ? `<style>h2,.done .big{color:${_txtH}}.secmeta{color:${_txtMeta}}.brand .who{color:${_txtWho}}.brand .mark{color:${_txtMark}}.prog>i{background:${primary}}.btn.prim{background:${_btnBg};color:${_onBtn}}.btn.prim:hover{background:${_btnBg};filter:brightness(.93)}</style>` : '';
  const body = secs.map((s,i)=>section(s,i,total)).join('');
  const schemaJson = jsJson(schema);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2064%2064%27%3E%3Crect%20width%3D%2764%27%20height%3D%2764%27%20fill%3D%27%23335143%27%2F%3E%3Ctext%20x%3D%2750%%27%20y%3D%2753%%27%20dominant-baseline%3D%27central%27%20text-anchor%3D%27middle%27%20font-family%3D%27Georgia%2C%26quot%3BTimes%20New%20Roman%26quot%3B%2Cserif%27%20font-style%3D%27italic%27%20font-size%3D%2746%27%20font-weight%3D%27400%27%20fill%3D%27%23f2efeb%27%3EJ%3C%2Ftext%3E%3C%2Fsvg%3E">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escH(heading)} · Jade Real Estate</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{--jade:#335143;--jade2:#546751;--olive:#3e5725;--sage:#a6b6a4;--cream:#f2efeb;--ink:#15201a;--forest:#1b2f25;--white:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--ink);font-family:Montserrat,system-ui,sans-serif;line-height:1.5}
.wrap{max-width:640px;margin:0 auto;padding:24px 16px 64px}
.brand{display:flex;align-items:center;gap:10px;justify-content:center;margin:8px 0 18px}
.brand .mark{font-family:'DM Serif Display',Georgia,serif;font-style:italic;font-size:22px;color:var(--jade)}
.brand .who{font-size:12px;color:var(--jade2)}
.brandlogo{height:26px;width:auto;max-width:180px;display:block;object-fit:contain}
.jmark{display:inline-flex;flex-direction:column;align-items:center;line-height:1}
.jmark .jm1{font-family:'DM Serif Display',Georgia,serif;font-style:italic;font-size:24px;color:#335143}
.jmark .jm2{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#546751;margin-top:3px}
.card{background:var(--white);border:1px solid rgba(166,182,164,.5);border-radius:20px;padding:22px;box-shadow:0 10px 30px rgba(21,32,26,.06)}
.prog{height:6px;background:var(--cream);border-radius:99px;overflow:hidden;margin-bottom:18px}
.prog > i{display:block;height:100%;background:var(--jade);width:0;transition:width .25s}
.secmeta{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--jade2);font-weight:600}
h2{font-family:'DM Serif Display',Georgia,serif;font-size:24px;color:var(--jade);margin:6px 0 4px;font-weight:400}
.secdesc{color:var(--ink);opacity:.72;font-size:14px;margin:0 0 14px}
.q{margin:14px 0}
.qlab{display:block;font-size:14px;font-weight:600;color:var(--forest);margin-bottom:6px}
.req{color:#b0563f}
.in{width:100%;padding:11px 12px;border:1px solid rgba(166,182,164,.7);border-radius:12px;font:inherit;color:var(--ink);background:#fff}
.in:focus{outline:none;border-color:var(--jade);box-shadow:0 0 0 3px rgba(51,81,67,.12)}
textarea.in{resize:vertical}
.opts{display:flex;flex-direction:column;gap:8px}
.opt{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid rgba(166,182,164,.6);border-radius:12px;cursor:pointer;font-size:14px}
.opt:has(input:checked){border-color:var(--jade);background:rgba(51,81,67,.06)}
.opt input{accent-color:var(--jade);width:17px;height:17px}
.nav{display:flex;justify-content:space-between;gap:10px;margin-top:22px}
.btn{border:none;border-radius:12px;padding:12px 20px;font:inherit;font-weight:600;cursor:pointer}
.btn.prim{background:var(--jade);color:#fff}
.btn.prim:hover{background:var(--forest)}
.btn.ghost{background:transparent;color:var(--jade);border:1px solid rgba(166,182,164,.7)}
.btn:disabled{opacity:.5;cursor:default}
.err{color:#b0563f;font-size:13px;margin-top:10px;min-height:16px}
.miss{border-color:#b0563f!important}
.done{text-align:center;padding:26px 8px}
.done .big{font-family:'DM Serif Display',Georgia,serif;font-style:italic;font-size:30px;color:var(--jade);margin-bottom:8px}
.done p{color:var(--ink);opacity:.75}
.foot{text-align:center;font-size:11px;color:var(--jade2);margin-top:18px}
</style>${brandCss}${brandOn?(styleFontsLink(b.style)+styleOverrideCss(b.style)+'<style>.brand .mark{font-family:'+_qhead+' !important;font-style:'+(_qsk==='jade_standard'?'italic':'normal')+'}</style>'):''}${colorOverride}</head>
<body><div class="wrap">
<div class="brand">${markHtml}<span class="who">${who}</span></div>
<div class="card">
  <div class="prog"><i id="bar"></i></div>
  <form id="qform" autocomplete="on">
    ${body}
    <div class="err" id="err"></div>
    <div class="nav">
      <button type="button" class="btn ghost" id="back" style="visibility:hidden">Back</button>
      <button type="button" class="btn prim" id="next">Next</button>
      <button type="submit" class="btn prim" id="submit" style="display:none">Submit</button>
    </div>
  </form>
  <div class="done" id="done" hidden><div class="big">Thank you!</div><p>Your answers are on their way to your agent. They'll be in touch soon.</p></div>
</div>
<div class="foot">Powered by Jade Real Estate \u00b7 Equal Housing Opportunity</div>
</div>
<script>
(function(){
  var SB=${jsJson(sb)},ANON=${jsJson(anon)},AGENT=${jsJson(agentId)},TYPE=${jsJson(type)},TPL=${jsJson(templateId||null)};
  var SCHEMA=${schemaJson};var SECS=SCHEMA.sections||[];var cur=0;var total=SECS.length;
  var form=document.getElementById('qform'),bar=document.getElementById('bar'),errEl=document.getElementById('err');
  var back=document.getElementById('back'),next=document.getElementById('next'),submit=document.getElementById('submit');
  function panels(){return form.querySelectorAll('.sec');}
  function show(i){panels().forEach(function(p){p.hidden=(+p.dataset.sec)!==i;});bar.style.width=Math.round(((i)/(total))*100)+'%';back.style.visibility=i===0?'hidden':'visible';var last=i===total-1;next.style.display=last?'none':'';submit.style.display=last?'':'none';errEl.textContent='';window.scrollTo({top:0,behavior:'smooth'});}
  function curPanel(){return form.querySelector('.sec[data-sec="'+cur+'"]');}
  function validate(panel){var ok=true;errEl.textContent='';
    panel.querySelectorAll('.in[required]').forEach(function(el){el.classList.remove('miss');if(!el.value.trim()){ok=false;el.classList.add('miss');}});
    panel.querySelectorAll('.opts[data-req="1"]').forEach(function(g){g.classList.remove('miss');var checked=g.querySelectorAll('input:checked').length;if(!checked){ok=false;g.classList.add('miss');}});
    if(!ok)errEl.textContent='Please fill in the starred questions to continue.';return ok;}
  // reveal "Other" text boxes
  form.addEventListener('change',function(e){var t=e.target;
    if(t.tagName==='SELECT'){var ob=form.querySelector('input[data-other="'+(t.dataset.qid||'')+'"]');if(ob)ob.style.display=(t.value==='Other')?'block':'none';}
    if(t.type==='checkbox'&&t.value==='Other'){var g=t.closest('.opts');var ob2=form.querySelector('input[data-other="'+(g&&g.dataset.qid||'')+'"]');if(ob2)ob2.style.display=t.checked?'block':'none';}
  });
  next.addEventListener('click',function(){if(!validate(curPanel()))return;if(cur<total-1){cur++;show(cur);}});
  back.addEventListener('click',function(){if(cur>0){cur--;show(cur);}});
  function collect(){var ans={},contact={};
    SECS.forEach(function(sec){(sec.questions||[]).forEach(function(q){var val='';
      if(q.type==='checkbox'){var g=form.querySelector('.opts[data-qid="'+q.id+'"]');var arr=[];if(g)g.querySelectorAll('input:checked').forEach(function(c){arr.push(c.value);});var ob=form.querySelector('input[data-other="'+q.id+'"]');if(ob&&ob.value.trim()){arr=arr.filter(function(x){return x!=='Other';});arr.push(ob.value.trim());}val=arr.join(', ');}
      else if(q.type==='radio'){var g2=form.querySelector('.opts[data-qid="'+q.id+'"]');var c2=g2&&g2.querySelector('input:checked');val=c2?c2.value:'';}
      else{var el=form.querySelector('[name="q_'+q.id+'"]');val=el?el.value.trim():'';if(q.allowOther&&val==='Other'){var ob2=form.querySelector('input[data-other="'+q.id+'"]');if(ob2&&ob2.value.trim())val=ob2.value.trim();}}
      if(val)ans[q.id]={label:q.label,value:val};
      if(q.id==='name')contact.contact_name=val;if(q.id==='email')contact.contact_email=val;if(q.id==='phone')contact.contact_phone=val;if(q.id==='address')contact.contact_address=val;
    });});
    return {answers:ans,contact:contact};}
  form.addEventListener('submit',function(e){e.preventDefault();if(!validate(curPanel()))return;submit.disabled=true;submit.textContent='Sending…';
    var rid=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():null;var c=collect();var row=Object.assign({agent_id:AGENT,type:TYPE,template_id:TPL,answers:c.answers},c.contact);if(rid)row.id=rid;
    fetch(SB+'/rest/v1/questionnaire_responses',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)})
    .then(function(r){if(!r.ok)throw new Error('save');document.querySelector('.prog').style.display='none';form.style.display='none';document.getElementById('done').hidden=false;bar.style.width='100%';window.scrollTo({top:0,behavior:'smooth'});if(rid){try{fetch('https://agentapp.jaderealestate.com/api/questionnaire-notify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({responseId:rid})}).catch(function(){});}catch(e){}}})
    .catch(function(){submit.disabled=false;submit.textContent='Submit';errEl.textContent='Something went wrong sending your answers. Please try again.';});
  });
  show(0);
})();
</script>
</body></html>`;
}
/* ===== end questionnaire ===== */

const SB = 'https://fcgarmtbmdsgkcrvmwjv.supabase.co';
const ANON = 'sb_publishable_k5AzjS458cQ5CRzgZP_jbg_zTe3tQyx';
const TYPE_BY_SLUG = { buyer: 'buyer_hub', seller: 'seller_hub', listing: 'listing_presentation', closing: 'under_contract', 'buyer-consult': 'buyer_consult' };
const SLUG_BY_TYPE = { buyer_hub: 'buyer', seller_hub: 'seller', listing_presentation: 'listing', under_contract: 'closing', buyer_consult: 'buyer-consult' };
const TAB_LABEL = { buyer_hub: 'The Process', seller_hub: 'Your Sale', listing_presentation: 'Listing', under_contract: 'Closing', buyer_consult: 'Consultation' };
function slugOf(p){ return p.page_type==='custom' ? ((p.content&&p.content.slug)||'page') : (SLUG_BY_TYPE[p.page_type]||'page'); }
function labelOf(p){ return p.page_type==='custom' ? ((p.content&&(p.content.tabLabel||p.content.headline))||'Page') : (TAB_LABEL[p.page_type]||'Page'); }
function txType(p){ return (p.transactions && p.transactions.type) || (/(seller|listing|under_contract)/.test(p.page_type||'') ? 'seller' : 'buyer'); }
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
function parseTime(s){ if(!s) return null; const m=String(s).trim().match(/^(\d{1,2}):?(\d{2})?\s*(am|pm)?$/i); if(!m) return null; let h=+m[1]; const min=m[2]?+m[2]:0; const ap=(m[3]||'').toLowerCase(); if(ap==='pm'&&h<12)h+=12; if(ap==='am'&&h===12)h=0; return {h:Math.min(23,h),min:Math.min(59,min)}; }
function addMin(t,mins){ let x=t.h*60+t.min+mins; x=((x%1440)+1440)%1440; return {h:Math.floor(x/60),min:x%60}; }
const stampLocal=(d,t)=>d.replace(/-/g,'')+'T'+pad(t.h)+pad(t.min)+'00';
const isoLocal=(d,t)=>d+'T'+pad(t.h)+pad(t.min)+':00';

const CSS = `
:root{--bg:#f5f2ec;--surface:#fff;--ink:#15201a;--muted:#5a6b5c;--jade:#335143;--sage:#a6b6a4;--forest:#1b2f25;--cream:#eceee7;--line:#e2ddd3;--gold:#b08d57}
*{box-sizing:border-box}html,body{margin:0}
body{background:var(--bg);color:var(--ink);font-family:'Montserrat',system-ui,-apple-system,sans-serif;line-height:1.55;-webkit-font-smoothing:antialiased}
.nav{position:sticky;top:0;z-index:20;background:rgba(245,242,236,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.nav .in{max-width:980px;margin:0 auto;display:flex;align-items:center;gap:24px;padding:15px 22px}
.brand{font-family:'DM Serif Display',Georgia,serif;font-style:italic;color:var(--jade);font-size:25px;white-space:nowrap}
.brandlogo{height:40px;width:auto;max-width:230px;display:block;object-fit:contain}.jwm{display:inline-flex;flex-direction:column;line-height:1}.jwm .jwm1{font-family:'DM Serif Display',Georgia,serif;font-style:italic;font-size:25px;color:#335143}.jwm .jwm2{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:#546751;margin-top:3px}
.tabs{display:flex;flex-wrap:wrap;gap:2px 6px;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}
.tab{border:0;background:none;font:inherit;font-size:15px;font-weight:600;color:var(--muted);padding:12px 14px;border-bottom:2px solid transparent;white-space:nowrap;cursor:pointer}
.tab:hover{color:var(--ink)}.tab.active{color:var(--jade);border-bottom-color:var(--jade)}
.tab-buy::before,.tab-sell::before{content:none}
.tab-sell.active{color:var(--gold);border-bottom-color:var(--gold)}
@media(max-width:600px){.nav .in{padding:12px 14px;gap:14px}.brandlogo{height:33px}.brand{font-size:21px}.tab{font-size:14px;padding:10px 11px}.wrap{padding:20px 14px 104px}.upnext{padding:18px 18px}.upnext .big{font-size:22px}}
.jrow{padding-bottom:6px}
.jsw{display:flex;gap:8px;flex-wrap:wrap}
.jbtn{display:inline-flex;align-items:center;gap:7px;border:1.5px solid var(--line);background:var(--surface);font:inherit;font-size:14px;font-weight:700;color:var(--muted);padding:8px 15px;border-radius:99px;cursor:pointer;transition:background .15s,border-color .15s,color .15s}
.jbtn .ji{font-size:15px;line-height:1}
.jbtn.buy.on{background:var(--jade);border-color:var(--jade);color:#fff}
.jbtn.sell.on{background:var(--gold);border-color:var(--gold);color:#fff}
.jbtn:not(.on):hover{border-color:var(--sage)}
.navright{display:flex;align-items:center;gap:14px}
.navlink{border:0;background:none;font:inherit;font-size:14px;font-weight:600;color:var(--jade);cursor:pointer;white-space:nowrap;padding:8px 4px}
.navlink:hover{text-decoration:underline}
.navicon{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:50%;width:38px;height:38px;display:grid;place-items:center;cursor:pointer;flex:none}
.navicon:hover{border-color:var(--jade);color:var(--jade)}
.jswrap{margin:0 0 20px}
.jswrap .jsw{gap:10px}
.jswrap .jbtn{flex:1;justify-content:center;padding:14px 18px;border-radius:12px;font-size:15px}
@media(max-width:600px){.navlink{font-size:13px;padding:6px 2px}.navicon{width:34px;height:34px}}
.tabline{padding-top:0;padding-bottom:10px}
.tabs[data-journey="buy"] .tab[data-journey="sell"]{display:none}
.tabs[data-journey="sell"] .tab[data-journey="buy"]{display:none}
.wrap{max-width:980px;margin:0 auto;padding:14px 22px 104px}
h1{font-family:'DM Serif Display',Georgia,serif;font-weight:400;font-size:clamp(26px,5vw,38px);margin:0;line-height:1.06}
h2{font-family:'DM Serif Display',Georgia,serif;font-weight:400;font-size:20px;color:var(--jade);margin:0}
.sub{color:var(--muted);margin:8px 0 0}
.grid{display:grid;gap:14px;margin-top:18px}@media(min-width:620px){.grid.two{grid-template-columns:1fr 1fr}}
.card{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px}
.card.feature{background:linear-gradient(135deg,var(--forest),var(--jade));color:#fff;border:0}
.klabel{font-size:11px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted)}.card.feature .klabel{color:rgba(255,255,255,.7)}
.big{font-family:'DM Serif Display',serif;font-size:24px;margin-top:6px}
.row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.pill{display:inline-block;background:rgba(166,182,164,.25);color:var(--forest);border-radius:99px;padding:4px 12px;font-size:13px;margin:3px 6px 0 0}
.btn{display:inline-block;background:var(--jade);color:#fff;border:0;border-radius:10px;padding:10px 16px;font:inherit;font-weight:600;cursor:pointer;text-decoration:none}
.btn.ghost{background:transparent;border:1px solid var(--jade);color:var(--jade)}.btn.small{padding:7px 12px;font-size:13px}
.bar{height:7px;border-radius:99px;background:rgba(166,182,164,.35);overflow:hidden;margin:10px 0}.bar>i{display:block;height:100%;background:linear-gradient(90deg,var(--forest),var(--jade))}
.chk{display:flex;gap:9px;align-items:flex-start;margin:8px 0}.chk .m{color:var(--jade);flex:none}.chk.done{opacity:.5;text-decoration:line-through}
.stepitem{width:100%;text-align:left;background:none;border:0;font:inherit;color:inherit;cursor:pointer;padding:6px 0}
.stepitem:hover .m{color:var(--jade)}
.gterm{border-bottom:1px solid var(--line)}
.gterm summary{cursor:pointer;padding:10px 2px;font-weight:600;list-style:none;font-size:14px;display:flex;align-items:center;gap:4px}
.gterm summary::-webkit-details-marker{display:none}
.gterm summary:before{content:'+';color:var(--jade);font-weight:700;margin-right:6px;width:12px;display:inline-block}
.gterm[open] summary:before{content:'\u2212'}
.gdef{padding:0 2px 12px 20px;color:var(--muted);font-size:13px;line-height:1.5}
.gfilter{width:100%;padding:9px 11px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--surface);margin-bottom:6px}
.docnote{margin-top:8px;padding:8px 10px;background:var(--surface);border-left:3px solid var(--jade);border-radius:6px;color:var(--muted);font-size:13px;line-height:1.45}
.pcn{color:var(--muted);font-weight:400}
.recbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.tl{margin-top:10px}
.tlrow{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid var(--line)}
.tlrow:last-child{border-bottom:0}
.tldot{width:9px;height:9px;border-radius:50%;background:var(--jade);flex:none;margin-top:5px}
.tlmeta{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:600}
.acc{border:1px solid var(--line);border-radius:12px;background:var(--surface);margin-top:10px;overflow:hidden}
.acc .h{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px;cursor:pointer;font-weight:600}
.acc .h .c{color:var(--sage);transition:transform .2s}.acc .h.open .c{transform:rotate(45deg)}
.acc .b{padding:0 16px 14px;color:var(--muted);white-space:pre-wrap}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.tile{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px;cursor:pointer;font-weight:600;color:var(--ink)}
.tile:hover{border-color:var(--jade)}.tile .k{font-size:12px;color:var(--muted);font-weight:500;margin-top:2px}
.stop{display:flex;gap:12px;margin:12px 0}.stop .t{font-weight:700;color:var(--jade);width:70px;flex:none;font-size:13px}
.calrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.calrow a{border:1px solid var(--jade);color:var(--jade);text-decoration:none;border-radius:10px;padding:8px 12px;font-size:13px;font-weight:600}.calrow a.calprim{background:var(--jade);color:#fff}
.agenttb{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:8px 14px;font-size:12px;color:var(--muted);margin-bottom:16px}
.agenttb a{color:var(--jade);font-weight:700;text-decoration:none}
.dayhead{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:4px}
.agentbar{margin:34px 0 10px;border-top:1px solid var(--line);padding-top:20px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.agentbar .abimg{width:48px;height:48px;border-radius:50%;object-fit:cover;flex:none}
.agentbar .abname{font-weight:700;font-size:15px;color:var(--ink)}
.agentbar .absub{color:var(--muted);font-size:13px}
.agentbar .abbtns{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}
.abbtn{display:inline-block;background:var(--jade);color:#fff;border-radius:10px;padding:10px 16px;font-weight:700;font-size:14px;text-decoration:none;white-space:nowrap}
.abbtn.ghost{background:transparent;border:1px solid var(--jade);color:var(--jade)}
@media(max-width:600px){.agentbar .abbtns{margin-left:0;width:100%}.abbtn{flex:1;text-align:center}}
label.f{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}
input[type=text],input[type=email],input[type=password],textarea{width:100%;border:1px solid var(--line);border-radius:10px;padding:10px 12px;font:inherit;background:var(--surface)}
textarea{min-height:96px;resize:vertical}
.opt{display:flex;align-items:center;gap:9px;font-size:14px;margin:8px 0}.status{font-size:13px;color:var(--jade);margin-left:10px}
.seg{display:inline-flex;background:var(--cream);border:1px solid var(--line);border-radius:99px;padding:3px}
.seg button{border:0;background:none;font:inherit;font-size:13px;font-weight:600;color:var(--muted);padding:6px 14px;border-radius:99px;cursor:pointer}
.seg button.on{background:var(--jade);color:#fff}
.prop{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;margin-top:12px}.prop .addr{font-weight:600}
.react{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.react button{flex:1;min-width:92px;border:1px solid var(--line);background:var(--surface);border-radius:10px;padding:11px;font:inherit;font-weight:600;font-size:14px;cursor:pointer;color:var(--muted)}
.react button.on[data-r=love]{background:#eaf3ec;border-color:var(--jade);color:var(--jade)}
.react button.on[data-r=maybe]{background:#f5efe1;border-color:var(--gold);color:var(--gold)}
.react button.on[data-r=pass]{background:#f3eae8;border-color:#9a5a4a;color:#9a5a4a}
.tourreq{display:block;width:100%;margin-top:8px;border:1px solid var(--jade);background:#fff;color:var(--jade);border-radius:10px;padding:10px;font:inherit;font-weight:600;font-size:14px;cursor:pointer}
.tourreq.on{background:var(--jade);color:#fff}
.lnote{margin-top:10px;min-height:56px}
.prop .addr a{color:var(--jade);text-decoration:none}.prop .addr a:hover{text-decoration:underline}.prop .addr .ext{font-size:12px;opacity:.55}
.daysec{margin-top:24px}.daysec:first-of-type{margin-top:16px}
.rank{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--line)}.rank:first-child{border-top:0}
.rank .n{font-family:'DM Serif Display',serif;font-size:22px;color:var(--jade);width:26px;flex:none}
.rank .why{color:var(--muted);font-size:13px;margin-top:2px}
.avgrow{display:flex;align-items:center;gap:8px;margin-top:12px}
.avgbadge{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:34px;padding:0 8px;border-radius:9px;background:var(--jade);color:#fff;font-weight:700;font-family:'DM Serif Display',serif;font-size:16px}
.avgbadge.sm{min-width:26px;height:22px;font-size:13px;border-radius:6px}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.chip{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;border-radius:99px;padding:4px 10px;border:1px solid var(--line);color:var(--muted);background:var(--surface)}
.chip.r-love{background:#eaf3ec;border-color:var(--jade);color:var(--jade)}
.chip.r-maybe{background:#f5efe1;border-color:var(--gold);color:var(--gold)}
.chip.r-pass{background:#f3eae8;border-color:#9a5a4a;color:#9a5a4a}
.gnote{font-size:13px;color:var(--ink);background:var(--cream);border-radius:9px;padding:8px 10px;margin-top:8px}
.groupfb:empty{display:none}
.vissel{width:100%;border:1px solid var(--line);border-radius:10px;padding:10px 12px;font:inherit;background:var(--surface)}
.cain{width:100%;border:1px solid var(--line);border-radius:10px;padding:9px 11px;font:inherit;background:var(--surface);min-width:0}
.ctb{white-space:nowrap}
.thread{display:flex;flex-direction:column;gap:10px;max-height:52vh;overflow-y:auto;padding:4px}
.msg{display:flex;flex-direction:column;max-width:82%}
.msg .mname{font-size:11px;color:var(--muted);margin:0 6px 2px}
.msg .bub{border-radius:14px;padding:9px 13px;font-size:14px;line-height:1.45}
.msg.other{align-self:flex-start}.msg.other .bub{background:var(--surface);border:1px solid var(--line)}
.msg.me{align-self:flex-end;align-items:flex-end}.msg.me .bub{background:var(--jade);color:#fff}
.board{display:flex;flex-direction:column;gap:10px;max-height:58vh;overflow-y:auto;padding:2px}
.post{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}
.post.agent{border-color:var(--jade);background:var(--cream)}
.posthead{display:flex;align-items:center;gap:8px;margin-bottom:5px}
.postwho{font-weight:700;font-size:13px;color:var(--ink)}
.postbadge{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#fff;background:var(--jade);border-radius:99px;padding:2px 7px}
.postwhen{font-size:11px;color:var(--muted);margin-left:auto}
.postbody{font-size:14px;line-height:1.5;color:var(--ink);white-space:pre-wrap}
.jrny{display:flex;align-items:center;gap:0;flex-wrap:wrap;margin:22px 0 4px}
.jlbl{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);font-weight:700;margin-right:16px}
.jstep{display:inline-flex;align-items:center;gap:8px;color:var(--muted);font-size:13px;font-weight:600;white-space:nowrap}
.jdot{width:13px;height:13px;border-radius:50%;border:2px solid var(--sage);background:var(--surface);flex:none}
.jstep.done .jdot,.jstep.on .jdot{background:var(--jade);border-color:var(--jade)}
.jstep.on{color:var(--jade)}
.jline{height:2px;background:var(--line);flex:1 1 20px;min-width:16px;margin:0 8px}
.jline.done{background:var(--jade)}
.upnext{margin-top:16px;border-radius:16px;background:var(--jade);color:#fff;padding:22px 24px;display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.upnext .k{font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.82;font-weight:700}
.upnext .big{font-size:26px;margin-top:6px;color:#fff}
.upnext .meta{opacity:.92;margin-top:5px;font-size:14px;line-height:1.4}
.upnext .cta{margin-left:auto}
.btnw{display:inline-block;background:#fff;color:var(--jade);border-radius:10px;padding:11px 18px;font-weight:700;text-decoration:none;font-size:14px;white-space:nowrap}
.nextlist{margin-top:6px}
.nextlist .nl{display:flex;align-items:center;gap:12px;padding:13px 2px;border-top:1px solid var(--line);cursor:pointer}
.nextlist .nl:first-child{border-top:0}
.nextlist .nc{width:19px;height:19px;border-radius:50%;border:2px solid var(--sage);flex:none}
.nextlist .nt{flex:1;font-weight:600;min-width:0}
.nextlist .nsar{color:var(--muted);font-size:17px}
.ovcards{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px}.rtag{display:inline-block;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:2px 8px;border-radius:99px;margin-bottom:8px}.rtag.buy{background:#e7efe9;color:#335143}.rtag.sel{background:#f3ece0;color:#8a6d2f}.rlegend{margin-top:12px;font-size:12px;color:var(--muted)}.rlegend .rtag{margin-bottom:0;vertical-align:middle}
.ovlink{cursor:pointer;transition:border-color .15s}.ovlink:hover{border-color:var(--jade)}
.notecard{display:flex;gap:14px;align-items:flex-start}
.notecard img{width:60px;height:60px;border-radius:50%;object-fit:cover;flex:none}
@media(max-width:720px){.ovcards{grid-template-columns:1fr}.upnext .cta{margin-left:0}}
.msg.agent{align-self:flex-start}.msg.agent .bub{background:linear-gradient(135deg,var(--forest),var(--jade));color:#fff}
.msg.agent .mname{color:var(--jade);font-weight:700}
.contactbar{position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(255,255,255,.96);backdrop-filter:blur(8px);border-top:1px solid var(--line);display:flex;gap:10px;max-width:900px;margin:0 auto;padding:10px 16px;padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))}
.contactbar a{flex:1;text-align:center;border-radius:10px;padding:12px;font-weight:600;text-decoration:none;font-size:15px}
.contactbar .call{background:var(--jade);color:#fff}.contactbar .text{background:transparent;border:1px solid var(--jade);color:var(--jade)}
.foot{margin-top:26px;color:var(--muted);font-size:13px;text-align:center}
.na{min-height:100vh;display:grid;place-items:center;text-align:center;padding:24px}
@media(max-width:520px){.nav .in{gap:10px;padding:10px 12px}.brand{font-size:18px}.wrap{padding:18px 14px 108px}h1{font-size:24px}.tiles{grid-template-columns:1fr}}
`;

// Shared presentation styles — one system, three directions. Colors stay the
// agent's; styles vary typography, scale and spacing. jade_standard is the
// current look (no override), so unstyled portals render exactly as before.
const STYLE_DEFS = {
  jade_standard: { fonts: "family=DM+Serif+Display:ital@0;1&family=Montserrat:wght@400;500;600;700", css: "" },
  editorial: {
    fonts: "family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&family=Montserrat:wght@400;500;600;700",
    css: "h1,h2,.brand,.big,.done .big,.hd .t{font-family:'Fraunces',Georgia,serif !important}h1{font-size:clamp(30px,6vw,46px) !important;letter-spacing:-.01em;line-height:1.05}h2{font-size:23px !important}.wrap{max-width:860px !important;padding-top:30px}.card{padding:22px}.secmeta,.tile .k{letter-spacing:.16em !important;text-transform:uppercase}",
  },
  luxury: {
    fonts: "family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Montserrat:wght@300;400;500;600",
    css: "h1,h2,.brand,.big,.done .big,.hd .t{font-family:'Cormorant Garamond',Georgia,serif !important;font-weight:500 !important;letter-spacing:.01em}h1{font-size:clamp(32px,6vw,50px) !important;line-height:1.04}h2{font-size:26px !important}.wrap{max-width:820px !important;padding-top:34px}.card{border-radius:14px}.tab{letter-spacing:.08em;text-transform:uppercase;font-size:12px}",
  },
};
const styleKey = (k) => (k && STYLE_DEFS[k]) ? k : 'jade_standard';
function styleFontsLink(style) { const d = STYLE_DEFS[styleKey(style)]; return `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${d.fonts}&display=swap">`; }
function styleOverrideCss(style) { const d = STYLE_DEFS[styleKey(style)]; return d.css ? `<style>${d.css}</style>` : ''; }

function shell(inner, title, style) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2064%2064%27%3E%3Crect%20width%3D%2764%27%20height%3D%2764%27%20fill%3D%27%23335143%27%2F%3E%3Ctext%20x%3D%2750%%27%20y%3D%2753%%27%20dominant-baseline%3D%27central%27%20text-anchor%3D%27middle%27%20font-family%3D%27Georgia%2C%26quot%3BTimes%20New%20Roman%26quot%3B%2Cserif%27%20font-style%3D%27italic%27%20font-size%3D%2746%27%20font-weight%3D%27400%27%20fill%3D%27%23f2efeb%27%3EJ%3C%2Ftext%3E%3C%2Fsvg%3E"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title>` +
    styleFontsLink(style) +
    `<style>${CSS}</style>${styleOverrideCss(style)}</head><body>${inner}</body></html>`;
}
const htmlResp = (b, s) => new Response(b, { status: s || 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
const notFound = () => htmlResp(shell(`<div class="na"><div><h1 style="color:var(--jade)">Page not available</h1><p style="color:var(--muted)">This link isn't active yet. Check with your agent.</p></div></div>`, 'Jade Real Estate'), 404);

function daysFromContent(c){
  if(Array.isArray(c.tourDays)&&c.tourDays.length){ return c.tourDays.map(d=>({date:d.date||'',time:d.time||'',meetAt:d.meetAt||'',instructions:d.instructions||'',stops:(d.stops||[]).filter(s=>s&&s.address)})).filter(d=>d.date&&d.stops.length); }
  if(Array.isArray(c.itinerary)&&c.itinerary.length&&c.tourDate){ return [{date:c.tourDate,stops:c.itinerary.filter(s=>s&&s.address)}]; }
  return [];
}
function tourDaysOf(pages){ for(const p of pages){ const c=p.content||{}; const days=daysFromContent(c); if(days.length) return {page:p,c,days}; } return null; }
function todayStr(){ return new Date().toISOString().slice(0,10); }
function fmtDate(d){ if(!d) return ''; const p=String(d).split('-'); if(p.length!==3) return d; const dt=new Date(+p[0],+p[1]-1,+p[2]); if(isNaN(dt.getTime())) return d; return dt.toLocaleDateString('en-US',{weekday:'short',month:'long',day:'numeric'}); }
function daysLabel(iso){ if(!iso) return ''; const dl=Math.ceil((new Date(iso+'T12:00:00Z').getTime()-Date.now())/86400000); if(dl<0) return 'passed'; if(dl===0) return 'today'; if(dl===1) return 'tomorrow'; return 'in '+dl+' days'; }
function avgScore(fb,lid){ const e=(fb&&fb[lid])||{}; const rs=(e.ratings)||[]; let s=0,n=0; rs.forEach(r=>{ const v=r.reaction==='love'?2:r.reaction==='maybe'?1:r.reaction==='pass'?0:null; if(v!==null){s+=v;n++;} }); return n? s/n : -1; }
function mapUrl(a){ return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a); }
function addrLink(s){ const a=esc(s.address); const url=(s.url&&/^https?:\/\//i.test(s.url))?s.url:mapUrl(s.address); return `<a href="${esc(url)}" target="_blank" rel="noreferrer">${a} <span class="ext">↗</span></a>`; }
function propCard(s, fb, opts){ const lid=s.id||s.address; opts=opts||{};
  const _ph=(s.photoUrl&&/^https?:/i.test(s.photoUrl))?`<div style="margin:-2px -2px 10px"><img src="${esc(s.photoUrl)}" alt="" style="display:block;width:100%;height:170px;object-fit:cover;border-radius:10px"></div>`:'';
  const _bits=[s.beds&&(esc(s.beds)+' bd'), s.baths&&(esc(s.baths)+' ba'), s.sqft&&(esc(s.sqft)+' sqft')].filter(Boolean).join(' · ');
  const _specs=(s.price||_bits)?`<div style="margin-top:4px">`+(s.price?`<span style="color:var(--jade);font-weight:700;font-size:15px">${esc(s.price)}</span>`:'')+(s.price&&_bits?`<span style="color:var(--muted);font-size:13px"> · </span>`:'')+(_bits?`<span style="color:var(--muted);font-size:13px">${_bits}</span>`:'')+`</div>`:'';
  const _pn=parseFloat(String(s.price||'').replace(/[^0-9.]/g,''))||0;
  const _sc=fb?avgScore(fb,lid):-1;
  const _loved=fb?(((fb[lid]||{}).ratings||[]).some(r=>r.reaction==='love')?1:0):0;
  const _wt=fb?(((fb[lid]||{}).ratings||[]).some(r=>r.mine&&r.want_tour)?1:0):0;
  const _data=` data-price="${_pn}" data-score="${_sc}" data-loved="${_loved}"`;
  return `<div class="prop"${_data}>${_ph}<div class="addr">${addrLink(s)}</div>${_specs}${s.time?`<div style="color:var(--muted);font-size:13px;margin-top:4px">${esc(s.time)}</div>`:''}`+(s.note?`<div style="color:var(--muted);font-size:14px;margin-top:6px">${esc(s.note)}</div>`:'')+`<div class="react" data-listing="${esc(lid)}" data-address="${esc(s.address)}"><button data-r="love">♡ Love</button><button data-r="maybe">◐ Maybe</button><button data-r="pass">✕ Pass</button></div>`+(opts.noReq?'':`<button type="button" class="tourreq${_wt?' on':''}" data-tourreq="${esc(lid)}" data-address="${esc(s.address)}">${_wt?'\u2713 Tour requested':'Request a tour'}</button>`)+`<textarea class="lnote" data-listing="${esc(lid)}" data-address="${esc(s.address)}" placeholder="Add a note on this home..."></textarea><div class="groupfb" data-listing="${esc(lid)}"></div></div>`; }

function homeSortBlock(ranked, fb){
  const cards=(ranked||[]).map(x=>propCard(x, fb)).join('');
  return `<div class="homesort-wrap"><div class="hsort"><div class="hsort-ctl"><label class="hsort-lab">Sort <select class="hsort-sel" aria-label="Sort homes"><option value="top">Top rated</option><option value="phl">Price: high to low</option><option value="plh">Price: low to high</option><option value="added">Order added</option></select></label><button type="button" class="hsort-loved" data-on="0">\u2605 Top picks</button></div></div><div class="hsort-list">${cards}</div></div>`
    + HSORT_SCRIPT;
}
const HSORT_SCRIPT = `<script>(function(){if(window.__hsortInit)return;window.__hsortInit=1;
var st=document.createElement('style');st.textContent='.hsort{display:flex;align-items:center;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin:4px 0 12px}.hsort-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.hsort-lab{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px}.hsort-sel{font:inherit;font-size:13px;padding:5px 8px;border:1px solid rgba(166,182,164,.6);border-radius:8px;background:#fff;color:inherit}.hsort-loved{font:inherit;font-size:12.5px;font-weight:600;padding:6px 12px;border:1px solid rgba(166,182,164,.6);border-radius:99px;background:#fff;color:var(--muted);cursor:pointer}.hsort-loved.on{background:var(--jade);color:#fff;border-color:var(--jade)}';document.head.appendChild(st);
function num(el,a){return parseFloat(el.getAttribute(a))||0;}
function apply(wrap){var list=wrap.querySelector('.hsort-list');if(!list)return;var sel=wrap.querySelector('.hsort-sel');var lv=wrap.querySelector('.hsort-loved');var mode=sel?sel.value:'top';var lovedOnly=lv&&lv.getAttribute('data-on')==='1';var items=[].slice.call(list.children);items.forEach(function(el,i){if(el.__oi==null)el.__oi=i;});var sorted=items.slice();
if(mode==='top')sorted.sort(function(a,b){return num(b,'data-score')-num(a,'data-score')||a.__oi-b.__oi;});
else if(mode==='phl')sorted.sort(function(a,b){var pa=num(a,'data-price')||-1,pb=num(b,'data-price')||-1;return pb-pa||a.__oi-b.__oi;});
else if(mode==='plh')sorted.sort(function(a,b){var pa=num(a,'data-price'),pb=num(b,'data-price');if(!pa)pa=Infinity;if(!pb)pb=Infinity;return pa-pb||a.__oi-b.__oi;});
else sorted.sort(function(a,b){return a.__oi-b.__oi;});
var shown=0;sorted.forEach(function(el){var hide=lovedOnly&&el.getAttribute('data-loved')!=='1';el.style.display=hide?'none':'';if(!hide)shown++;list.appendChild(el);});
var em=wrap.querySelector('.hsort-empty');if(lovedOnly&&shown===0){if(!em){em=document.createElement('p');em.className='hsort-empty why';em.textContent='No top picks yet \u2014 tap \u2661 Love on the homes you like best.';list.appendChild(em);}em.style.display='';}else if(em){em.style.display='none';}}
document.addEventListener('change',function(e){var t=e.target;if(t.classList&&t.classList.contains('hsort-sel')){var w=t.closest('.homesort-wrap');if(w)apply(w);}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.hsort-loved');if(b){var w=b.closest('.homesort-wrap');b.setAttribute('data-on',b.getAttribute('data-on')==='1'?'0':'1');b.classList.toggle('on');if(w)apply(w);}});
window.__hsortApply=apply;
document.querySelectorAll('.homesort-wrap').forEach(apply);
})();</script>`
function calLinksDay(day, clientSlug, pageSlug, di) {
  const dayT=parseTime(day.time); const stops=(day.stops||[]).map((s,i)=>({address:s.address,note:s.note||'',t:parseTime(s.time)||(i===0?dayT:null)||{h:9,min:0}}));
  if(!day.date||!stops.length) return '';
  const endT=addMin(stops[stops.length-1].t,45); const title='Home tour with Jade Real Estate';
  const details=(day.meetAt?('Meet: '+encodeURIComponent(day.meetAt)+'%0A'):'')+(day.instructions?(encodeURIComponent(day.instructions)+'%0A%0A'):'')+'Your showing itinerary:%0A'+stops.map((s,i)=>encodeURIComponent((i+1)+'. '+s.address+(s.note?' — '+s.note:''))).join('%0A'); const loc=encodeURIComponent(day.meetAt||stops[0].address);
  const g='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates='+stampLocal(day.date,stops[0].t)+'/'+stampLocal(day.date,endT)+'&details='+details+'&location='+loc;
  const ms='https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject='+encodeURIComponent(title)+'&startdt='+isoLocal(day.date,stops[0].t)+'&enddt='+isoLocal(day.date,endT)+'&location='+loc+'&body='+details;
  return `<div class="calrow"><a class="calprim" href="${g}" target="_blank" rel="noreferrer">Add to Google Calendar</a><a href="/${clientSlug}/${pageSlug}.ics?d=${di}">Apple / Outlook</a></div>`;
}
const icsEsc=(t)=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
function buildICS(c, dOnly){ const days=daysFromContent(c); const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Jade Real Estate//EN','CALSCALE:GREGORIAN']; const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z'); let uid=0;
  days.forEach((day,di)=>{ if(dOnly!=null && di!==dOnly) return;
    const dayT=parseTime(day.time);
    const stops=(day.stops||[]).map((s,i)=>({address:s.address,note:s.note||'',t:parseTime(s.time)||(i===0?dayT:null)||{h:9,min:0}}));
    if(!day.date||!stops.length) return;
    const startT=stops[0].t; const endT=addMin(stops[stops.length-1].t,45);
    const descLines=[]; if(day.meetAt)descLines.push('Meet: '+day.meetAt); if(day.instructions)descLines.push(day.instructions); descLines.push('Your showing itinerary:'); stops.forEach((s,i)=>descLines.push((i+1)+'. '+s.address+(s.note?' — '+s.note:'')));
    const loc=day.meetAt||stops[0].address;
    lines.push('BEGIN:VEVENT','UID:'+Date.now()+'-'+(uid++)+'@jaderealestate.com','DTSTAMP:'+stamp,'DTSTART:'+stampLocal(day.date,startT),'DTEND:'+stampLocal(day.date,endT),'SUMMARY:'+icsEsc('Home tour with Jade Real Estate'),'LOCATION:'+icsEsc(loc),'DESCRIPTION:'+icsEsc(descLines.join('\n')),'END:VEVENT');
  });
  lines.push('END:VCALENDAR'); return lines.join('\r\n'); }

function secURL(u){u=String(u||'').trim(); if(/^https?:\/\//i.test(u))return u; if(u&&u.indexOf('.')>0&&!/\s/.test(u))return 'https://'+u; return '';}
function renderClientSec(s,i,c){
  const kind=s.kind||'text'; const items=Array.isArray(s.items)?s.items:[]; const open=i===0;
  let inner='';
  if(kind==='places'){
    const cards = items.length ? items.map(it=>{
      const links=[it.website&&secURL(it.website)?`<a href="${esc(secURL(it.website))}" target="_blank" rel="noreferrer" style="font-weight:600">Website</a>`:'',it.directions&&secURL(it.directions)?`<a href="${esc(secURL(it.directions))}" target="_blank" rel="noreferrer" style="font-weight:600">Directions</a>`:''].filter(Boolean).join('');
      return `<div class="prop"><div class="addr">${esc(it.name)}</div>${it.blurb?`<div style="color:var(--muted);font-size:14px;margin-top:3px">${esc(it.blurb)}</div>`:''}${it.reason?`<div style="font-size:13px;margin-top:3px;color:#335143">Why: ${esc(it.reason)}</div>`:''}${links?`<div style="margin-top:6px;display:flex;gap:14px;font-size:13px">${links}</div>`:''}</div>`;
    }).join('') : `<p class="why">Places coming soon.</p>`;
    inner = (s.body?`<p style="margin:0 0 8px">${esc(s.body)}</p>`:'') + cards;
  } else if(kind==='timeline'){
    inner = (s.body?`<p style="margin:0 0 8px">${esc(s.body)}</p>`:'') + `<div class="tl">`+items.map((it,n)=>`<div class="tlrow"><span class="tldot"></span><div><div class="tlmeta">${esc(it.label||('Step '+(n+1)))}</div>${it.detail?`<div>${esc(it.detail)}</div>`:''}</div></div>`).join('')+`</div>`;
  } else if(kind==='checklist'){
    inner = (s.body?`<p style="margin:0 0 8px">${esc(s.body)}</p>`:'') + items.map(it=>`<div class="row" style="margin-top:6px"><span style="color:var(--muted)">○</span>&nbsp;<span>${esc(it.text)}</span></div>`).join('');
  } else if(kind==='faq'){
    inner = (s.body?`<p style="margin:0 0 8px">${esc(s.body)}</p>`:'') + items.map(it=>`<div style="margin-top:10px"><div style="font-weight:600">${esc(it.q)}</div>${it.a?`<div style="color:var(--muted);font-size:14px;margin-top:3px">${esc(it.a)}</div>`:''}</div>`).join('');
  } else if(kind==='homes'){
    const cards = items.length ? items.map(it=>{
      const bb=[it.beds&&esc(it.beds)+' bd',it.baths&&esc(it.baths)+' ba'].filter(Boolean).join(' / ');
      const line=[it.price?esc(it.price):'',bb].filter(Boolean).join(' · ');
      const url=secURL(it.link);
      return `<div class="prop"><div class="addr">${esc(it.address||'Home')}</div>${line?`<div style="color:var(--muted);font-size:14px;margin-top:3px">${line}</div>`:''}${it.note?`<div style="font-size:14px;margin-top:3px">${esc(it.note)}</div>`:''}${url?`<div style="margin-top:6px"><a class="btn small ghost" href="${esc(url)}" target="_blank" rel="noreferrer">View listing</a></div>`:''}</div>`;
    }).join('') : `<p class="why">Homes coming soon.</p>`;
    inner = (s.body?`<p style="margin:0 0 8px">${esc(s.body)}</p>`:'') + cards;
  } else if(kind==='cta'){
    const cta=s.cta||{}; const ag=c.agent||{}; const label=esc(cta.label||'Get in touch'); let href='',attr='';
    if(cta.action==='email'&&ag.email){href=`mailto:${esc(ag.email)}`;}
    else if(cta.action==='phone'&&ag.phone){href=`tel:${esc(String(ag.phone).replace(/[^0-9+]/g,''))}`;}
    else if(cta.action==='link'&&secURL(cta.href)){href=esc(secURL(cta.href));attr=' target="_blank" rel="noreferrer"';}
    else {attr=' data-go="messages"';}
    inner = (s.body?`<p style="margin:0 0 10px">${esc(s.body)}</p>`:'') + `<a class="btn"${href?` href="${href}"`:''}${attr}>${label}</a>`;
  } else {
    inner = esc(s.body);
  }
  return `<div class="acc"><div class="h${open?' open':''}" data-acc><span>${esc(s.title)}</span><span class="c">+</span></div><div class="b"${open?'':' hidden'}>${inner}</div></div>`;
}

function pageSection(p) {
  const c=p.content||{}; const steps=(c.nextSteps||[]).filter(s=>s&&s.text); const doneN=steps.filter(s=>s.done).length;
  const secs=(c.sections||[]).filter(s=>s&&s.enabled!==false); const nb=c.neighborhoods||[],kd=c.keyDates||[],docs=c.documents||[];
  let h=`<div data-sec="p-${slugOf(p)}" hidden><h1>${esc(c.headline||labelOf(p)||'Your page')}</h1>${c.subhead?`<p class="sub">${esc(c.subhead)}</p>`:''}`;
  const upd=(c.updates||[]).filter(u=>u&&u.text); const evs=[]; upd.forEach(u=>evs.push({d:u.date||'',k:'Update',t:u.text})); (c.keyDates||[]).forEach(x=>evs.push({d:x.date||'',k:'Date',t:x.label||'Key date'})); (c.tourDays||[]).forEach(x=>{const nn=(x.stops||[]).filter(z=>z&&z.address).length; if(x.date&&nn) evs.push({d:x.date,k:'Tour',t:nn+' home'+(nn===1?'':'s')+' to tour'});}); evs.sort((a,b)=>(b.d||'').localeCompare(a.d||'')); if(evs.length)h+=`<div class="card" style="margin-top:16px"><span class="klabel">Your journey</span><div class="tl">`+evs.map(e=>`<div class="tlrow"><span class="tldot"></span><div><div class="tlmeta">${e.d?esc(fmtDate(e.d)):''} · ${esc(e.k)}</div><div>${esc(e.t)}</div></div></div>`).join('')+`</div></div>`;
  if(steps.length){const pct=Math.round(doneN/steps.length*100);h+=`<div class="card stepcard" style="margin-top:16px"><div class="row"><span class="klabel">Your next steps</span><span class="klabel steptally">${doneN}/${steps.length} done</span></div><div class="bar"><i class="stepfill" style="width:${pct}%"></i></div>`+steps.map((s,si)=>`<button type="button" class="chk stepitem ${s.done?'done':''}" data-stepid="${esc(s.id||('i'+si))}"><span class="m">${s.done?'✓':'○'}</span><span>${esc(s.text)}</span></button>`).join('')+`</div>`;}
  if(nb.length)h+=`<div class="card" style="margin-top:14px"><span class="klabel">Neighborhoods</span><div style="margin-top:6px">${nb.map(n=>`<span class="pill">${esc(n)}</span>`).join('')}</div></div>`;
  if(docs.length)h+=`<div class="card" style="margin-top:14px"><span class="klabel">Documents</span>`+docs.filter(x=>x&&x.name).map(dc=>{const u=(dc.url&&/^(https?:|blob:)/i.test(dc.url))?dc.url:'';return `<div class="row" style="margin-top:10px;align-items:center"><div><div style="font-weight:600">${esc(dc.name)}</div>${dc.type?`<div style="color:var(--muted);font-size:13px">${esc(dc.type)}</div>`:''}</div>`+(u?`<a class="btn small ghost" href="${esc(u)}" target="_blank" rel="noreferrer">Open</a>`:`<span style="color:var(--muted);font-size:13px">Shared by your agent</span>`)+`</div>`;}).join('')+`</div>`;
  if(secs.length)h+=secs.map((s,i)=>renderClientSec(s,i,c)).join('');
  h+=`</div>`; return h;
}
function teamRow(name, role, phone){ const tel=(phone||'').replace(/\D/g,''); const t=tel.length===10?'+1'+tel:(tel.length===11&&tel[0]==='1'?'+'+tel:'+'+tel); let h=`<div class="row" style="margin-top:10px"><div><div style="font-weight:600">${esc(name)}</div><div style="color:var(--muted);font-size:13px">${esc(role)}</div></div>`; if(tel.length>=10)h+=`<div style="display:flex;gap:8px"><a class="btn small" href="tel:${t}">Call</a><a class="btn small ghost" href="sms:${t}">Text</a></div>`; return h+`</div>`; }
const _WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function dayName(d){ try{ const p=String(d).split('-'); const dt=new Date(+p[0],+p[1]-1,+p[2]); return _WD[dt.getDay()]||''; }catch(e){ return ''; } }
function journeyStepper(stage, kind, touring){
  const steps = kind==='sell'?['Preparing','On market','Under contract','Closing']:['Search','Touring','Under contract','Closing'];
  let active; if(stage==='closed')active=4; else if(stage==='closing')active=3; else if(stage==='under_contract')active=2; else active=(kind==='sell')?1:(touring?1:0);
  let h=`<div class="jrny"><span class="jlbl">Your ${kind==='sell'?'selling':'buying'} journey</span>`;
  steps.forEach((st,i)=>{ if(i)h+=`<span class="jline${i<=active?' done':''}"></span>`; const cls=i<active?'done':(i===active?'on':''); h+=`<span class="jstep ${cls}"><span class="jdot"></span>${esc(st)}</span>`; });
  return h+`</div>`;
}
function listingOf(pages){ for(const p of pages){ const c=p.content||{}; if(c.listing && (c.listing.address||c.listing.price||c.listing.status)) return c.listing; } return null; }
function listingCard(L){
  if(!L) return '';
  const line=[L.beds&&(esc(L.beds)+' bd'), L.baths&&(esc(L.baths)+' ba'), L.sqft&&(esc(L.sqft)+' sqft')].filter(Boolean).join(' · ');
  const sub=[line, L.propertyType&&esc(L.propertyType)].filter(Boolean).join(' · ');
  const st=esc(L.status||'Active');
  const _ph=(L.photoUrl&&/^https?:/i.test(L.photoUrl))?`<div style="margin-bottom:12px"><img src="${esc(L.photoUrl)}" alt="" style="display:block;width:100%;max-height:240px;object-fit:cover;border-radius:12px"></div>`:'';
  return `<div class="card" style="margin-top:16px">${_ph}<div class="row" style="align-items:flex-start;gap:12px"><div style="min-width:0"><span class="klabel">Your listing</span><div class="big" style="font-size:22px;margin-top:2px">${esc(L.address||'Your home')}</div>`
    + (L.price?`<div style="font-size:19px;color:var(--jade);font-weight:700;margin-top:4px">${esc(L.price)}</div>`:'')
    + (sub?`<div style="color:var(--muted);font-size:14px;margin-top:4px">${sub}</div>`:'')
    + (L.mls?`<div style="color:var(--muted);font-size:12px;margin-top:4px">MLS #${esc(L.mls)}</div>`:'')
    + `</div><span style="flex:0 0 auto;font-size:12px;font-weight:700;background:rgba(51,81,67,.1);color:var(--jade);border-radius:99px;padding:5px 12px;white-space:nowrap">${st}</span></div></div>`;
}
function todaySection(pages, clientName, stage, lender, agent, brandHead, kind){
  agent=agent||{};
  let openList=[], keyDates=[], latestUpdate=null;
  for(const p of pages){const c=p.content||{};(c.updates||[]).forEach(u=>{if(u&&u.text&&!latestUpdate)latestUpdate=u;});(c.nextSteps||[]).forEach((st,si)=>{if(st&&st.text&&!st.done&&p.page_type!=='custom')openList.push({text:st.text,slug:slugOf(p),id:st.id||('i'+si)});});(c.keyDates||[]).forEach(d=>keyDates.push(d));}
  const td=tourDaysOf(pages); const upcoming=td?td.days.filter(d=>(d.date||'')>=todayStr()):[]; const nextDay=upcoming[0];
  const uc=stage==='under_contract'||stage==='closing', closed=stage==='closed'; const touring=!!nextDay;
  const sub = closed?'Your journey with us, start to close.':(uc?'On the path to closing.':(kind==='sell'?'Your listing, thoughtfully organized.':'Your home search, thoughtfully organized.'));
  let h=`<div data-sec="today"><h1 id="greet">Welcome back, ${esc(clientName)}.</h1><p class="sub">${esc(sub)}</p>`;
  h+=journeyStepper(stage, kind, touring);
  let band;
  if(closed){ band={k:'Congratulations',big:'It’s official — welcome home.',meta:'Your transaction has closed. Thank you for trusting us.',btn:null}; }
  else if(uc){ const cl=keyDates.find(d=>/clos/i.test(d.label||'')); let m='You’re under contract.'; if(cl&&cl.date){const dl=Math.ceil((new Date(cl.date+'T12:00:00Z').getTime()-Date.now())/86400000); m=dl>0?('Closing '+fmtDate(cl.date)+' · '+dl+' day'+(dl===1?'':'s')+' to go'):('Closing '+fmtDate(cl.date));} band={k:'Milestone',big:'You’re under contract',meta:m,btn:{label:'View roadmap',go:'roadmap'}}; }
  else if(nextDay){ const n=nextDay.stops.length; const fs=nextDay.stops[0]||{}; const dn=dayName(nextDay.date); band={k:'Up next',big:(dn?dn+'’s home tour':'Your next tour'),meta:fmtDate(nextDay.date)+' · '+n+' home'+(n===1?'':'s')+(fs.time?' · '+fs.time:''),btn:{label:'View tour & homes',go:'homestours'}}; }
  else if(latestUpdate){ band={k:'Latest',big:'A note from your agent',meta:latestUpdate.text,btn:(kind==='sell'?{label:'Open your listing',go:'listing'}:{label:'Open roadmap',go:'roadmap'})}; }
  else { band={k:'Welcome',big:(kind==='sell'?'Your home sale starts here':'Your home search starts here'),meta:'Everything we’re working on together lives in one place.',btn:{label:'Get started',go:'homestours'}}; }
  h+=`<div class="upnext"><div style="min-width:0"><div class="k">${esc(band.k)}</div><div class="big">${esc(band.big)}</div><div class="meta">${esc(band.meta)}</div></div>`+(band.btn?`<div class="cta"><a class="btnw" data-go="${esc(band.btn.go)}">${esc(band.btn.label)} →</a></div>`:'')+`</div>`;
  const _up=keyDates.filter(d=>d&&d.date&&d.date>=todayStr()).sort((a,b)=>(a.date||'').localeCompare(b.date||''))[0];
  if(_up && !(uc && /clos/i.test(_up.label||''))){ const _dl=daysLabel(_up.date); h+=`<div class="card" data-go="roadmap" style="margin-top:16px;cursor:pointer;border-left:4px solid var(--jade)"><span class="klabel">Next up</span><div class="big" style="font-size:18px;margin-top:2px">${esc(_up.label||'Upcoming')}</div><div class="meta" style="color:var(--muted);margin-top:2px">${esc(fmtDate(_up.date))}${_dl?' · '+_dl:''}</div>${_up.note?`<div class="why" style="margin-top:6px">${esc(_up.note)}</div>`:''}</div>`; }
  if(openList.length){ h+=`<div class="card" id="todayNext" style="margin-top:16px"><span class="klabel">Your next steps</span><div class="nextlist">`+openList.slice(0,5).map(st=>`<div class="nl" data-go="roadmap" data-stepid="${esc(st.id)}"><span class="nc"></span><span class="nt">${esc(st.text)}</span><span class="nsar">→</span></div>`).join('')+`</div></div>`; }
  const guide=pages.find(p=>p.page_type==='custom'&&!(p.content&&p.content.hidden));
  const col1 = guide?`<div class="card ovlink" data-go="p-${esc(slugOf(guide))}"><span class="klabel">Explore</span><div class="big" style="font-size:20px">${esc(labelOf(guide))}</div><div class="why" style="margin-top:4px">Your guide — tap to open.</div></div>`:'';
  const first=esc((agent.name||'your agent').split(' ')[0]);
  const noteText=(latestUpdate&&latestUpdate.text)?latestUpdate.text:'We’ll keep your favorites, questions, and next steps together here.';
  const col2=`<div class="card"><div class="notecard">`+(brandHead?`<img src="${esc(brandHead)}" alt="">`:'')+`<div style="min-width:0"><span class="klabel">A note from ${first}</span><p style="margin:6px 0 10px">${esc(noteText)}</p><a class="btn small" data-go="messages">Message ${first} →</a></div></div></div>`;
  const _f=esc((agent.name||'your agent').split(' ')[0]||'your agent');
  h+=`<style>.tdhead{display:flex;align-items:center;justify-content:space-between;gap:10px}.tdadd{background:transparent;border:1px solid var(--jade);color:var(--jade);border-radius:8px;padding:5px 11px;font:inherit;font-weight:600;font-size:13px;cursor:pointer}.tdform{margin-top:12px;display:flex;flex-direction:column;gap:8px}.tdin{width:100%;padding:9px 11px;border:1px solid rgba(166,182,164,.6);border-radius:10px;font:inherit;color:inherit;background:#fff}textarea.tdin{resize:vertical}.tdrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.tdsel,.tddate{width:auto}.tdlist{margin-top:12px;display:flex;flex-direction:column}.td{display:flex;align-items:flex-start;gap:11px;padding:10px 2px;border-top:1px solid rgba(166,182,164,.28)}.td:first-child{border-top:0}.tdck{flex:0 0 auto;width:22px;height:22px;margin-top:1px;border:1.5px solid var(--jade);border-radius:6px;background:#fff;color:#fff;cursor:pointer;font-size:13px;line-height:1;display:grid;place-items:center;padding:0}.td.done .tdck{background:var(--jade)}.tdmain{min-width:0;flex:1}.tdtitle{font-weight:600;font-size:15px;word-break:break-word}.td.done .tdtitle{text-decoration:line-through;color:var(--muted);font-weight:500}.tdmeta{font-size:12.5px;color:var(--muted);margin-top:2px}.tdmeta.overdue{color:#b0563f}.tdviewall{display:inline-block;margin-top:10px;color:var(--jade);font-size:13px;font-weight:600;cursor:pointer;text-decoration:none}.ntlist{display:flex;flex-direction:column;gap:10px}.nt{border:1px solid rgba(166,182,164,.4);border-radius:12px;padding:11px 13px;background:#fff}.ntbody{font-size:14.5px;word-break:break-word;white-space:pre-wrap}.ntfoot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:8px}.ntbadge{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;border-radius:99px;padding:2px 8px;background:rgba(51,81,67,.09);color:var(--jade)}.ntbadge.v-me{background:rgba(21,32,26,.07);color:var(--muted)}.ntwho{font-size:12px;color:var(--muted)}.ntacts{margin-left:auto;display:flex;gap:14px}.ntmk{background:transparent;border:0;color:var(--jade);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:0}.ntdel{background:transparent;border:0;color:var(--muted);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:0}.tdacts{display:flex;gap:14px;align-items:center;margin-left:auto;padding-left:8px}.tdedit,.ntedit{background:transparent;border:0;color:var(--jade);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:0}.tddel{background:transparent;border:0;color:var(--muted);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:0}.td.editing,.nt.editing{display:block}</style>`;
  h+=`<div class="card tdcard" style="margin-top:16px"><div class="tdhead"><span class="klabel">Your to-dos</span><button class="tdadd" id="tdAdd" type="button">+ Add</button></div><div id="tdForm" class="tdform" hidden><input id="tdTitle" class="tdin" placeholder="What needs doing?" maxlength="200"><div class="tdrow"><select id="tdWho" class="tdin tdsel"><option value="client">Me</option><option value="agent">${_f}</option></select><input id="tdDue" class="tdin tddate" type="date"></div><div class="tdrow"><button class="btn small" id="tdSave" type="button">Add to-do</button><button class="btn small ghost" id="tdCancel" type="button">Cancel</button><span class="status" id="tdStatus"></span></div></div><div id="tdList" class="tdlist"><div class="why">Loading\u2026</div></div><a class="tdviewall" id="tdViewAll" hidden>View all</a></div>`;
  h+=`<div class="card ntcard" style="margin-top:16px"><span class="klabel">Notes &amp; questions</span><p class="why" style="margin-top:4px">Jot a question, a must-have, a reminder \u2014 keep it private, or share with ${_f} or your whole group.</p><div id="ntCompose"><textarea id="ntBody" class="tdin" placeholder="Type a note or question\u2026" maxlength="1000" rows="2"></textarea><div class="tdrow" style="margin-top:8px"><select id="ntVis" class="tdin tdsel"><option value="me">Only me</option><option value="agent">Share with ${_f}</option><option value="household">Share with household &amp; ${_f}</option></select><button class="btn small" id="ntSave" type="button">Add note</button><span class="status" id="ntStatus"></span></div></div><div id="ntList" class="ntlist" style="margin-top:12px"><div class="why">Loading\u2026</div></div></div>`;
  h+=`<div class="ovcards">${col1}${col2}</div>`;
  return h+`</div>`;
}
function homesSection(allHomes, fb){ const ranked=(allHomes||[]).slice().sort((a,b)=>avgScore(fb,(b.id||b.address))-avgScore(fb,(a.id||a.address))); let h=`<div data-sec="homes" hidden><h1>Homes</h1><p class="sub">Every home you’ve toured or we’ve added. Sort by your top picks or by price.</p><div style="margin-top:14px">`+homeSortBlock(ranked,fb)+`</div></div>`; return h; }
function tourSection(pages, clientSlug, fb){
  const td=tourDaysOf(pages); if(!td) return ''; const pageSlug=SLUG_BY_TYPE[td.page.page_type]||'buyer';
  const today=todayStr(); const upcoming=td.days.filter(d=>(d.date||'')>=today); const past=td.days.filter(d=>(d.date||'')<today);
  const totalUp=upcoming.reduce((n,d)=>n+d.stops.length,0);
  let h=`<div data-sec="tour" hidden><h1>Your tours</h1><p class="sub">${totalUp?totalUp+' home'+(totalUp===1?'':'s')+' coming up — rate each as you go.':'Your showings, and how you rated them.'}</p>`;
  h+=`<p class="why" style="margin-top:6px">Rate each home below. Your group sees your take based on your sharing setting — change it under Settings.</p>`;
  upcoming.forEach(d=>{ const di=td.days.indexOf(d); const meta=[d.time?('Starts '+esc(d.time)):'',d.meetAt?('Meet at '+esc(d.meetAt)):''].filter(Boolean).join(' \u00b7 '); h+=`<div class="daysec"><div class="dayhead"><div><span class="klabel">${esc(fmtDate(d.date))}</span> <span class="klabel">\u00b7 ${d.stops.length} home${d.stops.length===1?'':'s'}</span></div>`+calLinksDay(d,clientSlug,pageSlug,di)+`</div>`+(meta?`<p class="why" style="margin-top:4px">${meta}</p>`:'')+(d.instructions?`<div class="card" style="margin-top:10px"><span class="klabel">From your agent</span><div style="margin-top:4px">${esc(d.instructions)}</div></div>`:'')+d.stops.map(function(x){return propCard(x,null,{noReq:true});}).join('')+`</div>`; });
  if(!upcoming.length){ h+=`<p class="why" style="margin-top:10px">No upcoming tours scheduled right now. Homes you’ve already seen live on the Homes tab, ranked by your group.</p>`; }
  h+=`</div>`; return h;
}
function messagesSection(a){return `<div data-sec="messages" hidden><h1>Messages</h1><p class="sub">A shared board for everyone on this hub — and ${esc(a||'your agent')}. Every post is visible to the whole group.</p><div class="card" style="margin-top:16px"><form id="chatForm"><textarea id="cBody" placeholder="Share an update, a question, anything for the group…"></textarea><div style="margin-top:10px"><button class="btn" type="submit">Post</button><span class="status" id="cStatus"></span></div></form></div><div class="board" id="chatThread" style="margin-top:14px"></div></div>`;}
function settingsSection(vis,myEmail,ep){ep=ep||{};const ck=(k)=>ep[k]===false?'':' checked';const v=vis||'shared';const o=(x,lab)=>`<option value="${x}"${v===x?' selected':''}>${lab}</option>`;return `<div data-sec="settings" hidden><h1>Settings</h1><p class="sub">Control how you show up to your group, and what we email you.</p><div class="card" style="margin-top:16px"><label class="f" for="visSel">How your ratings &amp; notes show to your group</label><select class="vissel" id="visSel">${o('shared','Shared — with my name')}${o('anon','Anonymous — counts, no name')}${o('agent','Private — only my agent')}${o('me','Private — only me')}</select> <span class="status" id="visStatus"></span><p class="why" style="margin-top:8px">Applies to all your ratings and notes. “Only my agent” hides your take from the rest of the group; “only me” keeps it just for you.</p></div><div class="card" style="margin-top:14px"><form id="prefForm"><span class="klabel">Email me at ${esc(myEmail||'your email')}</span><label class="opt" style="margin-top:8px"><input type="checkbox" id="pNotes"${ck('notes')}> New notes &amp; messages</label><label class="opt"><input type="checkbox" id="pUpdates"${ck('updates')}> Updates on my journey</label><label class="opt"><input type="checkbox" id="pHomes"${ck('homes')}> New homes added</label><label class="opt"><input type="checkbox" id="pDocs"${ck('docs')}> New documents shared</label><div style="margin-top:12px"><button class="btn" type="submit">Save</button><span class="status" id="pStatus"></span></div></form></div><div class="card" style="margin-top:14px"><span class="klabel">Password</span><p class="why" style="margin:6px 0 10px">You can sign in anytime with an emailed link \u2014 no password required. Prefer a password? Set or change it here.</p><label class="f" for="setpwField">New password</label><input type="password" id="setpwField" autocomplete="new-password" placeholder="At least 6 characters"><div style="margin-top:12px"><button class="btn" id="setpwBtn" type="button">Save password</button> <span class="status" id="setpwStatus"></span></div></div></div>`;}

function agentSection(agent){
  if(!agent||!(agent.name||agent.bio)) return '';
  const tel=(agent.phone||'').replace(/\D/g,''); const t=tel.length===10?'+1'+tel:(tel.length===11&&tel[0]==='1'?'+'+tel:'+'+tel);
  const meta=[agent.business,agent.market&&('Serving '+agent.market),agent.years&&(agent.years+(String(agent.years).match(/exp|yr|year/i)?'':' yrs experience'))].filter(Boolean).join(' · ');
  let h=`<div data-sec="agent" hidden><h1>Your agent</h1><div class="card" style="margin-top:16px"><div class="big" style="font-size:22px">${esc(agent.name||'Your agent')}</div>`;
  if(meta)h+=`<div style="color:var(--muted);font-size:13px;margin-top:2px">${esc(meta)}</div>`;
  if(agent.bio)h+=`<p style="margin:10px 0 0">${esc(agent.bio)}</p>`;
  h+=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">`;
  if(tel.length>=10)h+=`<a class="btn small" href="tel:${t}">Call</a><a class="btn small ghost" href="sms:${t}">Text</a>`;
  if(agent.email)h+=`<a class="btn small ghost" href="mailto:${esc(agent.email)}">Email</a>`;
  if(agent.website)h+=`<a class="btn small ghost" href="${esc(/^https?:/i.test(agent.website)?agent.website:'https://'+agent.website)}" target="_blank" rel="noreferrer">Website</a>`;
  h+=`</div></div></div>`; return h;
}
function activitySection(sc){
  const ev=[];
  (sc.updates||[]).forEach(u=>ev.push({date:u.date||'',label:'Update',detail:u.text||''}));
  (sc.offers||[]).forEach(o=>ev.push({date:o.by||o.date||'',label:'Offer received',detail:(o.amount||'')+(o.terms?(' · '+o.terms):'')}));
  (sc.showings||[]).forEach(x=>ev.push({date:'',when:x.when||'',label:x.feedback?'Showing feedback':'Showing',detail:x.note||''}));
  (sc.openHouses||[]).forEach(o=>ev.push({date:'',when:o.when||'',label:'Open house',detail:o.note||''}));
  (sc.keyDates||[]).forEach(d=>ev.push({date:d.date||'',label:d.label||'Milestone',detail:''}));
  let h=`<div data-sec="activity" hidden><h1>Activity</h1>`;
  if(!ev.length){ return h+`<p class="sub">Your listing’s story will build here — showings, feedback, price changes, and offers.</p></div>`; }
  ev.sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  h+=`<p class="sub">Everything happening with your listing, newest first.</p><div style="margin-top:14px">`;
  ev.forEach(e=>{ const when=e.date?fmtDate(e.date):(e.when||''); h+=`<div class="prop"><div class="row"><span class="addr">${esc(e.label)}</span><span style="color:var(--muted);font-size:13px">${esc(when)}</span></div>${e.detail?`<div style="color:var(--muted);font-size:14px;margin-top:4px">${esc(e.detail)}</div>`:''}</div>`; });
  return h+`</div></div>`;
}
function showingsSection(sc){
  const sh=sc.showings||[];
  let h=`<div data-sec="showings" hidden><h1>Showings</h1><p class="sub">${sh.length?sh.length+' logged — with buyer feedback where we have it.':'Showings and buyer feedback will appear here.'}</p>`;
  sh.forEach(x=>{ h+=`<div class="prop"><div class="addr">${esc(x.when||'Showing')}</div>${x.note?`<div style="color:var(--muted);font-size:14px;margin-top:6px">${esc(x.note)}</div>`:''}</div>`; });
  return h+`</div>`;
}
function offersSection(sc){
  const of=sc.offers||[];
  let h=`<div data-sec="offers" hidden><h1>Offers</h1><p class="sub">${of.length?of.length+' offer'+(of.length===1?'':'s')+' on the table.':'Offers will show here as they come in.'}</p>`;
  of.forEach(o=>{ h+=`<div class="prop"><div class="row"><span class="addr">${esc(o.amount||'Offer')}</span>${o.by?`<span style="color:var(--muted);font-size:13px">respond by ${esc(fmtDate(o.by))}</span>`:''}</div>${o.terms?`<div style="color:var(--muted);font-size:14px;margin-top:4px">${esc(o.terms)}</div>`:''}</div>`; });
  return h+`</div>`;
}
function docsCount(pages){ let n=0; for(const p of pages){((p.content||{}).documents||[]).forEach(d=>{if(d&&d.name)n++;});} return n; }
function docsSection(pages, agentName){
  const docs=[];
  for(const p of pages){const c=p.content||{};(c.documents||[]).forEach(d=>{if(d&&d.name)docs.push({name:d.name,type:d.type||'',url:d.url||'',note:d.note||'',from:labelOf(p)});});}
  if(!docs.length) return '';
  let h=`<div data-sec="docs" hidden><h1>Documents</h1><p class="sub">Everything ${esc(agentName||'your agent')} has shared with you, in one place.</p><div style="margin-top:16px">`;
  docs.forEach(d=>{ const u=(d.url&&/^(https?:|blob:)/i.test(d.url))?d.url:''; h+=`<div class="card" style="margin-top:10px"><div class="row" style="align-items:center;gap:12px"><div style="min-width:0"><div style="font-weight:700">${esc(d.name)}</div>`+((d.type||d.from)?`<div style="color:var(--muted);font-size:13px">${esc([d.type,d.from].filter(Boolean).join(' · '))}</div>`:'')+`</div>`+(u?`<a class="btn small ghost" href="${esc(u)}" target="_blank" rel="noreferrer">Open</a>`:`<span style="color:var(--muted);font-size:13px">Shared by your agent</span>`)+`</div>`+(d.note?`<div class="docnote">${esc(d.note)}</div>`:'')+`</div>`; });
  return h+`</div></div>`;
}
function infoHas(pages, lender, agent){ let kd=0; for(const p of pages){((p.content||{}).keyDates||[]).forEach(d=>{if(d&&d.label)kd++;});} const hasTeam=(agent&&(agent.name||agent.phone))||(lender&&(lender.name||lender.phone)); return kd>0||hasTeam; }
function infoSection(pages, lender, agent){
  let keyDates=[]; for(const p of pages){((p.content||{}).keyDates||[]).forEach(d=>{if(d&&d.label)keyDates.push(d);});}
  const hasTeam=(agent&&(agent.name||agent.phone))||(lender&&(lender.name||lender.phone));
  if(!keyDates.length && !hasTeam) return '';
  let h=`<div data-sec="info" hidden><h1>Key info</h1><p class="sub">The details that matter for your transaction, at a glance.</p>`;
  if(keyDates.length){ h+=`<div class="card" style="margin-top:14px"><span class="klabel">Important dates</span>`+keyDates.map(d=>`<div class="row" style="margin-top:10px"><span style="font-weight:600">${esc(d.label)}</span><span style="color:var(--muted)">${d.date?esc(fmtDate(d.date)):''}</span></div>`+(d.note?`<div class="why" style="margin:2px 0 0">${esc(d.note)}</div>`:'')).join('')+`</div>`; }
  if(hasTeam){ h+=`<div class="card" style="margin-top:14px"><span class="klabel">Your team</span>`+((agent&&(agent.name||agent.phone))?teamRow(agent.name||'Your agent','Agent',agent.phone):'')+((lender&&(lender.name||lender.phone))?teamRow(lender.name||'Versatile Lending','Lender',lender.phone):'')+`</div>`; }
  return h+`</div>`;
}
function homesToursSection(pages, clientSlug, fb, allHomes){
  const td=tourDaysOf(pages);
  let h=`<div data-sec="homestours" hidden><h1>Homes &amp; Tours</h1>`; let any=false;
  if(td){ const today=todayStr(); const upcoming=td.days.filter(d=>(d.date||'')>=today); const pageSlug=SLUG_BY_TYPE[td.page.page_type]||'buyer';
    if(upcoming.length){ any=true; h+=`<p class="sub">Your upcoming tours — rate each home as you go.</p>`;
      upcoming.forEach(d=>{ const di=td.days.indexOf(d); const meta=[d.time?('Starts '+esc(d.time)):'',d.meetAt?('Meet at '+esc(d.meetAt)):''].filter(Boolean).join(' · '); h+=`<div class="daysec"><div class="dayhead"><div><span class="klabel">${esc(fmtDate(d.date))}</span> <span class="klabel">· ${d.stops.length} home${d.stops.length===1?'':'s'}</span></div>`+calLinksDay(d,clientSlug,pageSlug,di)+`</div>`+(meta?`<p class="why" style="margin-top:4px">${meta}</p>`:'')+(d.instructions?`<div class="card" style="margin-top:10px"><span class="klabel">From your agent</span><div style="margin-top:4px">${esc(d.instructions)}</div></div>`:'')+d.stops.map(function(x){return propCard(x,null,{noReq:true});}).join('')+`</div>`; });
    }
  }
  if(allHomes&&allHomes.length){ any=true; const ranked=allHomes.slice().sort((a,b)=>avgScore(fb,(b.id||b.address))-avgScore(fb,(a.id||a.address))); h+=`<div style="margin-top:${td?'22px':'4px'}"><span class="klabel">All homes</span><p class="why" style="margin:4px 0 2px">Rate any home to weigh in \u2014 then sort by your top picks or by price.</p>`+homeSortBlock(ranked,fb)+`</div>`; }
  if(!any) h+=`<p class="sub">Saved homes and tours will appear here as your agent adds them.</p>`;
  return h+`</div>`;
}
function listingSection(sc, pages){
  sc=sc||{}; const ev=[];
  (sc.updates||[]).forEach(u=>ev.push({date:u.date||'',label:'Update',detail:u.text||''}));
  (sc.offers||[]).forEach(oo=>ev.push({date:oo.by||oo.date||'',label:'Offer',detail:(oo.amount||'')+(oo.terms?(' · '+oo.terms):'')}));
  (sc.showings||[]).forEach(x=>ev.push({date:'',when:x.when||'',label:'Showing',detail:x.note||''}));
  (sc.openHouses||[]).forEach(o=>ev.push({date:'',when:o.when||'',label:'Open house',detail:o.note||''}));
  (sc.keyDates||[]).forEach(d=>ev.push({date:d.date||'',label:d.label||'Milestone',detail:''}));
  const L=(pages?listingOf(pages):null)||sc.listing||null;
  let h=`<div data-sec="listing" hidden><h1>Your listing</h1>`;
  if(L) h+=listingCard(L);
  if(!ev.length){ if(!L) h+=`<p class="sub">Your listing’s story — showings, feedback, and offers — will build here.</p>`; else h+=`<p class="sub" style="margin-top:16px">Updates — showings, feedback, and offers — will build here as they happen.</p>`; return h+`</div>`; }
  ev.sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  h+=`<p class="sub" style="margin-top:${L?'20px':'0'}">Everything happening with your listing, newest first.</p><div style="margin-top:14px">`;
  ev.forEach(e=>{ const when=e.date?fmtDate(e.date):(e.when||''); h+=`<div class="prop"><div class="row"><span class="addr">${esc(e.label)}</span><span style="color:var(--muted);font-size:13px">${esc(when)}</span></div>${e.detail?`<div style="color:var(--muted);font-size:14px;margin-top:4px">${esc(e.detail)}</div>`:''}</div>`; });
  return h+`</div></div>`;
}
function postCloseItems(pages){ var out=[]; for(var i=0;i<pages.length;i++){ var pc=(pages[i].content||{}).postClose; if(Array.isArray(pc)) pc.forEach(function(x){ if(x&&x.text) out.push({id:x.id||('pc'+i),text:x.text,note:x.note||''}); }); } return out; }
function roadmapSection(pages, stage, kind, seller){
  const td=tourDaysOf(pages);
  let keyDates=[]; for(const p of pages){((p.content||{}).keyDates||[]).forEach(d=>{if(d&&d.label)keyDates.push(d);});}
  let steps=[]; for(const p of pages){ if(p.page_type==='custom')continue; (((p.content||{}).nextSteps)||[]).forEach((st,si)=>{ if(st&&st.text)steps.push(Object.assign({},st,{id:st.id||('i'+si)})); }); }
  const doneN=steps.filter(st=>st.done).length;
  let h=`<div data-sec="roadmap" hidden><h1>Your roadmap</h1><p class="sub">Where you are, what’s coming up, and what to do next.</p>`;
  h+=`<div style="margin-top:14px">`+journeyStepper(stage, kind, !!td)+`</div>`;
  if(steps.length){const pct=Math.round(doneN/steps.length*100);h+=`<div class="card stepcard" style="margin-top:16px"><div class="row"><span class="klabel">Your next steps</span><span class="klabel steptally">${doneN}/${steps.length} done</span></div><div class="bar"><i class="stepfill" style="width:${pct}%"></i></div>`+steps.map((st,si)=>`<button type="button" class="chk stepitem ${st.done?'done':''}" data-stepid="${esc(st.id)}"><span class="m">${st.done?'✓':'○'}</span><span>${esc(st.text)}</span></button>`).join('')+`</div>`;}
  if(keyDates.length){ const _s=keyDates.slice().sort((a,b)=>((a.date||'9999')).localeCompare(b.date||'9999')); const _nx=_s.filter(d=>d.date&&d.date>=todayStr())[0]; h+=`<div class="card" style="margin-top:14px"><span class="klabel">Milestones &amp; key dates</span>`+_s.map(d=>{ const _isn=_nx&&d===_nx; const _dl=(d.date&&d.date>=todayStr())?daysLabel(d.date):''; return `<div class="row" style="margin-top:10px"><span style="font-weight:600">${esc(d.label)}${_isn?' <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--jade);background:rgba(51,81,67,.1);border-radius:99px;padding:2px 7px;margin-left:6px">Next</span>':''}</span><span style="color:var(--muted)">${d.date?esc(fmtDate(d.date)):''}${_dl?' · '+_dl:''}</span></div>`+(d.note?`<div class="why" style="margin:2px 0 0">${esc(d.note)}</div>`:''); }).join('')+`</div>`; }
  var pc=postCloseItems(pages); if(pc.length){ h+=`<div class="card stepcard" style="margin-top:16px"><div class="row"><span class="klabel">After you close</span><span class="klabel steptally">0/${pc.length} done</span></div><p class="why" style="margin:4px 0 6px">A few things to take care of once the keys are yours — check each off as you go.</p><div class="bar"><i class="stepfill" style="width:0%"></i></div>`+pc.map(function(st){return `<button type="button" class="chk stepitem" data-stepid="${esc(st.id)}"><span class="m">○</span><span>${esc(st.text)}${st.note?`<span class="pcn"> — ${esc(st.note)}</span>`:''}</span></button>`;}).join('')+`</div>`; }
  if(!steps.length && !keyDates.length && !pc.length) h+=`<p class="why" style="margin-top:12px">Your milestones and next steps will appear here as your journey moves along.</p>`;
  return h+`</div>`;
}
const GLOSSARY = [
  { t:'Pre-approval', s:'buy', d:'A lender\'s written estimate of how much they\'ll lend you, based on a real look at your finances. Stronger than a pre-qualification, and what sellers want to see with an offer.' },
  { t:'Earnest money', s:'buy', d:'A good-faith deposit (often around 1% of the price) you put down when your offer is accepted. It\'s held in escrow and credited toward your purchase at closing.' },
  { t:'Down payment', s:'buy', d:'The cash you pay up front toward the price. The rest is covered by your mortgage. More down usually means a lower monthly payment.' },
  { t:'Closing costs', s:'buy', d:'The fees to finalize your loan and purchase — lender, title, and prepaid taxes/insurance. For buyers this is usually about 2–3% of the price, on top of your down payment.' },
  { t:'PMI', s:'buy', d:'Private mortgage insurance — an extra monthly charge when your down payment is under 20%. It protects the lender, and typically drops off once you have enough equity.' },
  { t:'Points', s:'buy', d:'Optional fees paid to the lender up front to buy down your interest rate. One point is 1% of the loan amount.' },
  { t:'DTI (debt-to-income)', s:'buy', d:'Your monthly debt payments divided by your gross monthly income. Lenders use it to decide how much you can borrow.' },
  { t:'Inspection', s:'buy', d:'A professional once-over of the home\'s condition so you know what you\'re buying before you\'re locked in. It can be a contingency that lets you renegotiate or walk away.' },
  { t:'Homestead exemption', s:'buy', d:'A property-tax break on your primary residence that you file for after you buy. It lowers the taxable value of your home.' },
  { t:'Escalation clause', s:'buy', d:'An offer term that automatically raises your bid, up to a cap you set, if there are competing offers.' },
  { t:'Contingency', s:'both', d:'A condition in the contract that has to be met or the deal can change or end. Common ones are inspection, appraisal, and financing — they protect you if something comes up.' },
  { t:'Appraisal', s:'both', d:'A licensed, independent valuation of the home. Lenders require it to confirm the home is worth the loan amount.' },
  { t:'Appraisal gap', s:'both', d:'When a home appraises for less than the agreed price. The contract spells out who makes up the difference — the buyer in cash, a lower price, or a mix.' },
  { t:'Escrow', s:'both', d:'A neutral third party that holds money and documents until everyone has met the terms of the deal. Also the account your lender uses for taxes and insurance.' },
  { t:'Title insurance', s:'both', d:'Protects you and your lender if someone later claims ownership or an unpaid debt against the home.' },
  { t:'Under contract', s:'both', d:'You and the other party have a signed agreement and are working through the contingencies toward closing.' },
  { t:'Closing (settlement)', s:'both', d:'The final step where everyone signs, funds transfer, and ownership changes hands. For buyers, it\'s when you get the keys.' },
  { t:'HOA', s:'both', d:'Homeowners association — the group that maintains shared areas and sets community rules, funded by your dues. Review the rules and budget before you buy.' },
  { t:'Special assessment', s:'both', d:'A one-time HOA charge for a large shared expense (a new roof, a repaved lot) beyond the regular dues.' },
  { t:'Listing agreement', s:'sell', d:'Your contract with your agent to market and sell your home — it sets the terms, timeline, and commission.' },
  { t:'CMA', s:'sell', d:'A comparative market analysis — a pricing study of recent nearby sales your agent uses to set the right list price for your home.' },
  { t:'Net proceeds', s:'sell', d:'What you actually walk away with after your mortgage payoff, commissions, and closing costs come out of the sale price.' },
  { t:'Days on market (DOM)', s:'sell', d:'How long your listing has been active. Buyers watch this, so pricing it right from the start matters.' },
  { t:'Seller concessions', s:'sell', d:'Money you agree to credit the buyer, often toward their closing costs, to help a deal come together.' },
  { t:'Staging', s:'sell', d:'Preparing and furnishing your home so it photographs and shows at its best — often a strong return for a small cost.' },
];
function glossaryBlock(pages, dualJ){
  var extra=[]; for(var i=0;i<pages.length;i++){ var g=(pages[i].content||{}).glossary; if(Array.isArray(g)) g.forEach(function(x){ if(x&&x.term) extra.push({t:x.term,d:x.def||'',s:(x.side==='Buyer'?'buy':x.side==='Seller'?'sell':'both')}); }); }
  var all=GLOSSARY.concat(extra);
  // agent terms override built-ins with the same name (last wins)
  var byKey={}, order=[]; all.forEach(function(x){ var k=(x.t||'').trim().toLowerCase(); if(!(k in byKey))order.push(k); byKey[k]=x; });
  var terms=order.map(function(k){return byKey[k];}).sort(function(a,b){return a.t.localeCompare(b.t);});
  if(!terms.length) return '';
  function item(x){ return '<details class="gterm"><summary>'+esc(x.t)+(dualJ?' <span class="rtag '+(x.s==='sell'?'sel':x.s==='buy'?'buy':'')+'" style="font-size:9px;vertical-align:middle">'+(x.s==='sell'?'Seller':x.s==='buy'?'Buyer':'Both')+'</span>':'')+'</summary><div class="gdef">'+esc(x.d)+'</div></details>'; }
  var body;
  if(dualJ){ var buy=terms.filter(function(x){return x.s!=='sell';}); var sell=terms.filter(function(x){return x.s==='sell'||x.s==='both';});
    body='<div class="gsearch-wrap">'+terms.map(item).join('')+'</div>';
  } else {
    body='<div class="gsearch-wrap">'+terms.map(item).join('')+'</div>';
  }
  return '<div style="margin-top:18px"><span class="klabel">Common terms, explained</span><p class="why" style="margin:4px 0 8px">Real-estate words you\'ll run into — in plain language. Tap any to expand.</p><input class="gfilter" type="text" placeholder="Search terms…" oninput="(function(i){var q=i.value.toLowerCase();var ds=i.parentNode.querySelectorAll(\'.gterm\');for(var k=0;k<ds.length;k++){var tx=ds[k].textContent.toLowerCase();ds[k].style.display=tx.indexOf(q)>-1?\'\':\'none\';}})(this)">'+body+'</div>';
}
function resourcesSection(pages, agentNm, dualJ, recommendHtml){
  const isSel=(p)=>!!(p&&(p.hub_type==='seller'||/seller_hub|listing_presentation|under_contract/.test(p.page_type||'')));
  const tag=(se)=>dualJ?`<span class="rtag ${se?'sel':'buy'}">${se?'Seller':'Buyer'}</span>`:'';
  const edge=(se)=>dualJ?`border-left:3px solid ${se?'#b08d57':'#335143'};`:'';
  const docs=[]; for(const p of pages){((p.content||{}).documents||[]).forEach(d=>{if(d&&d.name)docs.push({name:d.name,type:d.type||'',url:d.url||'',note:d.note||'',from:labelOf(p),seller:isSel(p)});});}
  const guides=pages.filter(p=>p.page_type==='custom'&&!(p.content&&p.content.hidden));
  let hubSecs=''; for(const p of pages){ if(p.page_type==='custom')continue; const secs=((p.content||{}).sections||[]).filter(x=>x&&x.enabled!==false); if(secs.length) hubSecs+=secs.map((x,i)=>renderClientSec(x,i,p.content||{})).join(''); }
  let h=`<div data-sec="resources" hidden><h1>Resources</h1><p class="sub">Documents, guides, and helpful materials from ${esc(agentNm||'your agent')}.</p>`;
  if(dualJ) h+=`<div class="rlegend"><span class="rtag buy">Buyer</span> for your home search &nbsp;·&nbsp; <span class="rtag sel">Seller</span> for your sale</div>`;
  let any=false;
  if(guides.length){ any=true; h+=`<div style="margin-top:16px"><span class="klabel">Guides &amp; materials</span>`+guides.map(g=>{const se=isSel(g);return `<div class="card ovlink" data-go="p-${esc(slugOf(g))}" style="margin-top:10px;${edge(se)}">${tag(se)}<div style="font-weight:700">${esc(labelOf(g))}</div><div class="why" style="margin-top:2px">Tap to open →</div></div>`;}).join('')+`</div>`; }
  if(docs.length){ any=true; h+=`<div style="margin-top:18px"><span class="klabel">Documents</span>`+docs.map(d=>{const u=(d.url&&/^(https?:|blob:)/i.test(d.url))?d.url:'';return `<div class="card" style="margin-top:10px;${edge(d.seller)}"><div class="row" style="align-items:center;gap:12px"><div style="min-width:0">${tag(d.seller)}<div style="font-weight:700">${esc(d.name)}</div>`+((d.type||d.from)?`<div style="color:var(--muted);font-size:13px">${esc([d.type,d.from].filter(Boolean).join(' · '))}</div>`:'')+`</div>`+(u?`<a class="btn small ghost" href="${esc(u)}" target="_blank" rel="noreferrer">Open</a>`:`<span style="color:var(--muted);font-size:13px">Shared by your agent</span>`)+`</div>`+(d.note?`<div class="docnote">${esc(d.note)}</div>`:'')+`</div>`;}).join('')+`</div>`; }
  if(hubSecs){ any=true; h+=`<div style="margin-top:18px">`+hubSecs+`</div>`; }
  const gloss=glossaryBlock(pages,dualJ); if(gloss){ any=true; h+=gloss; }
  if(recommendHtml){ any=true; h+=recommendHtml; }
  if(!any) h+=`<p class="sub" style="margin-top:12px">Your agent hasn’t added resources yet.</p>`;
  return h+`</div>`;
}
function commuteSection(commute){
  if(!(commute&&commute.published)) return '';
  return `<div data-sec="commute" hidden><h1>Compare commutes</h1><p class="sub">Drive times from each home to the places that matter to you — work, school, daycare, the gym. Add or edit any place, then compare.</p>`
    +`<div class="card" style="margin-top:16px"><span class="klabel">Your regular places</span><p class="why" style="margin:4px 0 8px">Add as many as you like — two jobs, a school, a gym. Label each one.</p><div id="cmPlaces"></div><button type="button" class="btn small ghost" id="cmAddPlace" style="margin-top:8px">+ Add a place</button></div>`
    +`<div class="card" style="margin-top:14px"><span class="klabel">Homes to compare</span><div id="cmHomes" style="margin-top:8px"></div><div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn small ghost" id="cmAddHome">+ Add a home</button><button type="button" class="btn small ghost" id="cmPullFav">Use my saved favorites</button></div></div>`
    +`<div style="margin-top:14px;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><button type="button" class="btn" id="cmRun">Compare commutes</button><span class="status" id="cmStatus"></span></div>`
    +`<div id="cmResults" style="margin-top:16px"></div>`
    +`<p class="why" style="margin-top:10px">Driving times from OpenStreetMap routing, typical conditions (not live traffic). Verify before relying on them.</p></div>`;
}
function commuteScript(commute, fav, cid){
  const PL=(commute&&commute.places)||[]; const HM=(commute&&commute.homes)||[];
  return `<script>(function(){
  var SB=${jsJson(SB)},ANON=${jsJson(ANON)},CID=${jsJson(cid)},API='https://agentapp.jaderealestate.com/api/commute';
  var PLACES=${jsJson(PL)},HOMES=${jsJson(HM)},FAV=${jsJson(fav||[])};
  function tok(){var m=(document.cookie||'').match(/(?:^|; )sb_at=([^;]*)/);return m?decodeURIComponent(m[1]):'';}
  function uid(){return Math.random().toString(36).slice(2,9);}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function ids(a){a.forEach(function(x){if(!x.id)x.id=uid();});}
  ids(PLACES);ids(HOMES);
  if(!PLACES.length)PLACES.push({id:uid(),label:'Work',address:''});
  var st=document.createElement('style');st.textContent='.cmin{flex:1;min-width:0;padding:9px 11px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--surface)}.cmdel{background:none;border:0;color:var(--muted);font:inherit;font-weight:600;cursor:pointer;padding:0 4px}';document.head.appendChild(st);
  var saveT=null;
  function save(){clearTimeout(saveT);saveT=setTimeout(function(){
    var body={client_id:CID,places:PLACES.map(function(p){return {id:p.id,label:(p.label||'').trim()||'Place',address:(p.address||'').trim(),mode:p.mode||'Driving'};}),homes:HOMES.map(function(h){return {id:h.id,label:(h.label||h.address||'').trim(),address:(h.address||'').trim()};}),published:true,updated_at:new Date().toISOString()};
    fetch(SB+'/rest/v1/client_commute?on_conflict=client_id',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+(tok()||ANON),'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(body)}).catch(function(){});
  },600);}
  function renderPlaces(){var el=document.getElementById('cmPlaces');if(!el)return;el.innerHTML=PLACES.map(function(p){return '<div style="display:flex;gap:8px;margin-bottom:8px"><input class="cmin cmlabel" data-pid="'+esc(p.id)+'" value="'+esc(p.label)+'" placeholder="Work" style="max-width:120px"><input class="cmin cmaddr" data-pid="'+esc(p.id)+'" value="'+esc(p.address)+'" placeholder="Full address, city, state"><button type="button" class="cmdel" data-pdel="'+p.id+'">Remove</button></div>';}).join('');}
  function renderHomes(){var el=document.getElementById('cmHomes');if(!el)return;if(!HOMES.length){el.innerHTML='<p class="why">Add a home address, or use your saved favorites.</p>';return;}el.innerHTML=HOMES.map(function(h){return '<div style="display:flex;gap:8px;margin-bottom:8px"><input class="cmin cmhaddr" data-hid="'+esc(h.id)+'" value="'+esc(h.address)+'" placeholder="123 Elm St, Denver, CO"><button type="button" class="cmdel" data-hdel="'+h.id+'">Remove</button></div>';}).join('');}
  renderPlaces();renderHomes();
  document.addEventListener('input',function(e){var t=e.target;if(!t.classList)return;var pid=t.getAttribute('data-pid'),hid=t.getAttribute('data-hid');if(t.classList.contains('cmlabel')){var p=PLACES.filter(function(x){return x.id===pid;})[0];if(p){p.label=t.value;save();}}else if(t.classList.contains('cmaddr')){var p2=PLACES.filter(function(x){return x.id===pid;})[0];if(p2){p2.address=t.value;save();}}else if(t.classList.contains('cmhaddr')){var h=HOMES.filter(function(x){return x.id===hid;})[0];if(h){h.address=t.value;h.label=t.value;save();}}});
  document.addEventListener('click',function(e){var t=e.target;if(!t.getAttribute)return;
    if(t.id==='cmAddPlace'){PLACES.push({id:uid(),label:'',address:''});renderPlaces();return;}
    if(t.id==='cmAddHome'){HOMES.push({id:uid(),label:'',address:''});renderHomes();return;}
    if(t.id==='cmPullFav'){FAV.forEach(function(a){if(a&&!HOMES.some(function(h){return (h.address||'').toLowerCase()===String(a).toLowerCase();}))HOMES.push({id:uid(),label:a,address:a});});renderHomes();save();return;}
    var pd=t.getAttribute('data-pdel');if(pd){PLACES=PLACES.filter(function(x){return x.id!==pd;});renderPlaces();save();return;}
    var hd=t.getAttribute('data-hdel');if(hd){HOMES=HOMES.filter(function(x){return x.id!==hd;});renderHomes();save();return;}
    if(t.id==='cmRun'){runCompare();return;}});
  function runCompare(){var stt=document.getElementById('cmStatus'),btn=document.getElementById('cmRun');
    var places=PLACES.filter(function(p){return (p.address||'').trim();}).map(function(p){return {label:(p.label||'').trim()||'Place',address:p.address.trim(),mode:'Driving'};});
    var homes=HOMES.filter(function(h){return (h.address||'').trim();}).map(function(h){return {label:(h.label||h.address),address:h.address.trim()};});
    if(!homes.length){if(stt)stt.textContent='Add at least one home.';return;}
    if(!places.length){if(stt)stt.textContent='Add at least one place.';return;}
    save();btn.disabled=true;if(stt)stt.textContent='Estimating…';
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok()},body:JSON.stringify({homes:homes,places:places,chain:false})}).then(function(r){return r.json();}).then(function(j){btn.disabled=false;if(stt)stt.textContent='';if(!j||!j.ok){if(stt)stt.textContent=(j&&j.error)||'Could not get estimates.';return;}renderResults(j,places);}).catch(function(){btn.disabled=false;if(stt)stt.textContent='Could not get estimates — try again.';});}
  function renderResults(j,places){var el=document.getElementById('cmResults');if(!el)return;
    var head='<tr><th style="text-align:left;padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">Home</th>'+places.map(function(p){return '<th style="padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">'+esc(p.label)+'</th>';}).join('')+'</tr>';
    var rows=(j.results||[]).map(function(r){return '<tr style="border-top:1px solid var(--line)"><td style="padding:8px;font-weight:600">'+esc(r.home)+(r.found?'':' <span style=\"color:#b0563f;font-size:11px\">not found</span>')+'</td>'+(r.perPlace||[]).map(function(pp){return '<td style="padding:8px;text-align:center">'+(pp.minutes!=null?pp.minutes+' min':'—')+'</td>';}).join('')+'</tr>';}).join('');
    var miss=(j.missingPlaces&&j.missingPlaces.length)?'<p class="why" style="margin-top:8px;color:#b0563f">Could not locate: '+j.missingPlaces.map(esc).join(', ')+' — check the address.</p>':'';
    el.innerHTML='<div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><thead>'+head+'</thead><tbody>'+rows+'</tbody></table></div>'+miss;}
  })();</script>`;
}
function recommendBlock(agent, brand, agentNm, clientName){
  agent=agent||{}; brand=brand||{};
  var name=agentNm||agent.name||'your agent';
  var first=(name.split(' ')[0]||name);
  var email=((agent.email||'').trim())||((brand.email)||'');
  var phoneRaw=((agent.phone||'').trim())||((brand.phone)||'');
  var tel=(phoneRaw||'').replace(/\D/g,''); var telN=tel.length===10?'+1'+tel:(tel.length===11&&tel[0]==='1'?'+'+tel:(tel?'+'+tel:''));
  var web=((agent.website||brand.website||'')+'').trim();
  var webUrl=web?(/^https?:/i.test(web)?web:'https://'+web):'';
  var webShow=web.replace(/^https?:\/\//i,'').replace(/\/$/,'');
  var head=(brand.headshotUrl||brand.photo||'')+'';
  var biz=(agent.business||brand.business||'Jade Real Estate');
  var ig=((brand.instagram||'')+'').replace(/^@/,'');
  if(!(email||telN||webUrl)) return '';
  var share=jsJson({name:name,biz:biz,email:email,phone:phoneRaw,tel:telN,web:webUrl,webShow:webShow,head:head,ig:ig,first:first});
  var msg='I had a great experience working with '+name+(biz?' at '+biz:'')+'. If you\u2019re thinking about buying or selling, reach out'+(phoneRaw?' \u2014 '+phoneRaw:'')+(email?' \u2014 '+email:'')+'.';
  var h='<div class="card reccard" style="margin-top:18px" id="recWrap">';
  h+='<span class="klabel">Loving working with '+esc(first)+'?</span>';
  h+='<p class="why" style="margin:4px 0 2px">Pass '+esc(first)+'\u2019s name along \u2014 share a ready-made post for your story, text a friend, or copy a quick intro.</p>';
  h+='<div class="recbtns"><button type="button" class="btn small" id="recDown">Save a story graphic</button><button type="button" class="btn small ghost" id="recShare">Text a friend</button><button type="button" class="btn small ghost" id="recCopy">Copy intro</button></div>';
  h+='<span class="status" id="recStatus"></span>';
  h+='</div>';
  h+='<script>(function(){\n'
  +'var W=document.getElementById("recWrap");if(!W)return;var D='+share+';\n'
  +'var MSG='+jsJson(msg)+';\n'
  +'function flashR(t){var s=document.getElementById("recStatus");if(s){s.textContent=t;clearTimeout(s._t);s._t=setTimeout(function(){s.textContent="";},2600);}}\n'
  +'var copy=document.getElementById("recCopy");if(copy)copy.addEventListener("click",function(){var t=MSG+(D.web?" "+D.web:"");if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){flashR("Copied \\u2713");},function(){flashR("Copy failed");});}else{flashR("Copy not supported");}});\n'
  +'var sh=document.getElementById("recShare");if(sh)sh.addEventListener("click",function(){var t=MSG+(D.web?" "+D.web:"");if(navigator.share){navigator.share({title:D.name,text:t}).catch(function(){});}else{location.href="sms:?&body="+encodeURIComponent(t);}});\n'
  +'function drawStory(cb){var c=document.createElement("canvas");c.width=1080;c.height=1920;var x=c.getContext("2d");\n'
  +'var g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,"#15201a");g.addColorStop(1,"#335143");x.fillStyle=g;x.fillRect(0,0,1080,1920);\n'
  +'x.fillStyle="rgba(166,182,164,0.18)";x.fillRect(90,150,900,2);x.fillRect(90,1760,900,2);\n'
  +'x.textAlign="center";\n'
  +'function body(){x.fillStyle="#f2efeb";x.font="italic 60px Georgia, serif";x.fillText("Buying or selling in",540,900);x.fillText("Colorado?",540,975);\n'
  +'x.fillStyle="#a6b6a4";x.font="600 40px system-ui,Arial,sans-serif";x.fillText("Let\\u2019s talk \\u2014 I\\u2019d love to help.",540,1060);\n'
  +'x.fillStyle="#f2efeb";x.font="700 70px Georgia, serif";x.fillText(D.name||"",540,1260);\n'
  +'x.fillStyle="#a6b6a4";x.font="500 36px system-ui,Arial,sans-serif";x.fillText(D.biz||"Jade Real Estate",540,1320);\n'
  +'x.fillStyle="#f2efeb";x.font="400 38px system-ui,Arial,sans-serif";var ly=1440;if(D.phone){x.fillText(D.phone,540,ly);ly+=58;}if(D.email){x.fillText(D.email,540,ly);ly+=58;}if(D.webShow){x.fillText(D.webShow,540,ly);ly+=58;}if(D.ig){x.fillStyle="#a6b6a4";x.fillText("@"+D.ig,540,ly);}\n'
  +'x.fillStyle="#a6b6a4";x.font="italic 44px Georgia, serif";x.fillText("Jade Real Estate",540,1700);\n'
  +'cb(c);}\n'
  +'if(D.head){var img=new Image();img.crossOrigin="anonymous";img.onload=function(){try{x.save();x.beginPath();x.arc(540,470,180,0,Math.PI*2);x.closePath();x.clip();var r=Math.max(360/img.width,360/img.height);var w=img.width*r,hh=img.height*r;x.drawImage(img,540-w/2,470-hh/2,w,hh);x.restore();x.strokeStyle="#a6b6a4";x.lineWidth=5;x.beginPath();x.arc(540,470,180,0,Math.PI*2);x.stroke();}catch(e){}body();};img.onerror=function(){x.fillStyle="#335143";x.beginPath();x.arc(540,470,180,0,Math.PI*2);x.fill();x.fillStyle="#f2efeb";x.font="700 140px Georgia,serif";x.fillText((D.first||"J").charAt(0).toUpperCase(),540,520);body();};img.src=D.head;}else{x.fillStyle="#2a4435";x.beginPath();x.arc(540,470,180,0,Math.PI*2);x.fill();x.fillStyle="#f2efeb";x.font="700 140px Georgia,serif";x.fillText((D.first||"J").charAt(0).toUpperCase(),540,520);body();}}\n'
  +'var dn=document.getElementById("recDown");if(dn)dn.addEventListener("click",function(){flashR("Building your graphic\\u2026");drawStory(function(c){setTimeout(function(){try{c.toBlob(function(b){if(!b){flashR("Could not create image");return;}var u=URL.createObjectURL(b);var a=document.createElement("a");a.href=u;a.download="recommend-"+((D.first||"agent").toLowerCase())+".png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);flashR("Saved \\u2713 \\u2014 post it to your story");},"image/png");}catch(e){flashR("Could not create image");}},120);});});\n'
  +'})();<\/script>';
  return h;
}
function calcSection(calc, homes){
  var A=Object.assign({downPct:20,rate:6.5,termYears:30,taxPct:0.55,insMo:90,hoaMo:0,incomeYr:'',debtsMo:'',dti:40},(calc)||{});
  function ai(id,label,val,sfx){ return '<label class="f" style="flex:1;min-width:110px">'+label+'<div style="display:flex;align-items:center;gap:4px"><input class="cain" id="'+id+'" inputmode="decimal" value="'+esc(val==null?'':val)+'">'+(sfx?'<span class="why">'+sfx+'</span>':'')+'</div></label>'; }
  var assume='<div class="card" style="margin-top:16px"><span class="klabel">Your assumptions</span><p class="why" style="margin:4px 0 8px">Set these once — every calculator uses them, and they’re saved for next time.</p>'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap">'
    +ai('caDown','Down payment',A.downPct,'%')
    +ai('caRate','Interest rate',A.rate,'%')
    +ai('caTerm','Loan term',A.termYears,'yrs')
    +ai('caTax','Property tax',A.taxPct,'%/yr')
    +ai('caIns','Insurance',A.insMo,'$/mo')
    +ai('caHoa','HOA dues',A.hoaMo,'$/mo')
    +'</div><span class="status" id="caStatus"></span></div>';
  var tabs='<div class="ctabs" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:14px">'
    +'<button type="button" class="btn small ctb on" data-ct="compare">Compare homes</button>'
    +'<button type="button" class="btn small ghost ctb" data-ct="payment">Monthly payment</button>'
    +'<button type="button" class="btn small ghost ctb" data-ct="afford">What can I afford</button>'
    +'<button type="button" class="btn small ghost ctb" data-ct="closing">Closing costs</button></div>';
  var compare='<div class="cpanel" data-cp="compare" style="margin-top:14px"><div class="card" style="overflow-x:auto"><div id="cmpRows"></div></div><div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn small ghost" id="cmpAdd">+ Add a home</button><button type="button" class="btn small ghost" id="cmpFav">Use my saved favorites</button></div></div>';
  var payment='<div class="cpanel" data-cp="payment" hidden style="margin-top:14px"><div class="card"><label class="f">Home price<input class="cain" id="pmPrice" inputmode="decimal" placeholder="$625,000"></label><div id="pmOut" style="margin-top:12px"></div></div></div>';
  var afford='<div class="cpanel" data-cp="afford" hidden style="margin-top:14px"><div class="card"><div style="display:flex;gap:10px;flex-wrap:wrap"><label class="f" style="flex:1;min-width:120px">Annual household income<input class="cain" id="afIncome" inputmode="decimal" placeholder="$120,000"></label><label class="f" style="flex:1;min-width:120px">Monthly debts<input class="cain" id="afDebts" inputmode="decimal" placeholder="Car, loans, cards"></label><label class="f" style="flex:1;min-width:90px">Comfort level<select class="cain" id="afDti"><option value="36">Conservative</option><option value="43" selected>Comfortable</option><option value="50">Aggressive</option></select></label></div><div id="afOut" style="margin-top:12px"></div><p class="why" style="margin-top:8px">A planning estimate — your lender’s approval depends on credit, the full application, and loan program.</p></div></div>';
  var closing='<div class="cpanel" data-cp="closing" hidden style="margin-top:14px"><div class="card"><label class="f">Home price<input class="cain" id="clPrice" inputmode="decimal" placeholder="$625,000"></label><div id="clOut" style="margin-top:12px"></div><p class="why" style="margin-top:8px">A rough range for a buyer — actual costs vary by lender, title company, and loan. Your lender’s Loan Estimate is the real number.</p></div></div>';
  return '<div data-sec="calc" hidden><h1>Calculators</h1><p class="sub">Run the numbers on the homes you’re weighing — monthly payment, what you can afford, and cash to close.</p>'
    +assume+tabs+compare+payment+afford+closing
    +'<p class="why" style="margin-top:12px">Estimates only, not a loan offer or financial advice. Talk to your lender for exact figures.</p></div>';
}
function calcScript(calc, homes, cid){
  var A=Object.assign({downPct:20,rate:6.5,termYears:30,taxPct:0.55,insMo:90,hoaMo:0},(calc)||{});
  return `<script>(function(){
  var SB=${jsJson(SB)},ANON=${jsJson(ANON)},CID=${jsJson(cid)};
  var A=${jsJson(A)};
  var HOMES=${jsJson(homes)};
  function tok(){var m=(document.cookie||'').match(/(?:^|; )sb_at=([^;]*)/);return m?decodeURIComponent(m[1]):'';}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function num(x){if(x==null)return 0;var n=parseFloat(String(x).replace(/[^0-9.\-]/g,''));return isFinite(n)?n:0;}
  function fmt(n){if(!isFinite(n))return '—';return '$'+Math.round(n).toLocaleString();}
  function uid(){return Math.random().toString(36).slice(2,9);}
  var ROWS=(HOMES||[]).map(function(h){return {id:uid(),address:h.address||'',price:num(h.price),sqft:num(h.sqft),beds:h.beds||'',baths:h.baths||'',hoa:(h.hoa!=null&&h.hoa!==''?num(h.hoa):A.hoaMo)};});
  function readAssume(){A.downPct=num(gv('caDown'))||0;A.rate=num(gv('caRate'))||0;A.termYears=num(gv('caTerm'))||30;A.taxPct=num(gv('caTax'))||0;A.insMo=num(gv('caIns'))||0;A.hoaMo=num(gv('caHoa'))||0;}
  function gv(id){var e=document.getElementById(id);return e?e.value:'';}
  function monthlyPI(loan,ratePct,years){var r=ratePct/100/12,n=years*12;if(r<=0)return n?loan/n:0;return loan*r/(1-Math.pow(1+r,-n));}
  function pmiMo(loan,downPct){return downPct<20?loan*0.005/12:0;}
  function payment(price,hoaMo){var down=price*A.downPct/100,loan=price-down;var pi=monthlyPI(loan,A.rate,A.termYears);var tax=price*A.taxPct/100/12;var ins=A.insMo;var hoa=(hoaMo==null?A.hoaMo:hoaMo);var pmi=pmiMo(loan,A.downPct);return {down:down,loan:loan,pi:pi,tax:tax,ins:ins,hoa:hoa,pmi:pmi,total:pi+tax+ins+hoa+pmi};}
  var saveT=null;
  function save(){clearTimeout(saveT);saveT=setTimeout(function(){var body={client_id:CID,assumptions:{downPct:A.downPct,rate:A.rate,termYears:A.termYears,taxPct:A.taxPct,insMo:A.insMo,hoaMo:A.hoaMo},updated_at:new Date().toISOString()};fetch(SB+'/rest/v1/client_calc?on_conflict=client_id',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+(tok()||ANON),'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(body)}).then(function(){var st=document.getElementById('caStatus');if(st){st.textContent='Saved ✓';clearTimeout(st._t);st._t=setTimeout(function(){st.textContent='';},1800);}}).catch(function(){});},700);}
  function renderCompare(){var el=document.getElementById('cmpRows');if(!el)return;if(!ROWS.length){el.innerHTML='<p class="why" style="padding:4px">Add a home, or pull in your saved favorites, to compare monthly costs side by side.</p>';return;}
    var head='<tr><th style="text-align:left;padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">Home</th><th style="padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">Price</th><th style="padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">$/sqft</th><th style="padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">HOA/mo</th><th style="padding:6px 8px;font-size:11px;text-transform:uppercase;color:var(--muted)">Est. monthly</th><th></th></tr>';
    var rows=ROWS.map(function(r){var pay=payment(r.price,r.hoa);var ppsf=(r.price&&r.sqft)?('$'+Math.round(r.price/r.sqft)):'—';return '<tr style="border-top:1px solid var(--line)"><td style="padding:8px;min-width:150px"><div style="font-weight:600;font-size:13px">'+esc(r.address||'Home')+'</div>'+((r.beds||r.baths)?'<div class="why">'+esc(r.beds)+' bd · '+esc(r.baths)+' ba</div>':'')+'</td><td style="padding:8px"><input class="cain cmpP" data-id="'+esc(r.id)+'" inputmode="decimal" value="'+(r.price?Math.round(r.price):'')+'" style="width:95px"></td><td class="cmpSq" data-id="'+esc(r.id)+'" style="padding:8px;text-align:center;font-size:13px">'+ppsf+'</td><td style="padding:8px;text-align:center"><input class="cain cmpH" data-id="'+esc(r.id)+'" inputmode="decimal" value="'+(r.hoa?Math.round(r.hoa):'')+'" placeholder="0" style="width:66px"></td><td class="cmpMo" data-id="'+esc(r.id)+'" style="padding:8px;text-align:center;font-weight:700;color:var(--jade)">'+fmt(pay.total)+'/mo</td><td style="padding:8px"><button type="button" class="cmdel" data-cdel="'+esc(r.id)+'">✕</button></td></tr>';}).join('');
    el.innerHTML='<table style="width:100%;border-collapse:collapse;font-size:14px"><thead>'+head+'</thead><tbody>'+rows+'</tbody></table>';}
  function renderPayment(){var out=document.getElementById('pmOut');if(!out)return;var price=num(gv('pmPrice'));if(!price){out.innerHTML='<p class="why">Enter a price to see the full monthly breakdown.</p>';return;}var p=payment(price);function row(l,v,b){return '<div class="row" style="padding:5px 0'+(b?';border-top:1px solid var(--line);margin-top:4px;font-weight:700':'')+'"><span'+(b?'':' class="why"')+'>'+l+'</span><span'+(b?' style="font-weight:700"':'')+'>'+v+'</span></div>';}
    out.innerHTML=row('Principal & interest',fmt(p.pi))+row('Property tax',fmt(p.tax))+row('Home insurance',fmt(p.ins))+(p.hoa?row('HOA dues',fmt(p.hoa)):'')+(p.pmi?row('PMI',fmt(p.pmi)):'')+row('Total monthly',fmt(p.total)+'/mo',true)+'<p class="why" style="margin-top:8px">'+fmt(p.down)+' down ('+esc(A.downPct)+'%) · '+fmt(p.loan)+' loan at '+esc(A.rate)+'% over '+esc(A.termYears)+' yrs.</p>';}
  function renderAfford(){var out=document.getElementById('afOut');if(!out)return;var inc=num(gv('afIncome')),debts=num(gv('afDebts')),dti=num(gv('afDti'))||43;if(!inc){out.innerHTML='<p class="why">Enter your income to see an estimated price range.</p>';return;}
    var maxPITI=inc/12*dti/100-debts;if(maxPITI<=0){out.innerHTML='<p class="why">With these debts, there’s no room in the budget at this comfort level — try lowering debts or a higher level.</p>';return;}
    var lo=0,hi=5000000;for(var i=0;i<40;i++){var mid=(lo+hi)/2;if(payment(mid).total>maxPITI)hi=mid;else lo=mid;}
    var price=lo;var p=payment(price);
    out.innerHTML='<div style="text-align:center;padding:6px 0"><div class="why">Estimated comfortable price</div><div style="font-size:30px;font-weight:800;color:var(--jade)">'+fmt(price)+'</div></div><div class="row" style="padding:4px 0"><span class="why">Est. monthly payment</span><span>'+fmt(p.total)+'/mo</span></div><div class="row" style="padding:4px 0"><span class="why">Down payment ('+esc(A.downPct)+'%)</span><span>'+fmt(p.down)+'</span></div><div class="row" style="padding:4px 0"><span class="why">Loan amount</span><span>'+fmt(p.loan)+'</span></div>';}
  function renderClosing(){var out=document.getElementById('clOut');if(!out)return;var price=num(gv('clPrice'));if(!price){out.innerHTML='<p class="why">Enter a price to estimate your cash to close.</p>';return;}
    var down=price*A.downPct/100,loan=price-down;var lender=loan*0.01,title=price*0.005,govt=price*0.0015,prepaid=price*A.taxPct/100/12*3+A.insMo*12;var closeLo=lender+title+govt+prepaid*0.8,closeHi=(lender+title+govt+prepaid)*1.25;
    function row(l,v,b){return '<div class="row" style="padding:5px 0'+(b?';border-top:1px solid var(--line);margin-top:4px':'')+'"><span'+(b?' style="font-weight:700"':' class="why"')+'>'+l+'</span><span'+(b?' style="font-weight:700"':'')+'>'+v+'</span></div>';}
    out.innerHTML=row('Down payment ('+esc(A.downPct)+'%)',fmt(down))+row('Est. closing costs',fmt(closeLo)+' – '+fmt(closeHi))+row('Est. cash to close',fmt(down+closeLo)+' – '+fmt(down+closeHi),true)+'<p class="why" style="margin-top:8px">Closing costs cover lender fees, title & settlement, recording, and prepaid taxes/insurance — typically 2–3% of the price for buyers.</p>';}
  function updateCompareCells(){for(var i=0;i<ROWS.length;i++){var r=ROWS[i];var pay=payment(r.price,r.hoa);var ppsf=(r.price&&r.sqft)?('$'+Math.round(r.price/r.sqft)):'\u2014';var sq=document.querySelector('.cmpSq[data-id="'+r.id+'"]');if(sq)sq.textContent=ppsf;var mo=document.querySelector('.cmpMo[data-id="'+r.id+'"]');if(mo)mo.textContent=fmt(pay.total)+'/mo';}}
  function renderAll(){renderCompare();renderPayment();renderAfford();renderClosing();}
  document.addEventListener('input',function(e){var t=e.target;if(!t.classList)return;if(t.classList.contains('cain')){var id=t.id||'';if(id==='caDown'||id==='caRate'||id==='caTerm'||id==='caTax'||id==='caIns'||id==='caHoa'){readAssume();save();updateCompareCells();renderPayment();renderAfford();renderClosing();return;}if(t.classList.contains('cmpP')){var rid=t.getAttribute('data-id');for(var i=0;i<ROWS.length;i++)if(ROWS[i].id===rid)ROWS[i].price=num(t.value);updateCompareCells();return;}if(t.classList.contains('cmpH')){var rid2=t.getAttribute('data-id');for(var k=0;k<ROWS.length;k++)if(ROWS[k].id===rid2)ROWS[k].hoa=num(t.value);updateCompareCells();return;}if(id==='pmPrice'){renderPayment();return;}if(id==='afIncome'||id==='afDebts'){renderAfford();return;}if(id==='clPrice'){renderClosing();return;}}});
  document.addEventListener('change',function(e){var t=e.target;if(t&&t.id==='afDti')renderAfford();});
  document.addEventListener('click',function(e){var t=e.target;if(!t.getAttribute)return;
    var ct=t.getAttribute('data-ct');if(ct){var tabs=document.querySelectorAll('.ctb');for(var i=0;i<tabs.length;i++){var on=tabs[i].getAttribute('data-ct')===ct;tabs[i].classList.toggle('on',on);tabs[i].classList.toggle('ghost',!on);}var ps=document.querySelectorAll('.cpanel');for(var j=0;j<ps.length;j++)ps[j].hidden=ps[j].getAttribute('data-cp')!==ct;return;}
    if(t.id==='cmpAdd'){ROWS.push({id:uid(),address:'New home',price:0,sqft:0,beds:'',baths:'',hoa:A.hoaMo});renderCompare();return;}
    if(t.id==='cmpFav'){ (HOMES||[]).forEach(function(h){var a=(h.address||'');if(a&&!ROWS.some(function(r){return (r.address||'').toLowerCase()===a.toLowerCase();}))ROWS.push({id:uid(),address:a,price:num(h.price),sqft:num(h.sqft),beds:h.beds||'',baths:h.baths||'',hoa:(h.hoa!=null&&h.hoa!==''?num(h.hoa):A.hoaMo)});});renderCompare();return;}
    var cd=t.getAttribute('data-cdel');if(cd){ROWS=ROWS.filter(function(r){return r.id!==cd;});renderCompare();return;}});
  renderAll();
  })();<\/script>`;
}
function capexSection(capex, sc){
  var A=Object.assign({salePrice:'',payoff:'',commPct:5.5,costPct:1,purchasePrice:''},(capex&&capex.assumptions)||{});
  if((A.salePrice===''||A.salePrice==null)&&sc&&sc.listing&&sc.listing.price){A.salePrice=String(sc.listing.price).replace(/[^0-9.]/g,'');}
  function ai(id,label,val,sfx,ph){ return '<label class="f" style="flex:1;min-width:150px">'+label+'<div style="display:flex;align-items:center;gap:5px"><input class="cain" id="'+id+'" inputmode="decimal" value="'+esc(val==null?'':val)+'"'+(ph?' placeholder="'+esc(ph)+'"':'')+'>'+(sfx?'<span class="why">'+sfx+'</span>':'')+'</div></label>'; }
  var assume='<div class="card" style="margin-top:16px"><span class="klabel">The numbers</span><p class="why" style="margin:4px 0 8px">Set these once — everything below updates, and it is saved for next time.</p>'
    +'<div style="display:flex;gap:10px;flex-wrap:wrap">'
    +ai('cxSale','Estimated sale price',A.salePrice,'','$650,000')
    +ai('cxPayoff','Mortgage payoff',A.payoff,'','$0')
    +ai('cxComm','Commission',A.commPct,'%')
    +ai('cxCost','Other seller costs',A.costPct,'% of price')
    +ai('cxBuy','What you paid (optional)',A.purchasePrice,'','for cost basis')
    +'</div><span class="status" id="cxStatus"></span></div>';
  var improve='<div class="card" style="margin-top:14px"><span class="klabel">Improvements you have made</span><p class="why" style="margin:4px 0 10px">Capital improvements — a new roof, kitchen, HVAC, an addition. They help justify your price, and may raise your cost basis at tax time.</p><div id="cxItems"></div><button type="button" class="btn small ghost" id="cxAdd" style="margin-top:6px">+ Add an improvement</button></div>';
  var net='<div class="card" style="margin-top:14px"><span class="klabel">Your estimated net</span><div id="cxNet" style="margin-top:8px"></div></div>';
  return '<div data-sec="capex" hidden><h1>Net sheet</h1><p class="sub">What you have put into the home, and an estimate of what you will walk away with at closing.</p>'
    +assume+improve+net
    +'<p class="why" style="margin-top:12px">Estimates only — not tax or financial advice. Your closing statement and a tax professional are the real numbers.</p></div>';
}
function capexScript(capex, sc, cid){
  var A=Object.assign({salePrice:'',payoff:'',commPct:5.5,costPct:1,purchasePrice:''},(capex&&capex.assumptions)||{});
  if((A.salePrice===''||A.salePrice==null)&&sc&&sc.listing&&sc.listing.price){A.salePrice=String(sc.listing.price).replace(/[^0-9.]/g,'');}
  var ITEMS=(capex&&Array.isArray(capex.items)&&capex.items.length)?capex.items:[{d:'',cost:'',year:''}];
  return `<script>(function(){
  var SB=${jsJson(SB)},ANON=${jsJson(ANON)},CID=${jsJson(cid)};
  var A=${jsJson(A)};
  var ITEMS=(${jsJson(ITEMS)}).map(function(x){return {id:Math.random().toString(36).slice(2,9),d:x.d||'',cost:x.cost||'',year:x.year||''};});
  function tok(){var m=(document.cookie||'').match(/(?:^|; )sb_at=([^;]*)/);return m?decodeURIComponent(m[1]):'';}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function num(x){if(x==null)return 0;var n=parseFloat(String(x).replace(/[^0-9.]/g,''));return isFinite(n)?n:0;}
  function fmt(n){if(!isFinite(n))return '-';return (n<0?'-$':'$')+Math.abs(Math.round(n)).toLocaleString();}
  function gv(id){var e=document.getElementById(id);return e?e.value:'';}
  function readA(){A.salePrice=num(gv('cxSale'));A.payoff=num(gv('cxPayoff'));A.commPct=num(gv('cxComm'));A.costPct=num(gv('cxCost'));A.purchasePrice=num(gv('cxBuy'));}
  function improvTotal(){var t=0;for(var i=0;i<ITEMS.length;i++)t+=num(ITEMS[i].cost);return t;}
  var saveT=null;
  function save(){clearTimeout(saveT);saveT=setTimeout(function(){var body={client_id:CID,assumptions:{salePrice:num(A.salePrice),payoff:num(A.payoff),commPct:num(A.commPct),costPct:num(A.costPct),purchasePrice:num(A.purchasePrice)},items:ITEMS.map(function(x){return {d:x.d,cost:x.cost,year:x.year};}),updated_at:new Date().toISOString()};fetch(SB+'/rest/v1/client_capex?on_conflict=client_id',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+(tok()||ANON),'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(body)}).then(function(){var st=document.getElementById('cxStatus');if(st){st.textContent='Saved ✓';clearTimeout(st._t);st._t=setTimeout(function(){st.textContent='';},1600);}}).catch(function(){});},700);}
  function renderItems(){var el=document.getElementById('cxItems');if(!el)return;
    var rows=ITEMS.map(function(it){return '<div class="row" style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap">'
      +'<input class="cain cxd" data-id="'+esc(it.id)+'" placeholder="e.g. New roof" value="'+esc(it.d)+'" style="flex:2;min-width:130px">'
      +'<input class="cain cxc" data-id="'+esc(it.id)+'" inputmode="decimal" placeholder="Cost" value="'+esc(it.cost)+'" style="flex:1;min-width:85px">'
      +'<input class="cain cxy" data-id="'+esc(it.id)+'" inputmode="numeric" placeholder="Year" value="'+esc(it.year)+'" style="width:70px">'
      +'<button type="button" class="cmdel" data-cxdel="'+esc(it.id)+'">✕</button></div>';}).join('');
    el.innerHTML=rows+'<div class="row" style="border-top:1px solid var(--line);padding-top:8px;font-weight:700"><span>Total invested</span><span id="cxTot">'+fmt(improvTotal())+'</span></div>';}
  function renderNet(){var el=document.getElementById('cxNet');if(!el)return;readA();
    var sale=num(A.salePrice),payoff=num(A.payoff),comm=sale*num(A.commPct)/100,costs=sale*num(A.costPct)/100,net=sale-payoff-comm-costs;
    function row(l,v,b,neg){return '<div class="row" style="padding:5px 0'+(b?';border-top:1px solid var(--line);margin-top:4px':'')+'"><span'+(b?' style="font-weight:700"':' class="why"')+'>'+l+'</span><span'+(b?' style="font-weight:800;color:var(--jade)"':'')+'>'+(neg&&v?'− ':'')+fmt(v)+'</span></div>';}
    var html=row('Sale price',sale)+row('Mortgage payoff',payoff,false,true)+row('Commission ('+num(A.commPct)+'%)',comm,false,true)+row('Other seller costs ('+num(A.costPct)+'%)',costs,false,true)+row('Estimated net proceeds',net,true);
    var pp=num(A.purchasePrice);
    if(pp){var basis=pp+improvTotal();var gain=sale-comm-costs-basis;html+='<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:8px"><div class="row" style="padding:3px 0"><span class="why">Cost basis (paid + improvements)</span><span>'+fmt(basis)+'</span></div><div class="row" style="padding:3px 0"><span class="why">Estimated gain</span><span>'+fmt(gain)+'</span></div><p class="why" style="margin-top:6px">If this is your primary home, up to $250k of gain ($500k married filing jointly) may be excluded. Improvements raise your basis and can lower the taxable gain — keep your receipts. Not tax advice.</p></div>';}
    el.innerHTML=html;}
  document.addEventListener('input',function(e){var t=e.target;if(!t.classList)return;
    if(t.id==='cxSale'||t.id==='cxPayoff'||t.id==='cxComm'||t.id==='cxCost'||t.id==='cxBuy'){readA();save();renderNet();return;}
    if(t.classList.contains('cxd')||t.classList.contains('cxc')||t.classList.contains('cxy')){var id=t.getAttribute('data-id');for(var i=0;i<ITEMS.length;i++){if(ITEMS[i].id===id){if(t.classList.contains('cxd'))ITEMS[i].d=t.value;else if(t.classList.contains('cxc'))ITEMS[i].cost=t.value;else ITEMS[i].year=t.value;}}var tot=document.getElementById('cxTot');if(tot)tot.textContent=fmt(improvTotal());save();renderNet();return;}});
  document.addEventListener('click',function(e){var t=e.target;if(!t.getAttribute)return;
    if(t.id==='cxAdd'){ITEMS.push({id:Math.random().toString(36).slice(2,9),d:'',cost:'',year:''});renderItems();save();return;}
    var del=t.getAttribute('data-cxdel');if(del){ITEMS=ITEMS.filter(function(x){return x.id!==del;});if(!ITEMS.length)ITEMS.push({id:Math.random().toString(36).slice(2,9),d:'',cost:'',year:''});renderItems();renderNet();save();return;}});
  renderItems();renderNet();
  })();</script>`;
}
function renderApp(pages, clientSlug, openTab, fb, me, myEmail, vis, msgs, manage, brand, rawManage, asClient, myUid, commute, calc, capex, emailPrefs){
  brand = brand || {};
  const _logoUrl = (brand.logos && (brand.logos.horizontal || brand.logos.square || brand.logos.circle)) || brand.logoUrl || '';
  const _brandName = brand.business || brand.displayName || brand.fullName || '';
  const _logoOk = _logoUrl && /^(https?:|data:image\/|\/\/|\/)/i.test(_logoUrl);
  const _logoChoice = (pages.find(p=>p.content && (p.content.logoChoice==='jade'||p.content.logoChoice==='agent'))||{content:{}}).content.logoChoice || 'agent';
  const _jadeWordmark = '<span class="jwm"><span class="jwm1">Jade</span><span class="jwm2">Real Estate</span></span>';
  const brandMark = (_logoChoice==='jade') ? _jadeWordmark : (_logoOk ? ('<img class="brandlogo" src="'+esc(_logoUrl)+'" alt="'+esc(_brandName||'Agent')+'">') : ('<span class="brand">'+esc(_brandName||'Jade')+'</span>'));
  const clientName=(pages[0]&&pages[0].client_name)||'there';
  const agent=(pages.find(p=>p.content&&p.content.agent)||{content:{}}).content.agent||{};
  const showAgent=!pages.some(p=>p.content&&p.content.showAgent===false);
  const cid=(pages[0]&&pages[0].client_id)||'';
  const td=tourDaysOf(pages);
  const stage=(pages[0]&&pages[0].stage)||'active';
  const lender={name:(pages[0]&&pages[0].lender_name)||'',phone:(pages[0]&&pages[0].lender_phone)||''};
  const agentNm=agent.name||(brand&&(brand.displayName||brand.fullName||brand.business))||'';
  const agentForUi=Object.assign({},agent,{name:agentNm});
  const listings=(function(){const seen={},out=[];if(td)td.days.forEach(d=>d.stops.forEach(s=>{const id=s.id||s.address;if(!seen[id]){seen[id]=1;out.push({id,address:s.address});}}));pages.forEach(p=>((p.content&&p.content.homes)||[]).forEach(hh=>{const id=hh.id||hh.address;if(id&&!seen[id]){seen[id]=1;out.push({id,address:hh.address});}}));return out;})();
  const allHomes=(function(){const seen={},out=[];if(td)td.days.forEach(d=>d.stops.forEach(s=>{const k=(s.address||'').trim().toLowerCase();if(k&&!seen[k]){seen[k]=1;out.push(s);}}));pages.forEach(p=>((p.content&&p.content.homes)||[]).forEach(hh=>{const k=(hh.address||'').trim().toLowerCase();if(k&&!seen[k]){seen[k]=1;out.push(hh);}}));return out;})();
  const sellerPage=pages.find(p=>p.hub_type==='seller'||/seller_hub|listing_presentation|under_contract/.test(p.page_type||'')); const seller=!!sellerPage; const sc=(sellerPage&&sellerPage.content)||{};
  const _tj=(p)=>txType(p)==='seller'?'sell':'buy';
  const buyPagesN=pages.filter(p=>_tj(p)==='buy').length;
  const sellPagesN=pages.filter(p=>_tj(p)==='sell').length;
  const hasBuyJ=buyPagesN>0||!!td||allHomes.length>0;
  const hasSellJ=sellPagesN>0||seller;
  const dualJ=hasBuyJ&&hasSellJ;
  const ordered=pages.slice().sort((a,b)=>{const ca=a.page_type==='custom',cb=b.page_type==='custom';if(ca&&cb)return(((a.content&&a.content.order)||0)-((b.content&&b.content.order)||0));if(ca)return 1;if(cb)return -1;return 0;});
  const visiblePages=ordered.filter(p=>!(p.page_type==='custom'&&p.content&&p.content.hidden));
  const _afirst=esc((agentNm||'your agent').split(' ')[0]||'your agent');
  let tabs=`<button class="tab" data-tab="today" data-journey="both">Today</button>`;
  if(hasBuyJ)tabs+=`<button class="tab" data-tab="homestours" data-journey="buy">Homes &amp; Tours</button>`;
  if(hasBuyJ&&commute&&commute.published)tabs+=`<button class="tab" data-tab="commute" data-journey="buy">Commute</button>`;
  if(hasBuyJ)tabs+=`<button class="tab" data-tab="calc" data-journey="buy">Calculators</button>`;
  if(hasSellJ)tabs+=`<button class="tab" data-tab="listing" data-journey="sell">Your listing</button>`;
  if(hasSellJ)tabs+=`<button class="tab" data-tab="capex" data-journey="sell">Net sheet</button>`;
  tabs+=`<button class="tab" data-tab="roadmap" data-journey="both">Roadmap</button>`;
  tabs+=`<button class="tab" data-tab="resources" data-journey="both">Resources</button>`;
  for(const _cp of visiblePages){ if(_cp.page_type==='custom') tabs+=`<button class="tab" data-tab="p-${slugOf(_cp)}" data-journey="both">${esc(labelOf(_cp))}</button>`; }
  const navright=`<div class="navright"><button class="navlink" data-tab="messages">Contact ${_afirst}</button><button class="navicon" data-tab="settings" title="Account" aria-label="Account settings"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20.5a8 8 0 0 1 16 0"/></svg></button></div>`;
  const initJ=(/^(activity|showings|offers)$/.test(openTab||'')||(!hasBuyJ&&hasSellJ))?'sell':'buy';
  let body;
  const jsw=`<div class="jsw"><button class="jbtn buy${initJ==='buy'?' on':''}" data-jbtn="buy"><span class="ji">⌂</span> Buying a home</button><button class="jbtn sell${initJ==='sell'?' on':''}" data-jbtn="sell"><span class="ji">⇧</span> Selling my home</button></div>`;
  body=`<div class="nav"><div class="in jrow">${brandMark}<span style="flex:1"></span>${navright}</div><div class="in tabline"><div class="tabs" data-journey="${initJ}">${tabs}</div></div></div><div class="wrap">`;
  if(dualJ)body+=`<div class="jswrap">${jsw}</div>`;
  if(rawManage)body+=`<div class="agenttb"><span>${asClient?'Previewing as your client \u2014 only published content shows':'Agent view \u00b7 drafts visible'}</span>`+(asClient?`<a href="?">Back to agent view</a>`:`<a href="?asclient=1">Preview as client \u2192</a>`)+`</div>`;
  body+=todaySection(pages,clientName,stage,lender,agentForUi,brand&&brand.headshotUrl,initJ);
  if(hasBuyJ)body+=homesToursSection(pages,clientSlug,fb,allHomes);
  if(hasBuyJ&&commute&&commute.published)body+=commuteSection(commute);
  if(hasBuyJ)body+=calcSection(calc,allHomes);
  if(hasSellJ)body+=listingSection(sc,pages);
  if(hasSellJ)body+=capexSection(capex,sc);
  body+=roadmapSection(pages,stage,initJ,seller);
  const recHtml=recommendBlock(agentForUi,brand,agentNm,clientName);
  body+=resourcesSection(pages,agentNm,dualJ,recHtml);
  for(const p of visiblePages)if(p.page_type==='custom')body+=pageSection(p);
  body+=messagesSection(agent.name);
  body+=settingsSection(vis,myEmail,emailPrefs);
  if(hasBuyJ&&commute&&commute.published)body+=commuteScript(commute,(allHomes||[]).map(h=>h.address).filter(Boolean),cid);
  if(hasBuyJ)body+=calcScript(calc,(allHomes||[]).map(function(h){return {address:h.address||'',price:h.price||'',sqft:h.sqft||'',beds:h.beds||'',baths:h.baths||''};}),cid);
  if(hasSellJ)body+=capexScript(capex,sc,cid);
  const cEmail=((agent.email||'').trim())||((brand&&brand.email)||'');
  const cPhoneRaw=((agent.phone||'').trim())||((brand&&brand.phone)||'');
  const cTel=(cPhoneRaw||'').replace(/\D/g,''); const cT=cTel.length===10?'+1'+cTel:(cTel.length===11&&cTel[0]==='1'?'+'+cTel:'+'+cTel);
  const cFirst=esc((agentNm||'your agent').split(' ')[0]||'your agent');
  const cHead=(brand&&brand.headshotUrl)||'';
  if(cEmail||cTel.length>=10){ body+=`<div class="agentbar">`+(cHead?`<img class="abimg" src="${esc(cHead)}" alt="">`:'')+`<div><div class="abname">${esc(agentNm||'Your agent')}</div><div class="absub">Here to help — reach out anytime.</div></div><div class="abbtns">`+(cTel.length>=10?`<a class="abbtn" href="sms:${cT}">Text ${cFirst}</a><a class="abbtn ghost" href="tel:${cT}">Call</a>`:'')+(cEmail?`<a class="abbtn ghost" href="mailto:${esc(cEmail)}">Email ${cFirst}</a>`:'')+`</div></div>`; }
  body+=`<div class="foot"><span style="font-family:'DM Serif Display',serif;font-style:italic;color:var(--jade)">Jade Real Estate</span> · Equal Housing Opportunity<br><a href="#" onclick="document.cookie='sb_at=; path=/; Max-Age=0';document.cookie='sb_rt=; path=/; Max-Age=0';location.reload();return false;" style="color:var(--muted);font-size:12px;display:inline-block;margin-top:6px">Sign out</a></div></div>`;
  body+=`<script>
var SB=${jsJson(SB)},ANON=${jsJson(ANON)},CID=${jsJson(cid)},CSLUG=${jsJson(clientSlug)},OPEN=${jsJson(openTab||'today')},NAME=${jsJson(clientName)},ME=${jsJson(me||'You')},MYEMAIL=${jsJson(myEmail||'')},MYUID=${jsJson(myUid||'')},VIS=${jsJson(vis||'shared')},EP=${jsJson(emailPrefs||{})},LISTINGS=${jsJson(listings)},FB=${jsJson(fb||{})},MSGS=${jsJson(msgs||[])},AGENT1=${jsJson((agentNm||'your agent').split(' ')[0]||'your agent')},ISAGENT=${jsJson(!!rawManage)},CLIENTVIEW=${jsJson(!!asClient || !rawManage)};
(function(){
function H(){var m=(document.cookie||"").match(/(?:^|; )sb_at=([^;]*)/);var t=m?decodeURIComponent(m[1]):ANON;return {apikey:ANON,Authorization:"Bearer "+t,"Content-Type":"application/json"};}
function AT(){var m=(document.cookie||"").match(/(?:^|; )sb_at=([^;]*)/);return m?decodeURIComponent(m[1]):'';}
function notifyTourReq(addr){try{var t=AT();if(!t||!CID)return;fetch('https://agentapp.jaderealestate.com/api/tour-notify',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({clientId:CID,homes:[{address:addr}],raterName:ME})}).catch(function(){});}catch(e){}}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.tourreq'):null;if(!b)return;var l=b.getAttribute('data-tourreq');var a=b.getAttribute('data-address');var m=mineOf(l);var cur=!!(m&&m.want_tour);var nv=!cur;setLocal(l,a,{want_tour:nv});b.classList.toggle('on',nv);b.textContent=nv?'\u2713 Tour requested':'Request a tour';UF(l,a,{want_tour:nv,want_tour_at:nv?new Date().toISOString():null}).then(function(res){if(res&&res.ok){flash(nv?'Sent to your agent \u2713':'Request removed',true);if(nv)notifyTourReq(a);}else{flash('Could not send \u2014 try again.',false);}}).catch(function(){flash('Could not send \u2014 try again.',false);});});
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function val(r){return r==="love"?2:r==="maybe"?1:r==="pass"?0:null;}
function nice(r){return r==="love"?"Loved":r==="maybe"?"Maybe":r==="pass"?"Passed":"";}
function ic(r){return r==="love"?"♥":r==="maybe"?"◐":r==="pass"?"✕":"";}
function ratingsOf(l){return (FB[l]&&FB[l].ratings)||[];}
function mineOf(l){var rs=ratingsOf(l);for(var i=0;i<rs.length;i++)if(rs[i].mine)return rs[i];return null;}
function avgOf(l){var rs=ratingsOf(l),s=0,n=0;for(var i=0;i<rs.length;i++){var v=val(rs[i].reaction);if(v!==null){s+=v;n++;}}return n?{a:s/n,n:n}:null;}
function addrOf(l){for(var i=0;i<LISTINGS.length;i++){if(LISTINGS[i].id===l)return LISTINGS[i].address;}return (FB[l]&&FB[l].address)||l;}
function show(id){var s=document.querySelectorAll('[data-sec]');for(var i=0;i<s.length;i++){s[i].hidden=s[i].getAttribute('data-sec')!==id;}var t=document.querySelectorAll('[data-tab]');for(var j=0;j<t.length;j++){t[j].classList.toggle('active',t[j].getAttribute('data-tab')===id);}try{history.replaceState(null,'','#'+id);}catch(e){}window.scrollTo(0,0);}
function setJourney(j){var tb=document.querySelector('.tabs[data-journey]');if(!tb)return;tb.setAttribute('data-journey',j);var bs=document.querySelectorAll('[data-jbtn]');for(var i=0;i<bs.length;i++)bs[i].classList.toggle('on',bs[i].getAttribute('data-jbtn')===j);}
function syncJourney(id){var el2=document.querySelector('.tab[data-tab="'+id+'"]');if(!el2)return;var j=el2.getAttribute('data-journey');if(j==='buy'||j==='sell')setJourney(j);}
function hsyncCards(){var wraps=document.querySelectorAll('.homesort-wrap');if(!wraps.length)return;var cards=document.querySelectorAll('.hsort-list > .prop');for(var i=0;i<cards.length;i++){var c=cards[i];var rb=c.querySelector('.react');if(!rb)continue;var l=rb.getAttribute('data-listing');var a=avgOf(l);c.setAttribute('data-score',a&&a.n?a.a:-1);var rs=ratingsOf(l);var loved=0;for(var j=0;j<rs.length;j++){if(rs[j].reaction==='love'){loved=1;break;}}c.setAttribute('data-loved',loved);}if(window.__hsortApply)for(var k=0;k<wraps.length;k++)window.__hsortApply(wraps[k]);}
function renderReactions(){var boxes=document.querySelectorAll('.react');for(var i=0;i<boxes.length;i++){var box=boxes[i];var l=box.getAttribute('data-listing');var m=mineOf(l);var cur=m?m.reaction:null;var bs=box.querySelectorAll('button');for(var k=0;k<bs.length;k++)bs[k].classList.toggle('on',bs[k].getAttribute('data-r')===cur);}var notes=document.querySelectorAll('.lnote');for(var q=0;q<notes.length;q++){var m2=mineOf(notes[q].getAttribute('data-listing'));notes[q].value=(m2&&m2.note)||'';}var trs=document.querySelectorAll('.tourreq');for(var tr=0;tr<trs.length;tr++){var tl=trs[tr].getAttribute('data-tourreq');var tm=mineOf(tl);var ton=!!(tm&&tm.want_tour);trs[tr].classList.toggle('on',ton);trs[tr].textContent=ton?'\u2713 Tour requested':'Request a tour';}renderGroups();hsyncCards();}
function renderGroups(){var gs=document.querySelectorAll('.groupfb');for(var i=0;i<gs.length;i++){var el=gs[i];var l=el.getAttribute('data-listing');var rs=ratingsOf(l);var a=avgOf(l);var others=[];for(var j=0;j<rs.length;j++)if(!rs[j].mine)others.push(rs[j]);var html='';if(a&&a.n){html+='<div class="avgrow"><span class="avgbadge">'+a.a.toFixed(1)+'</span><span class="why">group average · '+a.n+' rating'+(a.n===1?'':'s')+'</span></div>';}var chips='';for(var k=0;k<others.length;k++){var r=others[k];if(!r.reaction)continue;chips+='<span class="chip r-'+esc(r.reaction)+'">'+ic(r.reaction)+' '+esc(r.name||'Someone')+'</span>';}if(chips)html+='<div class="chips">'+chips+'</div>';for(var m=0;m<others.length;m++){if(others[m].note)html+='<div class="gnote"><b>'+esc(others[m].name||'Someone')+':</b> '+esc(others[m].note)+'</div>';}el.innerHTML=html;}}
function renderRank(){var el=document.getElementById('rankList');if(!el)return;var arr=[];for(var k in FB){var a=avgOf(k);if(a&&a.n)arr.push({l:k,a:a.a,n:a.n});}arr.sort(function(x,y){return y.a-x.a;});if(!arr.length){el.innerHTML='<div class="why">No ratings yet — rate homes on the Tour tab and the group’s favorites rise to the top.</div>';return;}el.innerHTML=arr.map(function(x,i){var m=mineOf(x.l);var yr=m&&m.reaction?(' · You: '+nice(m.reaction)):'';return '<div class="rank"><div class="n">'+(i+1)+'</div><div style="flex:1"><div style="font-weight:600">'+esc(addrOf(x.l))+'</div><div class="why"><span class="avgbadge sm">'+x.a.toFixed(1)+'</span> '+x.n+' rating'+(x.n===1?'':'s')+yr+'</div></div></div>';}).join('');}
function setLocal(l,a,patch){FB[l]=FB[l]||{address:a,ratings:[]};var m=null;var rs=FB[l].ratings;for(var i=0;i<rs.length;i++)if(rs[i].mine)m=rs[i];if(!m){m={mine:true,name:'You',reaction:null,note:''};rs.push(m);}if('reaction' in patch)m.reaction=patch.reaction;if('note' in patch)m.note=patch.note;if('want_tour' in patch)m.want_tour=patch.want_tour;}
function UF(l,a,patch){var b=Object.assign({client_id:CID||null,client_slug:CSLUG,listing_id:l,address:a,rater:MYEMAIL,rater_name:ME,visibility:VIS,updated_at:new Date().toISOString()},patch);return fetch(SB+"/rest/v1/client_listing_feedback?on_conflict=client_id,listing_id,rater",{method:"POST",headers:Object.assign({Prefer:"resolution=merge-duplicates"},H()),body:JSON.stringify(b)});}
document.addEventListener('click',function(e){var el=e.target.closest?e.target.closest('[data-jbtn],[data-tab],[data-go],[data-acc],.react button'):null;if(!el)return;if(el.hasAttribute('data-jbtn')){e.preventDefault();var jb=el.getAttribute('data-jbtn');setJourney(jb);var f=document.querySelector('.tabs .tab[data-journey="'+jb+'"]');if(f)show(f.getAttribute('data-tab'));return;}if(el.hasAttribute('data-tab')){e.preventDefault();var tid=el.getAttribute('data-tab');syncJourney(tid);show(tid);return;}if(el.hasAttribute('data-go')){e.preventDefault();var gid=el.getAttribute('data-go');syncJourney(gid);show(gid);return;}if(el.hasAttribute('data-acc')){var b=el.nextElementSibling;if(b)b.hidden=!b.hidden;el.classList.toggle('open');return;}var box=el.parentNode;if(box&&box.classList&&box.classList.contains('react')){var l=box.getAttribute('data-listing');var a=box.getAttribute('data-address');var r=el.getAttribute('data-r');setLocal(l,a,{reaction:r});var bs=box.querySelectorAll('button');for(var m=0;m<bs.length;m++)bs[m].classList.remove('on');el.classList.add('on');renderGroups();renderRank();hsyncCards();UF(l,a,{reaction:r}).then(function(res){if(res&&res.ok){flash('Saved \u2713',true);loadHub();}else{flash('Could not save your rating \u2014 try again.',false);}}).catch(function(){flash('Could not save your rating \u2014 try again.',false);});}});
document.addEventListener('blur',function(e){var ta=e.target;if(ta&&ta.classList&&ta.classList.contains('lnote')){var l=ta.getAttribute('data-listing');var a=ta.getAttribute('data-address');setLocal(l,a,{note:ta.value});UF(l,a,{note:(ta.value||'').slice(0,1000)}).then(function(res){if(res&&res.ok){flash('Saved \u2713',true);loadHub();}else{flash('Could not save your note \u2014 try again.',false);}}).catch(function(){flash('Could not save your note \u2014 try again.',false);});renderGroups();}},true);
function fmtWhen(t){try{var d=new Date(t);return d.toLocaleDateString(undefined,{month:'short',day:'numeric'})+' · '+d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});}catch(e){return '';}}
function renderChat(){var el=document.getElementById('chatThread');if(!el)return;if(!MSGS.length){el.innerHTML='<p class="why" style="padding:4px">No messages yet. Post the first update — your whole group and your agent will see it here.</p>';return;}var arr=MSGS.slice().sort(function(x,y){return new Date(y.created_at||0)-new Date(x.created_at||0);});el.innerHTML=arr.map(function(m){var isAgent=m.from_role==='agent';var who=esc(m.from_name||(isAgent?'Your agent':'Guest'));var when=m.created_at?'<span class="postwhen">'+fmtWhen(m.created_at)+'</span>':'';return '<div class="post'+(isAgent?' agent':'')+'"><div class="posthead"><span class="postwho">'+who+'</span>'+(isAgent?'<span class="postbadge">Agent</span>':'')+when+'</div><div class="postbody">'+esc(m.body)+'</div></div>';}).join('');}
function loadChat(){fetch(SB+'/rest/v1/client_messages?select=from_name,from_role,body,created_at&client_id=eq.'+CID+'&order=created_at.asc',{headers:H()}).then(function(r){return r.json();}).then(function(j){if(Array.isArray(j)){MSGS=j;renderChat();}}).catch(function(){});}
function flash(msg,ok){var id='jflash';var el=document.getElementById(id);if(!el){el=document.createElement('div');el.id=id;el.style.cssText='position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;padding:10px 16px;border-radius:10px;font:600 14px/1.2 system-ui;box-shadow:0 6px 24px rgba(0,0,0,.18)';document.body.appendChild(el);}el.style.background=ok?'#335143':'#8a2b2b';el.style.color='#fff';el.textContent=msg;el.style.transition='';el.style.opacity='1';clearTimeout(el._t);el._t=setTimeout(function(){el.style.transition='opacity .4s';el.style.opacity='0';},1800);}
function loadHub(){return fetch(SB+"/rest/v1/rpc/hub_feedback",{method:"POST",headers:H(),body:JSON.stringify({p_client_id:CID})}).then(function(r){return r.ok?r.json():null;}).then(function(rows){if(Array.isArray(rows)){var m={};rows.forEach(function(x){m[x.listing_id]={address:x.address,ratings:x.ratings||[]};});FB=m;renderReactions();renderRank();}}).catch(function(){});}
var TODOS=[],NOTES=[],TDALL=false,TDEDIT=null,NTEDIT=null;
function tdWhoLabel(a){return a==='client'?'You':a==='agent'?AGENT1:(a||'');}
function tdFmtDue(d){if(!d)return '';try{var dd=new Date(d+'T00:00:00');var t=new Date();t.setHours(0,0,0,0);var diff=Math.round((dd-t)/86400000);var sfx=dd.toLocaleDateString(undefined,{month:'short',day:'numeric'});if(diff===0)return 'Due today';if(diff===1)return 'Due tomorrow';if(diff<0)return sfx+' · overdue';return 'Due '+sfx;}catch(e){return d;}}
function tdOverdue(t){if(!t.due_date||t.status==='done')return false;try{return new Date(t.due_date+'T23:59:59')<new Date();}catch(e){return false;}}
function todoCanManage(t){return ISAGENT||(!!t.created_by&&t.created_by===MYUID);}
function todoEditRow(t){return '<div class="td editing"><input class="tdin" data-tedtitle="'+esc(t.id)+'" value="'+esc(t.title)+'" maxlength="200"><div class="tdrow" style="margin-top:8px"><input type="date" class="tdin tddate" data-teddue="'+esc(t.id)+'" value="'+esc(t.due_date||'')+'"><button class="btn small" data-tedsave="'+esc(t.id)+'">Save</button><button class="btn small ghost" data-tedcancel="'+esc(t.id)+'">Cancel</button></div></div>';}
function todoRow(t){if(TDEDIT===t.id&&todoCanManage(t))return todoEditRow(t);var done=t.status==='done';var meta=[];var wl=tdWhoLabel(t.assignee);if(wl)meta.push(wl);if(t.due_date)meta.push(tdFmtDue(t.due_date));var acts=todoCanManage(t)?('<span class="tdacts"><button class="tdedit" data-tded="'+esc(t.id)+'">Edit</button><button class="tddel" data-tddel="'+esc(t.id)+'">Delete</button></span>'):'';return '<div class="td'+(done?' done':'')+'"><button class="tdck" data-tdck="'+esc(t.id)+'" aria-label="Toggle done">'+(done?'✓':'')+'</button><div class="tdmain"><div class="tdtitle">'+esc(t.title)+'</div>'+(meta.length?'<div class="tdmeta'+(tdOverdue(t)?' overdue':'')+'">'+esc(meta.join(' · '))+'</div>':'')+'</div>'+acts+'</div>';}
function renderTodos(){var el=document.getElementById('tdList');if(!el)return;var open=TODOS.filter(function(t){return t.status!=='done';});var done=TODOS.filter(function(t){return t.status==='done';});if(!TODOS.length){el.innerHTML='<div class="why">'+(ISAGENT?'No to-dos yet — add one for your client above.':'No to-dos yet — add one above, or turn a note into a to-do.')+'</div>';}else{var list=TDALL?open.concat(done):open.slice(0,5);if(!list.length)list=done.slice(0,5);el.innerHTML=list.map(todoRow).join('')||'<div class="why">All caught up.</div>';}var va=document.getElementById('tdViewAll');if(va){var more=open.length>5||done.length>0;va.hidden=!more;va.textContent=TDALL?'Show less':('View all ('+TODOS.length+')');}}
function loadTodos(){if(!CID)return;fetch(SB+'/rest/v1/client_todos?select=id,title,assignee,due_date,status,created_by_role,created_by_name,created_by,created_at&client_id=eq.'+CID+'&order=status.asc,due_date.asc.nullslast,created_at.desc',{headers:H()}).then(function(r){return r.ok?r.json():[];}).then(function(j){TODOS=Array.isArray(j)?j:[];renderTodos();}).catch(function(){});}
function ntVisBadge(v){return v==='household'?'Shared · group':v==='agent'?('Shared · '+AGENT1):'Only me';}
function noteEditRow(n){return '<div class="nt editing"><textarea class="tdin" data-nedbody="'+esc(n.id)+'" rows="2" maxlength="1000">'+esc(n.body)+'</textarea><div class="tdrow" style="margin-top:8px"><button class="btn small" data-nedsave="'+esc(n.id)+'">Save</button><button class="btn small ghost" data-nedcancel="'+esc(n.id)+'">Cancel</button></div></div>';}
function noteRow(n){var mine=(n.author_email||'').toLowerCase()===(MYEMAIL||'').toLowerCase();if(NTEDIT===n.id&&mine)return noteEditRow(n);var who=mine?'You':esc(n.author_name||'Someone');var acts='';if(mine){acts='<span class="ntacts">'+((!n.made_todo)?'<button class="ntmk" data-ntmk="'+esc(n.id)+'">Make a to-do</button>':'')+'<button class="ntedit" data-nted="'+esc(n.id)+'">Edit</button><button class="ntdel" data-ntdel="'+esc(n.id)+'">Delete</button></span>';}return '<div class="nt"><div class="ntbody">'+esc(n.body)+'</div><div class="ntfoot"><span class="ntbadge v-'+esc(n.visibility)+'">'+esc(ntVisBadge(n.visibility))+'</span><span class="ntwho">'+who+'</span>'+acts+'</div></div>';}
function renderNotes(){var el=document.getElementById('ntList');if(!el)return;if(!NOTES.length){el.innerHTML='<div class="why">'+(ISAGENT?'Notes your client shares with you will show here.':'Nothing yet — your notes stay here for you.')+'</div>';return;}el.innerHTML=NOTES.map(noteRow).join('');}
function loadNotes(){if(!CID)return;fetch(SB+'/rest/v1/client_notes?select=id,body,visibility,author_name,author_email,made_todo,created_at&client_id=eq.'+CID+'&order=created_at.desc',{headers:H()}).then(function(r){return r.ok?r.json():[];}).then(function(j){NOTES=Array.isArray(j)?j:[];renderNotes();}).catch(function(){});}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-tdck]'):null;if(!b)return;var id=b.getAttribute('data-tdck');var t=null;for(var i=0;i<TODOS.length;i++)if(TODOS[i].id===id)t=TODOS[i];if(!t)return;var nd=t.status==='done'?'open':'done';t.status=nd;renderTodos();fetch(SB+'/rest/v1/client_todos?id=eq.'+id,{method:'PATCH',headers:Object.assign({Prefer:'return=minimal'},H()),body:JSON.stringify({status:nd,done_at:nd==='done'?new Date().toISOString():null,updated_at:new Date().toISOString()})}).then(function(r){if(!r.ok){flash('Could not update — try again.',false);loadTodos();}}).catch(function(){loadTodos();});});
document.addEventListener('click',function(e){var mk=e.target.closest?e.target.closest('[data-ntmk]'):null;if(mk){var id=mk.getAttribute('data-ntmk');var n=null;for(var i=0;i<NOTES.length;i++)if(NOTES[i].id===id)n=NOTES[i];if(!n)return;mk.disabled=true;mk.textContent='Adding…';var row={client_id:CID||null,client_slug:CSLUG,title:(n.body||'').slice(0,200),assignee:'client',status:'open',created_by_role:ISAGENT?'agent':'client',created_by_name:ME,source_note_id:id,updated_at:new Date().toISOString()};fetch(SB+'/rest/v1/client_todos',{method:'POST',headers:Object.assign({Prefer:'return=representation'},H()),body:JSON.stringify(row)}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(!j){mk.disabled=false;mk.textContent='Make a to-do';flash('Could not create — try again.',false);return;}fetch(SB+'/rest/v1/client_notes?id=eq.'+id,{method:'PATCH',headers:Object.assign({Prefer:'return=minimal'},H()),body:JSON.stringify({made_todo:true,updated_at:new Date().toISOString()})}).catch(function(){});n.made_todo=true;var rr=Array.isArray(j)?j[0]:j;if(rr)TODOS.unshift(rr);renderTodos();renderNotes();flash('Added to your to-dos ✓',true);}).catch(function(){mk.disabled=false;mk.textContent='Make a to-do';flash('Could not create — try again.',false);});return;}var dl=e.target.closest?e.target.closest('[data-ntdel]'):null;if(dl){var did=dl.getAttribute('data-ntdel');fetch(SB+'/rest/v1/client_notes?id=eq.'+did,{method:'DELETE',headers:Object.assign({Prefer:'return=minimal'},H())}).then(function(r){if(r.ok){NOTES=NOTES.filter(function(x){return x.id!==did;});renderNotes();}else flash('Could not delete — try again.',false);}).catch(function(){flash('Could not delete — try again.',false);});return;}});
document.addEventListener('click',function(e){var v=e.target.closest?e.target.closest('#tdViewAll'):null;if(!v)return;e.preventDefault();TDALL=!TDALL;renderTodos();});
document.addEventListener('click',function(e){var t=e.target;
var ed=t.closest&&t.closest('[data-tded]');if(ed){TDEDIT=ed.getAttribute('data-tded');renderTodos();var fi=document.querySelector('[data-tedtitle="'+TDEDIT+'"]');if(fi){fi.focus();}return;}
var ec=t.closest&&t.closest('[data-tedcancel]');if(ec){TDEDIT=null;renderTodos();return;}
var es=t.closest&&t.closest('[data-tedsave]');if(es){var id=es.getAttribute('data-tedsave');var ti=document.querySelector('[data-tedtitle="'+id+'"]');var du=document.querySelector('[data-teddue="'+id+'"]');var title=((ti&&ti.value)||'').trim().slice(0,200);if(!title){if(ti)ti.focus();return;}var due=(du&&du.value)||null;es.disabled=true;fetch(SB+'/rest/v1/client_todos?id=eq.'+id,{method:'PATCH',headers:Object.assign({Prefer:'return=minimal'},H()),body:JSON.stringify({title:title,due_date:due,updated_at:new Date().toISOString()})}).then(function(r){if(r.ok){for(var i=0;i<TODOS.length;i++)if(TODOS[i].id===id){TODOS[i].title=title;TODOS[i].due_date=due;}TDEDIT=null;renderTodos();flash('Saved ✓',true);}else{es.disabled=false;flash('Could not save — try again.',false);}}).catch(function(){es.disabled=false;flash('Could not save — try again.',false);});return;}
var dl=t.closest&&t.closest('[data-tddel]');if(dl){var did=dl.getAttribute('data-tddel');if(!confirm('Delete this to-do?'))return;fetch(SB+'/rest/v1/client_todos?id=eq.'+did,{method:'DELETE',headers:Object.assign({Prefer:'return=minimal'},H())}).then(function(r){if(r.ok){TODOS=TODOS.filter(function(x){return x.id!==did;});renderTodos();flash('Deleted',true);}else flash('Could not delete — try again.',false);}).catch(function(){flash('Could not delete — try again.',false);});return;}});
document.addEventListener('click',function(e){var t=e.target;
var ned=t.closest&&t.closest('[data-nted]');if(ned){NTEDIT=ned.getAttribute('data-nted');renderNotes();var nb=document.querySelector('[data-nedbody="'+NTEDIT+'"]');if(nb){nb.focus();}return;}
var nec=t.closest&&t.closest('[data-nedcancel]');if(nec){NTEDIT=null;renderNotes();return;}
var nes=t.closest&&t.closest('[data-nedsave]');if(nes){var id=nes.getAttribute('data-nedsave');var bo=document.querySelector('[data-nedbody="'+id+'"]');var body=((bo&&bo.value)||'').trim().slice(0,1000);if(!body){if(bo)bo.focus();return;}nes.disabled=true;fetch(SB+'/rest/v1/client_notes?id=eq.'+id,{method:'PATCH',headers:Object.assign({Prefer:'return=minimal'},H()),body:JSON.stringify({body:body,updated_at:new Date().toISOString()})}).then(function(r){if(r.ok){for(var i=0;i<NOTES.length;i++)if(NOTES[i].id===id)NOTES[i].body=body;NTEDIT=null;renderNotes();flash('Saved ✓',true);}else{nes.disabled=false;flash('Could not save — try again.',false);}}).catch(function(){nes.disabled=false;flash('Could not save — try again.',false);});return;}});
(function(){var tdAdd=document.getElementById('tdAdd');if(tdAdd)tdAdd.addEventListener('click',function(){var f=document.getElementById('tdForm');if(f){f.hidden=!f.hidden;if(!f.hidden){var ti=document.getElementById('tdTitle');if(ti)ti.focus();}}});var tdCancel=document.getElementById('tdCancel');if(tdCancel)tdCancel.addEventListener('click',function(){var f=document.getElementById('tdForm');if(f)f.hidden=true;});var tdSave=document.getElementById('tdSave');if(tdSave)tdSave.addEventListener('click',function(){var ti=document.getElementById('tdTitle');var title=(ti.value||'').trim().slice(0,200);if(!title){ti.focus();return;}var who=document.getElementById('tdWho').value;var due=document.getElementById('tdDue').value||null;var st=document.getElementById('tdStatus');st.textContent='Adding…';var row={client_id:CID||null,client_slug:CSLUG,title:title,assignee:who,due_date:due,status:'open',created_by_role:ISAGENT?'agent':'client',created_by_name:ME,updated_at:new Date().toISOString()};fetch(SB+'/rest/v1/client_todos',{method:'POST',headers:Object.assign({Prefer:'return=representation'},H()),body:JSON.stringify(row)}).then(function(r){return r.ok?r.json():null;}).then(function(j){st.textContent='';if(!j){flash('Could not add — try again.',false);return;}ti.value='';document.getElementById('tdDue').value='';document.getElementById('tdForm').hidden=true;var rr=Array.isArray(j)?j[0]:j;if(rr){TODOS.unshift(rr);renderTodos();}else loadTodos();}).catch(function(){st.textContent='';flash('Could not add — try again.',false);});});var ntSave=document.getElementById('ntSave');if(ntSave)ntSave.addEventListener('click',function(){var ta=document.getElementById('ntBody');var body=(ta.value||'').trim().slice(0,1000);if(!body){ta.focus();return;}var vis=document.getElementById('ntVis').value;var st=document.getElementById('ntStatus');st.textContent='Saving…';var row={client_id:CID||null,client_slug:CSLUG,body:body,visibility:vis,author_name:ME,author_email:MYEMAIL,updated_at:new Date().toISOString()};fetch(SB+'/rest/v1/client_notes',{method:'POST',headers:Object.assign({Prefer:'return=representation'},H()),body:JSON.stringify(row)}).then(function(r){return r.ok?r.json():null;}).then(function(j){st.textContent='';if(!j){flash('Could not save — try again.',false);return;}ta.value='';var rr=Array.isArray(j)?j[0]:j;if(rr){NOTES.unshift(rr);renderNotes();}else loadNotes();}).catch(function(){st.textContent='';flash('Could not save — try again.',false);});});if(!CLIENTVIEW){var nc=document.getElementById('ntCompose');if(nc)nc.innerHTML='<p class="why">This is your client’s space to jot notes and questions. Anything they share with you appears below.</p>';}})();
var init=(location.hash||'').replace('#','')||OPEN;if(!document.querySelector('[data-sec="'+init+'"]'))init='today';function recomputeStep(card){var items=card.querySelectorAll('.stepitem');var n=items.length,d=0;for(var i=0;i<items.length;i++){if(items[i].classList.contains('done'))d++;}var t=card.querySelector('.steptally');if(t)t.textContent=d+'/'+n+' done';var f=card.querySelector('.stepfill');if(f)f.style.width=(n?Math.round(d/n*100):0)+'%';}
var STEPDONE={};function syncTodayNext(){var card=document.getElementById('todayNext');if(!card)return;var nls=card.querySelectorAll('.nl[data-stepid]');var vis=0;for(var i=0;i<nls.length;i++){var id=nls[i].getAttribute('data-stepid');var hide=STEPDONE[id]===true;nls[i].style.display=hide?'none':'';if(!hide)vis++;}card.style.display=vis?'':'none';}
function loadSteps(){if(!CID)return;fetch(SB+'/rest/v1/client_step_status?select=step_id,done&client_id=eq.'+CID,{headers:H()}).then(function(r){return r.ok?r.json():null;}).then(function(rows){if(!Array.isArray(rows))return;var m={};for(var i=0;i<rows.length;i++)m[rows[i].step_id]=rows[i].done;STEPDONE=m;var items=document.querySelectorAll('.stepitem');for(var j=0;j<items.length;j++){var b=items[j];var id=b.getAttribute('data-stepid');if(Object.prototype.hasOwnProperty.call(m,id)){var dn=!!m[id];b.classList.toggle('done',dn);var mk=b.querySelector('.m');if(mk)mk.textContent=dn?'✓':'○';}}var cards=document.querySelectorAll('.stepcard');for(var k=0;k<cards.length;k++)recomputeStep(cards[k]);try{syncTodayNext();}catch(e){}}).catch(function(){});}
document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('.stepitem'):null;if(!b)return;var id=b.getAttribute('data-stepid');if(!id||!CID)return;var dn=!b.classList.contains('done');b.classList.toggle('done',dn);var mk=b.querySelector('.m');if(mk)mk.textContent=dn?'✓':'○';var card=b.closest('.stepcard');if(card)recomputeStep(card);STEPDONE[id]=dn;try{syncTodayNext();}catch(e){}fetch(SB+'/rest/v1/client_step_status?on_conflict=client_id,step_id',{method:'POST',headers:Object.assign({Prefer:'resolution=merge-duplicates'},H()),body:JSON.stringify({client_id:CID,step_id:id,done:dn,updated_at:new Date().toISOString()})}).catch(function(){});});
syncJourney(init);show(init);renderReactions();renderRank();renderChat();loadHub();loadChat();loadSteps();loadTodos();loadNotes();
var g=document.getElementById('greet');if(g){var hh=new Date().getHours();g.textContent=(hh<12?'Good morning':hh<18?'Good afternoon':'Good evening')+', '+NAME+'.';}
var vsel=document.getElementById('visSel');if(vsel)vsel.addEventListener('change',function(){VIS=vsel.value;var st=document.getElementById('visStatus');if(st)st.textContent='Saving...';fetch(SB+'/rest/v1/client_prefs?on_conflict=client_id,email',{method:'POST',headers:Object.assign({Prefer:'resolution=merge-duplicates'},H()),body:JSON.stringify({client_id:CID||null,email:MYEMAIL,prefs:Object.assign({},EP,{visibility:VIS}),updated_at:new Date().toISOString()})}).catch(function(){});fetch(SB+'/rest/v1/client_listing_feedback?client_id=eq.'+CID+'&rater=eq.'+encodeURIComponent(MYEMAIL),{method:'PATCH',headers:H(),body:JSON.stringify({visibility:VIS})}).then(function(){if(st){st.textContent='Saved ✓';setTimeout(function(){st.textContent='';},1500);}}).catch(function(){if(st)st.textContent='Try again.';});});
var cf=document.getElementById('chatForm');if(cf)cf.addEventListener('submit',function(e){e.preventDefault();var inp=document.getElementById('cBody');var b=(inp.value||'').slice(0,2000);if(!b.trim())return;var st=document.getElementById('cStatus');st.textContent='Posting…';fetch(SB+'/rest/v1/client_messages',{method:'POST',headers:Object.assign({Prefer:'return=representation'},H()),body:JSON.stringify({client_id:CID||null,client_slug:CSLUG,from_name:ME,from_role:'client',body:b})}).then(function(r){return r.json();}).then(function(j){st.textContent='';inp.value='';var row=Array.isArray(j)?j[0]:j;MSGS.push(row||{from_name:ME,from_role:'client',body:b});renderChat();}).catch(function(){st.textContent='Try again.';});});
var pf=document.getElementById('prefForm');if(pf)pf.addEventListener('submit',function(e){e.preventDefault();var st=document.getElementById('pStatus');st.textContent='Saving...';var prefs={visibility:VIS,notes:document.getElementById('pNotes').checked,updates:document.getElementById('pUpdates').checked,homes:document.getElementById('pHomes').checked,docs:document.getElementById('pDocs').checked};EP={notes:prefs.notes,updates:prefs.updates,homes:prefs.homes,docs:prefs.docs};fetch(SB+'/rest/v1/client_prefs?on_conflict=client_id,email',{method:'POST',headers:Object.assign({Prefer:'resolution=merge-duplicates'},H()),body:JSON.stringify({client_id:CID||null,email:(MYEMAIL||'').slice(0,120),prefs:prefs,updated_at:new Date().toISOString()})}).then(function(r){st.textContent=r.ok?'Saved ✓':'Try again.';}).catch(function(){st.textContent='Try again.';});});
var spw=document.getElementById('setpwBtn');if(spw)spw.addEventListener('click',function(){var fld=document.getElementById('setpwField');var st=document.getElementById('setpwStatus');var pw=fld.value;if(!pw||pw.length<6){if(st)st.textContent='At least 6 characters.';return;}spw.disabled=true;if(st)st.textContent='Saving…';fetch(SB+'/auth/v1/user',{method:'PUT',headers:H(),body:JSON.stringify({password:pw})}).then(function(r){spw.disabled=false;if(r.ok){fld.value='';if(st)st.textContent='Saved ✓';setTimeout(function(){if(st)st.textContent='';},2500);}else{if(st)st.textContent='Could not save — try again.';}}).catch(function(){spw.disabled=false;if(st)st.textContent='Try again.';});});
setInterval(loadChat,20000);
})();
</script>`;
  const _style=(pages.find(p=>p.content&&p.content.style)||{content:{}}).content.style||brand.style||'jade_standard';
  // Agent-chosen colorway brands the whole hub (primary + accent). Falls back to Jade green.
  let _cw=(pages.find(p=>p.content&&p.content.colorway&&/^#[0-9a-fA-F]{6}$/.test((p.content.colorway.bg)||''))||{content:{}}).content.colorway;
  if(!_cw && /^#[0-9a-fA-F]{6}$/.test(brand.primaryColor||'')){ _cw={ bg:brand.primaryColor, btn:(/^#[0-9a-fA-F]{6}$/.test(brand.secondaryColor||'')?brand.secondaryColor:brand.primaryColor), chip:(/^#[0-9a-fA-F]{6}$/.test(brand.accentColor||'')?brand.accentColor:brand.primaryColor) }; }
  let _brandStyle='';
  if(_cw){ const bg=_cw.bg; const chip=/^#[0-9a-fA-F]{6}$/.test(_cw.chip||'')?_cw.chip:(/^#[0-9a-fA-F]{6}$/.test(_cw.btn||'')?_cw.btn:bg); _brandStyle='<style>:root{--jade:'+esc(bg)+';--gold:'+esc(chip)+'}</style>'; }
  return htmlResp(shell(_brandStyle+body, clientName+' · Jade Real Estate', _style),200);
}

async function fetchCommute(cid, token){ try{ const r=await fetch(`${SB}/rest/v1/client_commute?select=places,homes,published&client_id=eq.${cid}&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON)}}); const rows=await r.json(); return (Array.isArray(rows)&&rows[0])||null; }catch(e){ return null; } }
async function fetchCalc(cid, token){ try{ const r=await fetch(`${SB}/rest/v1/client_calc?select=assumptions&client_id=eq.${cid}&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON)}}); const rows=await r.json(); return (Array.isArray(rows)&&rows[0]&&rows[0].assumptions)||null; }catch(e){ return null; } }
async function fetchCapex(cid, token){ try{ const r=await fetch(`${SB}/rest/v1/client_capex?select=assumptions,items&client_id=eq.${cid}&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON)}}); const rows=await r.json(); return (Array.isArray(rows)&&rows[0])||null; }catch(e){ return null; } }
async function fetchHub(cid, token){ try{ const r=await fetch(`${SB}/rest/v1/rpc/hub_feedback`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON),'Content-Type':'application/json'},body:JSON.stringify({p_client_id:cid})}); const rows=await r.json(); const m={}; (Array.isArray(rows)?rows:[]).forEach(x=>{ m[x.listing_id]={address:x.address,ratings:x.ratings||[]}; }); return m; }catch(e){ return {}; } }
async function fetchPrefs(cid, email, token){ try{ const r=await fetch(`${SB}/rest/v1/client_prefs?select=prefs&client_id=eq.${cid}&email=eq.${encodeURIComponent(email)}`,{headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON)}}); const rows=await r.json(); const pr=(Array.isArray(rows)&&rows[0]&&rows[0].prefs)||{}; return (pr&&typeof pr==='object')?pr:{}; }catch(e){ return {}; } }
async function fetchMsgs(cid, token){ try{ const r=await fetch(`${SB}/rest/v1/client_messages?select=from_name,from_role,body,created_at&client_id=eq.${cid}&order=created_at.asc`,{headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON)}}); const rows=await r.json(); return Array.isArray(rows)?rows:[]; }catch(e){ return []; } }
async function fetchPages(clientSlug, token, manage){ const sf=manage?'':'&status=eq.published'; const q=`${SB}/rest/v1/client_pages?select=content,client_name,page_type,client_id,stage,lender_name,lender_phone,transaction_id,agent_id,status,transactions(type,status,visible_to_client)&client_slug=eq.${encodeURIComponent(clientSlug)}${sf}&order=page_type.asc`; const r=await fetch(q,{headers:{apikey:ANON,Authorization:'Bearer '+(token||ANON)}}); const rows=await r.json(); if(!Array.isArray(rows))return []; if(manage) return rows; return rows.filter(p=>!p.transactions || p.transactions.visible_to_client!==false); }
// The agent who OWNS a client's pages (or a Jade admin) may view the hub as
// themselves — no per-client login — and sees drafts too. Everyone else is a
// client: published pages only.
async function viewerCanManage(slug, token, userId){
  try{ const r=await fetch(`${SB}/rest/v1/client_pages?client_slug=eq.${encodeURIComponent(slug)}&select=agent_id&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+token}}); const rows=await r.json(); const aid=(Array.isArray(rows)&&rows[0]&&rows[0].agent_id)||''; if(aid&&aid===userId) return true; }catch(e){}
  try{ const r=await fetch(`${SB}/rest/v1/rpc/is_jade_admin`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+token,'Content-Type':'application/json'},body:'{}'}); if(r.ok){ const v=await r.json(); if(v===true) return true; } }catch(e){}
  return false;
}

function getCookie(req,name){ const c=req.headers.get('cookie')||''; const m=c.match(new RegExp('(?:^|; )'+name+'=([^;]*)')); return m?decodeURIComponent(m[1]):''; }
async function getUser(token){ if(!token) return null; try{ const r=await fetch(SB+'/auth/v1/user',{headers:{apikey:ANON,Authorization:'Bearer '+token}}); if(!r.ok) return null; return await r.json(); }catch(e){ return null; } }
function authResp(hasRt){
  const scr='(function(){var msg=document.getElementById("msg");function say(t,ok){msg.style.display="block";msg.style.color=ok?"var(--jade)":"#b23";msg.textContent=t;}'
  +'function setCk(n,v,a){document.cookie=n+"="+encodeURIComponent(v)+"; path=/; Max-Age="+a+"; Secure; SameSite=Lax";}'
  +'function clr(n){document.cookie=n+"=; path=/; Max-Age=0";}'
  +'function ck(n){var m=(document.cookie||"").match(new RegExp("(?:^|; )"+n+"=([^;]*)"));return m?decodeURIComponent(m[1]):"";}'
  +'function save(d){setCk("sb_at",d.access_token,3600);if(d.refresh_token)setCk("sb_rt",d.refresh_token,2592000);}'
  +'function treq(g,b){return fetch(SB+"/auth/v1/token?grant_type="+g,{method:"POST",headers:{apikey:ANON,"Content-Type":"application/json"},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});});}'
  +'function hp(){var h=(location.hash||"").replace(/^#/,"");var o={};h.split("&").forEach(function(kv){var p=kv.split("=");if(p[0])o[p[0]]=decodeURIComponent(p[1]||"");});return o;}'
  +'var HH=hp();if(HH.access_token){save({access_token:HH.access_token,refresh_token:HH.refresh_token});if(HH.type==="invite"||HH.type==="recovery"){document.getElementById("loginbox").style.display="none";document.getElementById("setpw").style.display="block";}else{history.replaceState(null,"",location.pathname);location.reload();}}'
  +'if(!HH.access_token&&HASRT){var rt=ck("sb_rt");if(rt){treq("refresh_token",{refresh_token:rt}).then(function(res){if(res.ok&&res.j.access_token){save(res.j);location.reload();}else{clr("sb_rt");}});}}'
  +'var si=document.getElementById("signin");si.addEventListener("click",function(){var em=document.getElementById("em").value.trim().toLowerCase();var pw=document.getElementById("pw").value;if(!em||!pw){say("Enter your email and password.");return;}si.disabled=true;say("Signing in…",true);treq("password",{email:em,password:pw}).then(function(res){if(res.ok&&res.j.access_token){save(res.j);location.reload();}else{si.disabled=false;var m=(res.j&&(res.j.error_description||res.j.msg||res.j.error))||"Could not sign in.";if(/confirm/i.test(m))m="Please confirm your email first — check your inbox for the link.";say(m);}});});'
  +'document.getElementById("toReset").addEventListener("click",function(e){e.preventDefault();var em=document.getElementById("em").value.trim().toLowerCase();if(!em){say("Enter your email first, then tap Forgot password.");return;}fetch(SB+"/auth/v1/recover",{method:"POST",headers:{apikey:ANON,"Content-Type":"application/json"},body:JSON.stringify({email:em})}).then(function(){say("If that email has access, a reset link is on its way.",true);});});'
  +'var spb=document.getElementById("spwbtn");if(spb)spb.addEventListener("click",function(){var pw=document.getElementById("spw").value;if(!pw||pw.length<6){say("Choose a password of at least 6 characters.");return;}spb.disabled=true;fetch(SB+"/auth/v1/user",{method:"PUT",headers:{apikey:ANON,Authorization:"Bearer "+ck("sb_at"),"Content-Type":"application/json"},body:JSON.stringify({password:pw})}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});}).then(function(res){if(res.ok){history.replaceState(null,"",location.pathname);location.reload();}else{spb.disabled=false;say((res.j&&(res.j.msg||res.j.error_description))||"Could not set password.");}});});'
  +'var ml=document.getElementById("maglink");if(ml)ml.addEventListener("click",function(){var em=document.getElementById("em").value.trim().toLowerCase();if(!em){say("Enter your email first.");return;}ml.disabled=true;say("Sending\u2026",true);var rd=encodeURIComponent(location.origin+location.pathname);fetch(SB+"/auth/v1/otp?redirect_to="+rd,{method:"POST",headers:{apikey:ANON,"Content-Type":"application/json"},body:JSON.stringify({email:em,create_user:false})}).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j};});}).then(function(res){ml.disabled=false;if(res.ok){say("Sign-in link sent to "+em+". Check your inbox \u2014 and your spam or junk folder.",true);}else{var m=(res.j&&(res.j.msg||res.j.error_description||res.j.error))||"Could not send a link.";if(/not allowed|signup/i.test(m))m="We couldn\u2019t find an invite for that email. Ask your agent to add you, then try again.";say(m);}});});'
  +'document.getElementById("pw").addEventListener("keydown",function(e){if(e.key==="Enter")si.click();});})();';
  const inner=`<div class="nav"><div class="in"><span class="brand">Jade</span></div></div>`
  +`<div class="wrap" style="max-width:440px"><h1 style="color:var(--jade)">Your Jade hub</h1><p class="sub">Private access for invited clients. Use the link your agent sent, or sign in below.</p>`
  +`<div class="card" style="margin-top:18px"><div id="msg" style="display:none;margin-bottom:12px;font-size:14px"></div>`
  +`<div id="loginbox">`
  +`<label class="f" for="em">Email</label><input type="email" id="em" autocomplete="email" placeholder="you@email.com">`
  +`<div style="margin-top:14px"><button class="btn" id="maglink" style="width:100%">Email me a sign-in link</button></div>`
  +`<p class="why" style="margin-top:8px;text-align:center">A secure one-tap link \u2014 no password needed. If you don\u2019t see it, check your spam or junk folder.</p>`
  +`<div style="display:flex;align-items:center;gap:10px;margin:18px 0;color:var(--muted);font-size:12px"><span style="flex:1;height:1px;background:var(--line)"></span>or use a password<span style="flex:1;height:1px;background:var(--line)"></span></div>`
  +`<label class="f" for="pw">Password</label><input type="password" id="pw" autocomplete="current-password" placeholder="Your password">`
  +`<div style="margin-top:16px"><button class="btn ghost" id="signin" style="width:100%">Sign in</button></div>`
  +`<div style="margin-top:12px;font-size:13px;color:var(--muted);text-align:center"><a href="#" id="toReset" style="color:var(--jade)">Forgot password?</a></div>`
  +`</div>`
  +`<div id="setpw" style="display:none"><p style="font-weight:600;color:var(--jade);margin:0 0 4px">Welcome — set a password to finish.</p><p class="sub" style="margin:0 0 10px">You’ll use it to sign back in anytime.</p><label class="f" for="spw">Create a password</label><input type="password" id="spw" autocomplete="new-password" placeholder="At least 6 characters"><div style="margin-top:16px"><button class="btn" id="spwbtn" style="width:100%">Set password &amp; enter</button></div></div>`
  +`</div></div>`
  +`<script>var SB=${jsJson(SB)},ANON=${jsJson(ANON)},HASRT=${hasRt?'true':'false'};${scr}</script>`;
  return htmlResp(shell(inner,'Sign in · Jade Real Estate'),200);
}
function noAccessResp(){
  const inner=`<div class="nav"><div class="in"><span class="brand">Jade</span></div></div>`
  +`<div class="wrap" style="max-width:480px"><h1 style="color:var(--jade)">You’re signed in</h1><p class="sub">This hub isn’t shared with your account yet, or it has no published pages. Ask your agent to add your email, then refresh this page.</p>`
  +`<div style="margin-top:16px"><a class="btn ghost" href="#" onclick="document.cookie='sb_at=; path=/; Max-Age=0';document.cookie='sb_rt=; path=/; Max-Age=0';location.reload();return false;">Sign out</a></div></div>`;
  return htmlResp(shell(inner,'Jade Real Estate'),200);
}
async function handleQuestionnaire(parts){
  const agentId=(parts[1]||'').toLowerCase(); const type=(parts[2]||'buyer').toLowerCase();
  if(!/^[0-9a-f-]{36}$/.test(agentId) || (type!=='buyer'&&type!=='seller')) return notFound();
  let schema=null, templateId=null;
  try{
    const r=await fetch(`${SB}/rest/v1/questionnaire_templates?owner_agent_id=eq.${agentId}&type=eq.${type}&is_active=eq.true&select=id,schema&order=updated_at.desc&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+ANON}});
    const rows=await r.json(); if(Array.isArray(rows)&&rows[0]&&rows[0].schema&&(rows[0].schema.sections||[]).length){ schema=rows[0].schema; templateId=rows[0].id; }
  }catch(e){}
  if(!schema) schema=JADE_STANDARD[type];
  let agentName='', brand=null;
  try{
    const pr=await fetch(`${SB}/rest/v1/rpc/agent_brand_card`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_id:agentId})});
    const pb=await pr.json(); if(pb&&typeof pb==='object'&&!Array.isArray(pb)){ agentName=pb.fullName||''; brand=pb; }
  }catch(e){}
  return htmlResp(renderQuestionnairePage({agentId,type,schema,templateId,agentName,brand,sb:SB,anon:ANON}));
}

function formUnavailablePage(){
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Form unavailable</title><style>body{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background:#f2efeb;color:#15201a;display:grid;place-items:center;min-height:100vh;margin:0}.b{text-align:center;padding:24px;max-width:420px}</style></head><body><div class="b"><h1 style="color:#335143">This form isn’t available</h1><p style="color:#546751">The link may be turned off or expired. Ask whoever shared it for an updated link.</p></div></body></html>`;
}
function renderFormPage(form, agentName, brand){
  const fields=Array.isArray(form.fields)?form.fields:[];
  const primary=/^#[0-9a-fA-F]{6}$/.test((brand&&brand.primaryColor)||'')?brand.primaryColor:'#335143';
  const who=esc(agentName||(brand&&brand.displayName)||'Jade Real Estate');
  const tE=(t)=>t==='email'?'email':t==='phone'?'tel':t==='number'?'number':t==='date'?'date':'text';
  const fieldHtml=fields.map(f=>{
    const id=esc(f.id); const lab=esc(f.label||'')+(f.required?' <span class="req">*</span>':'');
    const opts=Array.isArray(f.options)?f.options:[];
    let ctl='';
    const hasFU=f.followups&&typeof f.followups==='object'&&Object.keys(f.followups).length>0;const fubox=hasFU?'<input class="in fubox" id="'+id+'__fu" placeholder="" style="display:none;margin-top:6px">':'';
    if(f.type==='textarea') ctl=`<textarea class="in" id="${id}" name="${id}" rows="3"></textarea>`;
    else if(f.type==='select') ctl=`<select class="in" id="${id}" name="${id}"><option value="">Choose…</option>${opts.map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join('')}${f.other?`<option value="__other__">Other</option>`:''}</select>${f.other?`<input class="in otherbox" id="${id}__other" placeholder="Please specify" style="display:none;margin-top:6px">`:''}${fubox}`;
    else if(f.type==='radio'||f.type==='checkbox') ctl=`<div class="opts">${opts.map(o=>`<label class="opt"><input type="${f.type}" name="${id}" value="${esc(o)}"> ${esc(o)}</label>`).join('')}${f.other?`<label class="opt"><input type="${f.type}" name="${id}" value="__other__"> Other</label><input class="in otherbox" id="${id}__other" placeholder="Please specify" style="display:none;margin-top:6px">`:''}</div>${fubox}`;
    else ctl=`<input class="in" id="${id}" name="${id}" type="${tE(f.type)}" enterkeyhint="next">`;
    return `<div class="fld"><label class="f" for="${id}">${lab}</label>${ctl}</div>`;
  }).join('');
  // Forms whose name/email boxes aren't linked (maps) still tell us who replied: the first
  // box labelled like a name (not a guest), and the first email box, stand in. Same rule as
  // respName() in the agent app's Forms page. Without this, "I can't make it" refused to send.
  const altName=fields.some(f=>f.maps==='name')?null:fields.find(f=>(f.type==='text'||!f.type)&&/name/i.test(f.label||'')&&!/guest/i.test(f.label||''));
  const altEmail=fields.some(f=>f.maps==='email')?null:fields.find(f=>f.type==='email');
  const meta=fields.map(f=>({id:f.id,type:f.type,required:!!f.required,maps:f.maps||'',alt:(altName&&f.id===altName.id)?'name':(altEmail&&f.id===altEmail.id)?'email':undefined,fu:(f.followups&&typeof f.followups==='object'&&Object.keys(f.followups).length)?f.followups:undefined}));
  const DECLINE_JS="(function(){var b=document.getElementById('dec');if(!b)return;b.addEventListener('click',function(){var err=document.getElementById('err');err.textContent='';var cn='',ce='',cp='';var ans={_rsvp:'no'};for(var i=0;i<FORM.length;i++){var f=FORM[i];var mp=f&&(f.maps||f.alt);if(!mp)continue;var el=document.getElementById(f.id);var v=el?String(el.value||'').trim():'';if(mp==='name')cn=v;else if(mp==='email')ce=v;else if(mp==='phone')cp=v;if(f.alt&&v)ans[f.id]=v;if(f.required&&!v){err.textContent='Please add your '+(mp==='email'?'email':mp==='phone'?'phone':'name')+' so we know who replied.';return;}if(mp==='email'&&v&&!(v.indexOf('@')>0&&v.lastIndexOf('.')>v.indexOf('@'))){err.textContent='Please enter a valid email address.';return;}}var hasWho=false;for(var j=0;j<FORM.length;j++){var g=FORM[j]&&(FORM[j].maps||FORM[j].alt);if(g==='name'||g==='email')hasWho=true;}if(hasWho&&!cn&&!ce){err.textContent='Please add your name so we know who replied.';return;}b.disabled=true;b.textContent='Sending…';var rid=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);var row={id:rid,form_id:FORMID,agent_id:AGENTID,contact_name:cn||null,contact_email:ce||null,contact_phone:cp||null,answers:ans};fetch(SB+'/rest/v1/form_responses',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)}).then(function(r){if(!r.ok)throw new Error('save');document.getElementById('jf').style.display='none';var d=document.getElementById('declined');if(d)d.hidden=false;window.scrollTo({top:0,behavior:'smooth'});try{fetch('https://agentapp.jaderealestate.com/api/form-notify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({responseId:rid})}).catch(function(){});}catch(e){}}).catch(function(){b.disabled=false;b.textContent='I can’t make it';err.textContent='Something went wrong. Please try again.';});});})();";
  // Return/Go on a phone keyboard moves to the next box. It must never send the form:
  // on RSVP pages that saved a "yes" for people who meant "I can't make it".
  const submitJs="(function(){var form=document.getElementById('jf'),btn=document.getElementById('sb'),err=document.getElementById('err'),done=document.getElementById('done');function fdef(id){for(var i=0;i<FORM.length;i++)if(FORM[i]&&FORM[i].id===id)return FORM[i];return null;}form.addEventListener('change',function(ev){var t=ev.target;if(!t||!t.name)return;var o=document.getElementById(t.name+'__other');if(o){if(t.tagName==='SELECT'||t.type==='radio'){o.style.display=(t.value==='__other__')?'block':'none';}else if(t.type==='checkbox'&&t.value==='__other__'){o.style.display=t.checked?'block':'none';}}var fd=fdef(t.name);var fu=document.getElementById(t.name+'__fu');if(fd&&fd.fu&&fu){var pr='';if(t.tagName==='SELECT'||t.type==='radio'){pr=fd.fu[t.value]||'';}else if(t.type==='checkbox'){var ck=document.querySelectorAll('input[name=\"'+t.name+'\"]:checked');for(var k=0;k<ck.length;k++){if(fd.fu[ck[k].value]){pr=fd.fu[ck[k].value];break;}}}if(pr){fu.placeholder=pr;fu.style.display='block';}else{fu.style.display='none';fu.value='';}}});function ob(f){return document.getElementById(f.id+'__other');}function val(f){var o=ob(f);if(f.type==='checkbox'){var a=Array.prototype.slice.call(document.querySelectorAll('input[name=\"'+f.id+'\"]:checked')).map(function(e){return e.value;});if(o&&a.indexOf('__other__')>-1){a=a.filter(function(x){return x!=='__other__';});if(o.value.trim())a.push(o.value.trim());}return a;}if(f.type==='radio'){var el=document.querySelector('input[name=\"'+f.id+'\"]:checked');var rv=el?el.value:'';if(rv==='__other__')rv=o&&o.value.trim()?o.value.trim():'';return rv;}var e2=document.getElementById(f.id);var v=e2?String(e2.value).trim():'';if(v==='__other__')v=o&&o.value.trim()?o.value.trim():'';return v;}function uuid(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();var d=Date.now();return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=(d+Math.random()*16)%16|0;d=Math.floor(d/16);return (c==='x'?r:(r&0x3|0x8)).toString(16);});}form.addEventListener('keydown',function(ev){if(ev.key!=='Enter'&&ev.keyCode!==13)return;var t=ev.target;if(!t||t.tagName!=='INPUT'||t.type==='submit'||t.type==='button')return;ev.preventDefault();var els=Array.prototype.slice.call(form.querySelectorAll('input.in,select.in,textarea.in')).filter(function(e){return e.offsetParent!==null;});var i=els.indexOf(t);if(i>-1&&i<els.length-1)els[i+1].focus();else t.blur();});form.addEventListener('submit',function(ev){ev.preventDefault();if(ev.submitter&&ev.submitter!==btn)return;err.textContent='';var answers={},cn='',ce='',cp='';for(var i=0;i<FORM.length;i++){var f=FORM[i];var v=val(f);var empty=(Array.isArray(v)?v.length===0:!v);if(f.required&&empty){err.textContent='Please fill in all required fields.';return;}if(f.maps==='email'&&v&&!(v.indexOf('@')>0&&v.lastIndexOf('.')>v.indexOf('@'))){err.textContent='Please enter a valid email address.';return;}if(f.maps==='name')cn=Array.isArray(v)?v.join(' '):v;else if(f.maps==='email')ce=v;else if(f.maps==='phone')cp=v;else if(!empty)answers[f.id]=v;if(!empty&&f.alt==='name'&&!cn)cn=Array.isArray(v)?v.join(' '):v;if(!empty&&f.alt==='email'&&!ce)ce=v;var fe=document.getElementById(f.id+'__fu');if(fe&&fe.style.display!=='none'&&fe.value.trim())answers[f.id+'__fu']=fe.value.trim();}btn.disabled=true;btn.textContent='Sending…';var gc=document.getElementById('guestcount');if(gc){var gn=document.querySelectorAll('.gname');var gs=[];var cnt=parseInt(gc.value,10)||0;for(var gi=0;gi<cnt;gi++){gs.push((gn[gi]&&gn[gi].value.trim())||'');}if(cnt>0)answers._guests=gs;}var rid=uuid();var row={id:rid,form_id:FORMID,agent_id:AGENTID,contact_name:cn||null,contact_email:ce||null,contact_phone:cp||null,answers:answers};fetch(SB+'/rest/v1/form_responses',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)}).then(function(r){if(!r.ok)throw new Error('save');form.style.display='none';done.hidden=false;try{if(window.jfBump)window.jfBump();}catch(e){}window.scrollTo({top:0,behavior:'smooth'});try{fetch('https://agentapp.jaderealestate.com/api/form-notify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({responseId:rid})}).catch(function(){});}catch(e){}}).catch(function(){btn.disabled=false;btn.textContent='Submit';err.textContent='Something went wrong. Please try again.';});});})();";
  const PRESETS={
    confetti:{bg1:'#ff7a59',bg2:'#a24bce',text:'#ffffff',card:'rgba(255,255,255,0.14)',accent:'#ffd84d',heading:'#ffffff',onAccent:'#2a1030'},
    midnight:{bg1:'#1b1040',bg2:'#3a1d6e',text:'#eae6ff',card:'rgba(255,255,255,0.08)',accent:'#7cf5d0',heading:'#ffffff',onAccent:'#0c2a22'},
    sunset:{bg1:'#ff9a3c',bg2:'#ff2e74',text:'#ffffff',card:'rgba(255,255,255,0.15)',accent:'#fff0a6',heading:'#ffffff',onAccent:'#5a1430'},
    bloom:{bg1:'#f7c6d9',bg2:'#c9b6f2',text:'#3a2b40',card:'rgba(255,255,255,0.6)',accent:'#d6336c',heading:'#7a2f57',onAccent:'#ffffff'},
    jadenight:{bg1:'#1b2f25',bg2:'#3e5725',text:'#eef3ea',card:'rgba(255,255,255,0.08)',accent:'#d4debd',heading:'#ffffff',onAccent:'#1b2f25'}
  };
  const isEvent=form.style==='event';
  const bp=/^#[0-9a-fA-F]{6}$/.test((brand&&brand.primaryColor)||'')?brand.primaryColor:'#335143';
  const base=isEvent?(PRESETS[form.preset]||PRESETS.confetti):{bg1:'#f2efeb',bg2:'#f2efeb',text:'#15201a',card:'#ffffff',accent:bp,heading:bp,onAccent:'#ffffff'};
  const th=(form.theme&&typeof form.theme==='object')?form.theme:{};
  const pick=(v)=>(typeof v==='string'&&v.trim())?v.trim():null;
  const C={bg1:pick(th.bg)||base.bg1,bg2:pick(th.bg2)||pick(th.bg)||base.bg2,text:pick(th.text)||base.text,card:base.card,accent:pick(th.accent)||base.accent,heading:pick(th.heading)||base.heading,onAccent:(function(hx){var h=(hx||'').replace('#','');if(h.length!==6)return base.onAccent;var r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return (0.299*r+0.587*g+0.114*b)>165?'#15201a':'#ffffff';})(pick(th.accent)||base.accent)};
  const pageBg=isEvent?('linear-gradient(160deg,'+C.bg1+','+C.bg2+')'):C.bg1;
  const emoji=(form.favicon||'').trim();
  const jMark="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='#335143'/><text x='50' y='73' font-family='Georgia,serif' font-style='italic' font-size='64' fill='#fff' text-anchor='middle'>J</text></svg>";
  const eMark=emoji?("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text x='50' y='80' font-size='82' text-anchor='middle'>"+emoji+"</text></svg>"):'';
  const favData='data:image/svg+xml,'+encodeURIComponent(emoji?eMark:jMark);
  const bigEmoji=(isEvent&&emoji)?emoji:'';
  const ev=(form.event&&typeof form.event==='object')?form.event:{};
  const motion=isEvent?(ev.motion||'aurora'):'none';
  const PARTICLE=new Set(['twinkles','bubbles','flowers','cocktails','sports','ornaments','snowfall','leaves','harvest']);
  const evHost=(ev.host&&String(ev.host).trim())?String(ev.host).trim():(agentName||'');
  const evDate=String(ev.date||'').trim(),evTime=String(ev.time||'').trim(),evLoc=String(ev.location||'').trim(),evDetails=String(ev.details||'').trim();
  const evImg=(ev.image&&String(ev.image).trim())?String(ev.image).trim():'';
  const evItin=Array.isArray(ev.itinerary)?ev.itinerary.filter(function(r){return r&&(r.time||r.label);}):[];
  const allowGuests=!!ev.allowGuests;const guestLimit=Math.max(1,Number(ev.guestLimit)||1);
  // RSVP forms: people can also say they can't make it. Declines are never shown or counted publicly; the host sees them in Forms.
  const allowDecline=isEvent&&ev.allowDecline!==false;
  const itinHtml=(isEvent&&evItin.length)?('<div class="einfo itin"><div class="ittl">Itinerary</div>'+evItin.map(function(r){return '<div class="itrow"><div class="ittime">'+esc(r.time||'')+'</div><div class="itlab">'+esc(r.label||'')+'</div></div>';}).join('')+'</div>'):'';
  const guestHtml=(isEvent&&allowGuests)?('<div class="fld"><label class="f">Bringing guests?</label><select class="in" id="guestcount"><option value="0">Just me</option>'+Array.from({length:guestLimit},function(_,i){return '<option value="'+(i+1)+'">+'+(i+1)+' guest'+(i?'s':'')+'</option>';}).join('')+'</select><div id="guestnames" style="margin-top:8px;display:none"></div></div>'):'';
  let evDateLabel='';
  if(evDate){ try{ evDateLabel=new Date(evDate+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'}); }catch(e){ evDateLabel=evDate; } }
  const parseT=(t)=>{ let m=t.match(/(\d{1,2}):(\d{2})\s*([ap]\.?m\.?)?/i); if(m){ let h=+m[1],mm=+m[2],ap=(m[3]||'').toLowerCase(); if(ap.indexOf('p')===0&&h<12)h+=12; if(ap.indexOf('a')===0&&h===12)h=0; return [h,mm]; } m=t.match(/(\d{1,2})\s*([ap])\.?m\.?/i); if(m){ let h=+m[1],ap=m[2].toLowerCase(); if(ap==='p'&&h<12)h+=12; if(ap==='a'&&h===12)h=0; return [h,0]; } return null; };
  let icsHref='';
  if(isEvent&&evDate){ const z=(n)=>String(n).padStart(2,'0'); const ymd=evDate.replace(/-/g,''); const tm=parseT(evTime); let dtline,dtend; if(tm){ const sh=z(tm[0])+z(tm[1])+'00'; let eh=tm[0]+1; const eend=z(eh>23?23:eh)+z(tm[1])+'00'; dtline='DTSTART:'+ymd+'T'+sh; dtend='DTEND:'+ymd+'T'+eend; } else { dtline='DTSTART;VALUE=DATE:'+ymd; dtend='DTEND;VALUE=DATE:'+ymd; } const ge=(x)=>String(x||'').replace(/([,;\\])/g,'\\$1').replace(/\n/g,'\\n'); const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Jade Real Estate//Events//EN','BEGIN:VEVENT','UID:jadeform-'+form.id+'@jaderealestate.com','SUMMARY:'+ge(form.title||'Event'),dtline,dtend,evLoc?('LOCATION:'+ge(evLoc)):'',evDetails?('DESCRIPTION:'+ge(evDetails)):'','END:VEVENT','END:VCALENDAR'].filter(Boolean); icsHref='data:text/calendar;charset=utf-8,'+encodeURIComponent(lines.join('\r\n')); }
  const hasEv=isEvent&&(evDateLabel||evTime||evLoc||evHost||evDetails);
  const einfoHtml=hasEv?('<div class="einfo">'+((evDateLabel||evTime)?('<div class="erow"><div class="elab-k">When</div><div><div class="elab-v">'+esc(evDateLabel)+(evTime?((evDateLabel?' · ':'')+esc(evTime)):'')+'</div>'+(icsHref?('<a class="ecal" href="'+icsHref+'" download="event.ics">+ Add to calendar</a>'):'')+'</div></div>'):'')+(evLoc?('<div class="erow"><div class="elab-k">Where</div><div class="elab-v">'+esc(evLoc)+'</div></div>'):'')+(evHost?('<div class="erow"><div class="elab-k">Hosted by</div><div class="elab-v">'+esc(evHost)+'</div></div>'):'')+(evDetails?('<div class="edetails">'+esc(evDetails)+'</div>'):'')+'</div>'):'';
  const EINFO_CSS=`
.einfo{background:${C.card};border:1px solid rgba(255,255,255,.22);border-radius:18px;padding:14px 18px;margin:0 0 14px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.einfo .erow{display:flex;gap:14px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.14);align-items:flex-start}
.einfo .erow:last-child{border-bottom:0}
.elab-k{font-size:11px;text-transform:uppercase;letter-spacing:.07em;opacity:.65;min-width:82px;font-weight:800;padding-top:2px}
.elab-v{font-weight:600;font-size:15px}
.ecal{display:inline-block;margin-top:4px;font-size:12.5px;font-weight:800;color:${C.accent};text-decoration:none}
.edetails{margin-top:4px;font-size:14px;opacity:.95;line-height:1.55;white-space:pre-wrap}
.rsvpcount{text-align:center;font-size:13.5px;font-weight:700;opacity:.92;margin:2px 0 14px}
.decl{display:block;width:100%;margin-top:10px;background:transparent;border:0;color:inherit;opacity:.85;font-size:14.5px;font-weight:700;text-decoration:underline;cursor:pointer;padding:8px}.decl:disabled{opacity:.5}
.rsvpcount strong{font-weight:800}
.ecover{width:100%;max-height:230px;object-fit:cover;border-radius:18px;margin:0 0 14px;box-shadow:0 14px 40px rgba(0,0,0,.2)}
.itin .ittl{font-size:11px;text-transform:uppercase;letter-spacing:.07em;opacity:.65;font-weight:800;margin-bottom:6px}
.itrow{display:flex;gap:12px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.14)}
.itrow:last-child{border-bottom:0}
.ittime{min-width:76px;font-weight:800;font-size:13px;opacity:.9}
.itlab{font-size:14px;opacity:.95}`;
  const classicCss=`
:root{--jade:${C.accent};--ink:${C.text};--jade2:#546751;--sage:#a6b6a4;--cream:${C.bg1};--card:${C.card};--head:${C.heading};--line:rgba(21,32,26,.14)}
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background:var(--cream);color:var(--ink);line-height:1.5}
.top{background:var(--head);color:#fff;padding:16px 20px;font-weight:700;font-style:italic;font-size:20px}
.wrap{max-width:560px;margin:0 auto;padding:22px 18px 60px}
h1{font-size:25px;color:var(--head);margin:8px 0 4px;line-height:1.15}
.sub{color:var(--jade2);margin:0 0 18px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px}
.fld{margin-bottom:14px}.f{display:block;font-size:13px;font-weight:600;color:var(--ink);margin-bottom:5px}.req{color:#b4532a}
.in{width:100%;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font-size:15px;font-family:inherit;background:#fff;color:#15201a;outline:none}.in:focus{border-color:var(--jade)}
.opts{display:grid;gap:7px}.opt{display:flex;align-items:center;gap:9px;font-size:15px;background:#f2efeb;border:1px solid var(--line);border-radius:9px;padding:9px 12px;cursor:pointer}.opt input{accent-color:var(--jade)}
#sb{width:100%;margin-top:6px;background:var(--jade);color:${C.onAccent};border:0;border-radius:10px;padding:13px;font-size:16px;font-weight:700;cursor:pointer}#sb:disabled{opacity:.6}
.err{color:#b4532a;font-size:14px;margin-top:10px}.tiny{color:var(--sage);font-size:12px;text-align:center;margin-top:18px}
#done{text-align:center;padding:30px 10px}#done h2{color:var(--head);font-size:24px;margin:0 0 6px}`;
  const eventCss=`
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;background:${pageBg};color:${C.text};line-height:1.5;min-height:100vh}#jmotion{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.wrap{position:relative;z-index:1;max-width:540px;margin:0 auto;padding:38px 18px 72px}
.bigemoji{font-size:62px;text-align:center;line-height:1;margin-bottom:8px}
.brandline{text-align:center;font-size:12px;letter-spacing:.12em;text-transform:uppercase;opacity:.85;margin-bottom:10px}
h1{font-size:34px;font-weight:800;text-align:center;color:${C.heading};margin:0 0 6px;line-height:1.08;letter-spacing:-.01em}
.sub{text-align:center;opacity:.92;margin:0 0 22px}
.card{background:${C.card};border:1px solid rgba(255,255,255,.28);border-radius:22px;padding:22px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 22px 55px rgba(0,0,0,.22)}
.fld{margin-bottom:15px}.f{display:block;font-size:14px;font-weight:700;margin-bottom:6px;color:${C.text}}.req{opacity:.7}
.in{width:100%;border:1px solid rgba(255,255,255,.4);border-radius:12px;padding:12px 14px;font-size:16px;font-family:inherit;background:rgba(255,255,255,.92);color:#15201a;outline:none}.in:focus{border-color:${C.accent};box-shadow:0 0 0 3px ${C.accent}44}
.opts{display:grid;gap:8px}.opt{display:flex;align-items:center;gap:10px;font-size:15px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:11px 14px;cursor:pointer;color:${C.text}}.opt input{accent-color:${C.accent}}
#sb{width:100%;margin-top:8px;background:${C.accent};color:${C.onAccent};border:0;border-radius:14px;padding:15px;font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.25)}#sb:disabled{opacity:.6}
.err{color:#ffd9cc;font-size:14px;margin-top:10px;text-align:center}.tiny{text-align:center;font-size:12px;opacity:.75;margin-top:20px}
#done{text-align:center;padding:36px 10px}#done h2{font-size:28px;margin:0 0 6px;color:${C.heading}}#declined h2{font-size:26px;color:${C.heading}}`;
  const AURORA_CSS=`body{background-size:220% 220%;animation:jbg 19s ease-in-out infinite alternate}
@keyframes jbg{0%{background-position:0% 50%}100%{background-position:100% 50%}}
body::before{content:'';position:fixed;inset:-30%;z-index:0;pointer-events:none;background:radial-gradient(42% 42% at 20% 25%,rgba(255,255,255,.55),transparent 60%),radial-gradient(46% 46% at 80% 72%,${C.accent}4d,transparent 58%);filter:blur(46px);opacity:1;animation:jdrift 15s ease-in-out infinite alternate;will-change:transform}
body::after{content:'';position:fixed;inset:-30%;z-index:0;pointer-events:none;background:radial-gradient(40% 40% at 72% 22%,rgba(255,255,255,.40),transparent 58%),radial-gradient(44% 44% at 28% 78%,${C.accent}40,transparent 60%);filter:blur(52px);opacity:.9;animation:jdrift2 19s ease-in-out infinite alternate;will-change:transform}
@keyframes jdrift{0%{transform:translate(-7%,-4%) scale(1)}100%{transform:translate(8%,6%) scale(1.16)}}@keyframes jdrift2{0%{transform:translate(6%,3%) scale(1.06)}100%{transform:translate(-7%,-5%) scale(1.14)}}
@media (prefers-reduced-motion:reduce){body,body::before,body::after{animation:none}}`;
  const MOTIONJS_SRC=`(function(){var MOTION=__M__;var cv=document.getElementById('jmotion');if(!cv)return;var ctx=cv.getContext('2d');var w,h,ps=[],last=0;var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var FC=['#e6eadc','#a9bfa3','#ced9c4','#f4eee3'];var CNT=({twinkles:70,bubbles:40,flowers:30,cocktails:45,sports:20,ornaments:26,snowfall:34,leaves:30,harvest:26})[MOTION]||40;function R(a,b){return a+Math.random()*(b-a);}function mk(init){var p={x:Math.random()*w,phase:Math.random()*Math.PI*2,rotation:Math.random()*Math.PI*2};if(MOTION==='twinkles'){p.radius=R(0.35,1.25);p.vx=(Math.random()-0.5)*0.06;p.vy=-R(0.015,0.075);p.sp=R(0.003,0.009);p.y=init?Math.random()*h:h+3;}else if(MOTION==='bubbles'){p.size=R(2,11);p.speed=R(0.12,0.35);p.opacity=R(0.15,0.47);p.y=init?Math.random()*h:h+p.size;}else if(MOTION==='flowers'){p.size=R(2.2,6);p.speed=R(0.08,0.25);p.drift=(Math.random()-0.5)*0.09;p.spin=(Math.random()-0.5)*0.0025;p.opacity=R(0.18,0.48);p.color=FC[(Math.random()*4)|0];p.y=init?Math.random()*h:h+15;}else if(MOTION==='cocktails'){p.type=Math.random();p.size=R(2,6);p.speed=R(0.09,0.29);p.opacity=R(0.22,0.57);p.rotation=(Math.random()-0.5)*0.25;p.y=init?Math.random()*h:h+20;}else if(MOTION==='sports'){p.r=R(8,12.5);p.type=(Math.random()*4)|0;p.speed=R(0.11,0.27);p.spin=(Math.random()-0.5)*0.0015;p.opacity=R(0.68,0.93);p.y=init?Math.random()*h:h+25;}else if(MOTION==='ornaments'){var otr=Math.random();p.size=R(5,12);p.speed=R(0.08,0.22);p.spin=(Math.random()-0.5)*0.002;p.opacity=R(0.35,0.78);p.otype=otr<0.55?0:(otr<0.8?1:2);p.y=init?Math.random()*h:h+20;}else if(MOTION==='snowfall'){p.size=R(4,11);p.speed=R(0.07,0.19);p.spin=(Math.random()-0.5)*0.003;p.opacity=R(0.3,0.75);p.otype=Math.random()<0.72?0:1;p.y=init?Math.random()*h:h+20;}else if(MOTION==='leaves'){p.size=R(6,14);p.speed=R(0.13,0.29);p.drift=(Math.random()-0.5)*0.16;p.spin=(Math.random()-0.5)*0.01;p.opacity=R(0.34,0.78);p.color=['#c96f3c','#d7a24a','#8a5a35','#b95e3a','#a6b6a4'][(Math.random()*5)|0];p.down=true;p.y=init?Math.random()*h:-20;}else if(MOTION==='harvest'){var hvr=Math.random();p.size=R(5,12);p.speed=R(0.08,0.21);p.spin=(Math.random()-0.5)*0.003;p.opacity=R(0.36,0.76);p.otype=hvr<0.38?0:(hvr<0.7?1:2);p.y=init?Math.random()*h:h+20;}return p;}function resize(){w=window.innerWidth;h=window.innerHeight;var dpr=Math.min(window.devicePixelRatio||1,2);cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ps=Array.from({length:CNT},function(){return mk(true);});}function ball(p){var r=p.r;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=p.opacity;ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=1;if(p.type===0){ctx.fillStyle='#df8b4d';ctx.strokeStyle='#663c2d';ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r);ctx.lineTo(0,r);ctx.moveTo(-r*.62,-r*.75);ctx.bezierCurveTo(r*.5,-r*.42,r*.5,r*.42,-r*.62,r*.75);ctx.moveTo(r*.62,-r*.75);ctx.bezierCurveTo(-r*.5,-r*.42,-r*.5,r*.42,r*.62,r*.75);ctx.stroke();}else if(p.type===1){ctx.fillStyle='#ad7658';ctx.strokeStyle='#f5e9da';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(-r*1.2,0);ctx.bezierCurveTo(-r*.6,-r*.87,r*.6,-r*.87,r*1.2,0);ctx.bezierCurveTo(r*.6,r*.87,-r*.6,r*.87,-r*1.2,0);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-r*.5,0);ctx.lineTo(r*.5,0);for(var k=-2;k<=2;k++){var x=k*r*.19;ctx.moveTo(x,-r*.17);ctx.lineTo(x,r*.17);}ctx.stroke();}else if(p.type===2){ctx.fillStyle='#f7f5eb';ctx.strokeStyle='#cbd5c8';ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#3a5144';ctx.beginPath();for(var k2=0;k2<5;k2++){var a2=k2*Math.PI*2/5-Math.PI/2;var x2=Math.cos(a2)*r*.42;var y2=Math.sin(a2)*r*.42;if(k2)ctx.lineTo(x2,y2);else ctx.moveTo(x2,y2);}ctx.closePath();ctx.fill();ctx.strokeStyle='#3a5144';for(var k3=0;k3<5;k3++){var a3=k3*Math.PI*2/5-Math.PI/2;ctx.beginPath();ctx.moveTo(Math.cos(a3)*r*.42,Math.sin(a3)*r*.42);ctx.lineTo(Math.cos(a3)*r*.82,Math.sin(a3)*r*.82);ctx.stroke();}}else{ctx.fillStyle='#cedb76';ctx.strokeStyle='#f7f6e8';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-r*.58,-r*.8);ctx.bezierCurveTo(r*.82,-r*.45,-r*.82,r*.45,r*.58,r*.8);ctx.moveTo(r*.58,-r*.8);ctx.bezierCurveTo(-r*.82,-r*.45,r*.82,r*.45,-r*.58,r*.8);ctx.stroke();}ctx.restore();}function hStar(r){ctx.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5;var rr=i%2===0?r:r*0.45;var x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.fill();}function hTree(sz){ctx.beginPath();ctx.moveTo(0,-sz);ctx.lineTo(sz*0.7,-sz*0.2);ctx.lineTo(sz*0.35,-sz*0.2);ctx.lineTo(sz*0.9,sz*0.5);ctx.lineTo(sz*0.25,sz*0.5);ctx.lineTo(sz*0.25,sz*0.95);ctx.lineTo(-sz*0.25,sz*0.95);ctx.lineTo(-sz*0.25,sz*0.5);ctx.lineTo(-sz*0.9,sz*0.5);ctx.lineTo(-sz*0.35,-sz*0.2);ctx.lineTo(-sz*0.7,-sz*0.2);ctx.closePath();ctx.fill();}function hFlake(r){ctx.strokeStyle='rgba(244,239,235,.95)';ctx.lineWidth=1;for(var i=0;i<6;i++){var a=i*Math.PI/3;var x=Math.cos(a)*r,y=Math.sin(a)*r;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x,y);ctx.stroke();var bx=Math.cos(a)*r*0.58,by=Math.sin(a)*r*0.58;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(a+0.55)*r*0.25,by+Math.sin(a+0.55)*r*0.25);ctx.moveTo(bx,by);ctx.lineTo(bx+Math.cos(a-0.55)*r*0.25,by+Math.sin(a-0.55)*r*0.25);ctx.stroke();}}function hCane(sz){ctx.save();ctx.lineWidth=Math.max(2,sz*0.45);ctx.lineCap='round';ctx.strokeStyle='#f4efeb';ctx.beginPath();ctx.moveTo(0,sz);ctx.lineTo(0,-sz*0.15);ctx.arc(-sz*0.35,-sz*0.15,sz*0.35,0,Math.PI,true);ctx.stroke();ctx.strokeStyle='#b33a3a';ctx.lineWidth=Math.max(1.1,sz*0.2);for(var i=0;i<5;i++){var sy=-sz*0.05+i*sz*0.26;ctx.beginPath();ctx.moveTo(-sz*0.22,sy-sz*0.12);ctx.lineTo(sz*0.22,sy+sz*0.12);ctx.stroke();}ctx.restore();}function hLeaf(sz){ctx.beginPath();ctx.moveTo(0,-sz);ctx.bezierCurveTo(sz*0.9,-sz*0.5,sz*0.7,sz*0.7,0,sz);ctx.bezierCurveTo(-sz*0.7,sz*0.7,-sz*0.9,-sz*0.5,0,-sz);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(0,-sz*0.9);ctx.lineTo(0,sz*0.9);ctx.moveTo(0,-sz*0.1);ctx.lineTo(sz*0.4,-sz*0.35);ctx.moveTo(0,sz*0.15);ctx.lineTo(-sz*0.35,sz*0.4);ctx.stroke();}function hPump(sz){ctx.fillStyle='#cf7a3b';for(var i=-2;i<=2;i++){ctx.beginPath();ctx.ellipse(i*sz*0.18,0,sz*0.42,sz*0.52,0,0,Math.PI*2);ctx.fill();}ctx.fillStyle='#6b7f4d';ctx.fillRect(-sz*0.08,-sz*0.72,sz*0.16,sz*0.28);}function hAcorn(sz){ctx.fillStyle='#8a5a35';ctx.beginPath();ctx.ellipse(0,sz*0.15,sz*0.45,sz*0.58,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#b08a5a';ctx.beginPath();ctx.arc(0,-sz*0.18,sz*0.42,Math.PI,0);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=0.8;ctx.beginPath();ctx.moveTo(0,-sz*0.75);ctx.lineTo(0,-sz*0.45);ctx.stroke();}function draw(p){if(MOTION==='twinkles'){var o=0.1+0.65*(0.5+0.5*Math.sin(p.phase));ctx.beginPath();ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);ctx.fillStyle='rgba(224,238,215,'+o+')';ctx.fill();return;}if(MOTION==='bubbles'){ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.strokeStyle='rgba(218,240,225,'+p.opacity+')';ctx.lineWidth=0.8;ctx.stroke();ctx.beginPath();ctx.arc(p.x-p.size*0.28,p.y-p.size*0.28,Math.max(0.6,p.size*0.13),0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,'+(p.opacity*0.55)+')';ctx.fill();return;}if(MOTION==='flowers'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=p.opacity*(0.8+0.2*Math.sin(p.phase));ctx.fillStyle=p.color;for(var j=0;j<5;j++){ctx.save();ctx.rotate(j*Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-p.size*0.62,p.size*0.39,p.size*0.64,0,0,Math.PI*2);ctx.fill();ctx.restore();}ctx.beginPath();ctx.arc(0,0,p.size*0.19,0,Math.PI*2);ctx.fillStyle='#e6d9ae';ctx.fill();ctx.restore();return;}if(MOTION==='cocktails'){var s=p.size,a=p.opacity;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation+Math.sin(p.phase)*0.1);ctx.lineWidth=0.9;ctx.strokeStyle='rgba(224,229,200,'+a+')';ctx.fillStyle='rgba(220,194,133,'+a+')';if(p.type<0.68){ctx.beginPath();ctx.arc(0,0,s,0,Math.PI*2);ctx.stroke();}else if(p.type<0.85){var r4=s*1.5;ctx.beginPath();ctx.moveTo(0,-r4);ctx.quadraticCurveTo(r4*.16,-r4*.16,r4,0);ctx.quadraticCurveTo(r4*.16,r4*.16,0,r4);ctx.quadraticCurveTo(-r4*.16,r4*.16,-r4,0);ctx.quadraticCurveTo(-r4*.16,-r4*.16,0,-r4);ctx.fill();}else{var r5=s*2;ctx.beginPath();ctx.moveTo(-r5,-r5*.65);ctx.lineTo(r5,-r5*.65);ctx.lineTo(0,r5*.2);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(0,r5*.2);ctx.lineTo(0,r5);ctx.moveTo(-r5*.45,r5);ctx.lineTo(r5*.45,r5);ctx.stroke();ctx.beginPath();ctx.moveTo(-r5*.7,-r5*.35);ctx.lineTo(r5*.7,-r5*.35);ctx.strokeStyle='rgba(215,183,124,'+(a*.8)+')';ctx.stroke();}ctx.restore();return;}if(MOTION==='sports'){ball(p);return;}if(MOTION==='ornaments'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=p.opacity;if(p.otype===0){ctx.fillStyle=['#d7c39b','#b33a3a','#a6b6a4'][Math.floor((p.x+p.y)%3)];ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,2,p.size,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.strokeStyle='rgba(230,230,230,.5)';ctx.moveTo(0,-p.size-4);ctx.lineTo(0,-p.size+1);ctx.stroke();ctx.beginPath();ctx.strokeStyle='rgba(215,195,155,.8)';ctx.arc(0,-p.size+1,2.2,Math.PI,0);ctx.stroke();}else if(p.otype===1){ctx.fillStyle='#e9dfb4';hStar(p.size);}else{ctx.fillStyle='#7f9b78';hTree(p.size);ctx.fillStyle='#e9dfb4';ctx.beginPath();ctx.arc(0,-p.size-1,1.6,0,Math.PI*2);ctx.fill();}ctx.restore();return;}if(MOTION==='snowfall'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=p.opacity;if(p.otype===0){hFlake(p.size);}else{hCane(p.size);}ctx.restore();return;}if(MOTION==='leaves'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=p.opacity;ctx.fillStyle=p.color;hLeaf(p.size);ctx.restore();return;}if(MOTION==='harvest'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rotation);ctx.globalAlpha=p.opacity;if(p.otype===0){hPump(p.size);}else if(p.otype===1){hAcorn(p.size);}else{ctx.fillStyle='#c96f3c';ctx.beginPath();ctx.moveTo(0,-p.size);ctx.bezierCurveTo(p.size*0.8,-p.size*0.5,p.size*0.6,p.size*0.7,0,p.size);ctx.bezierCurveTo(-p.size*0.6,p.size*0.7,-p.size*0.8,-p.size*0.5,0,-p.size);ctx.fill();}ctx.restore();return;}}function step(t){var dt=Math.min((t-(last||t))/16.67,3);last=t;ctx.clearRect(0,0,w,h);for(var i=0;i<ps.length;i++){var p=ps[i];if(MOTION==='twinkles'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.phase+=p.sp*dt;if(p.y<-3)p.y=h+3;if(p.x<-3)p.x=w+3;if(p.x>w+3)p.x=-3;}else{if(p.down){p.y+=p.speed*dt;}else{p.y-=p.speed*dt;}p.phase+=0.008*dt;p.x+=((p.drift||0)+Math.sin(p.phase)*0.07)*dt;if(p.spin)p.rotation+=p.spin*dt;if(p.down?(p.y>h+30):(p.y<-30)){ps[i]=mk(false);continue;}}draw(p);}requestAnimationFrame(step);}resize();window.addEventListener('resize',resize);if(!reduce)requestAnimationFrame(step);})();`;
  const motionJs=(isEvent&&PARTICLE.has(motion))?('<script>'+MOTIONJS_SRC.replace('__M__',jsJson(motion))+'</script>'):'';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(form.title||'Form')}</title><link rel="icon" href="${favData}">
<style>${isEvent?eventCss+(motion==='aurora'?AURORA_CSS:'')+EINFO_CSS:classicCss}</style></head><body>
${isEvent?'':`<div class="top">${who}</div>`}
${isEvent&&PARTICLE.has(motion)?'<canvas id="jmotion"></canvas>':''}
<div class="wrap">
  ${isEvent?(`${bigEmoji?`<div class="bigemoji">${bigEmoji}</div>`:''}<div class="brandline">${who}</div>`):''}
  ${isEvent&&evImg?('<img class="ecover" src="'+esc(evImg)+'" alt="">'):''}
  <h1>${esc(form.title||'Form')}</h1>
  ${form.description?`<p class="sub">${esc(form.description)}</p>`:''}
  ${einfoHtml}
  ${itinHtml}
  ${isEvent?'<div class="rsvpcount" id="rc"></div>':''}
  <div class="card">
    <form id="jf">${fieldHtml}${guestHtml}<button type="submit" id="sb">${isEvent?'RSVP':'Submit'}</button>${allowDecline?'<button type="button" id="dec" class="decl">I can’t make it</button>':''}<div class="err" id="err"></div></form>
    <div id="done" hidden><h2>${isEvent?'You’re in! 🎉':'Thank you!'}</h2><p style="opacity:.9">Your response was sent${agentName?(' to '+esc(agentName)):''}.</p></div>
    ${allowDecline?`<div id="declined" hidden style="text-align:center;padding:30px 10px"><h2 style="margin:0 0 6px">You’ll be missed!</h2><p style="opacity:.9">Thanks for letting us know. See you at the next event!</p></div>`:''}
  </div>
  <p class="tiny">Powered by Jade Real Estate</p>
</div>
<script>var SB=${jsJson(SB)},ANON=${jsJson(ANON)},FORM=${jsJson(meta)},FORMID=${jsJson(form.id)},AGENTID=${jsJson(form.agent_id)};</script>
<script>${submitJs}</script>
${allowDecline?'<script>'+DECLINE_JS+'</script>':''}
<script>(function(){var gc=document.getElementById('guestcount');var box=document.getElementById('guestnames');if(!gc||!box)return;gc.addEventListener('change',function(){var n=parseInt(gc.value,10)||0;var h='';for(var i=0;i<n;i++){h+='<input class="in gname" enterkeyhint="next" placeholder="Guest '+(i+1)+' name (optional)" style="margin-top:6px">';}box.innerHTML=h;box.style.display=n>0?'block':'none';});})();</script>
${motionJs}
<script>(function(){var el=document.getElementById('rc');if(!el)return;var n=0;function render(){if(n>0){el.innerHTML='<strong>'+n+'</strong> '+(n===1?'person has':'people have')+' RSVP\u2019d';}else{el.textContent='Be the first to RSVP';}}window.jfBump=function(){n++;render();};fetch(SB+'/rest/v1/rpc/form_rsvp_count',{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_form:FORMID})}).then(function(r){return r.json();}).then(function(c){n=(typeof c==='number')?c:0;render();}).catch(function(){});})();</script>
</body></html>`;
}
async function handleForm(parts){
  const id=(parts[1]||'').toLowerCase();
  if(!/^[0-9a-f-]{36}$/.test(id)) return notFound();
  let form=null;
  try{
    const r=await fetch(`${SB}/rest/v1/rpc/get_public_form`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_id:id})});
    const rows=await r.json(); form=Array.isArray(rows)?rows[0]:null;
  }catch(e){}
  if(!form) return htmlResp(formUnavailablePage(),200);
  let agentName='',brand={};
  try{
    const pr=await fetch(`${SB}/rest/v1/rpc/agent_brand_card`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_id:form.agent_id})});
    const pb=await pr.json(); if(pb&&typeof pb==='object'&&!Array.isArray(pb)){ agentName=pb.fullName||''; brand=pb; }
  }catch(e){}
  return htmlResp(renderFormPage(form,agentName,brand),200);
}

async function handlePortalSite(parts, request){
  const slug=decodeURIComponent(parts[1]||'').toLowerCase();
  if(!slug) return notFound();
  const enc=encodeURIComponent(slug);
  try{
    const r=await fetch(`${SB}/rest/v1/portal_sites?slug=eq.${enc}&status=eq.published&select=html,is_public&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+ANON}});
    const rows=await r.json(); const row=Array.isArray(rows)?rows[0]:null;
    if(row&&row.html) return new Response(row.html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
  }catch(e){}
  const tok=getCookie(request,'sb_at'); const user=tok?await getUser(tok):null;
  if(!user) return authResp(!!getCookie(request,'sb_rt'));
  try{
    const r=await fetch(`${SB}/rest/v1/portal_sites?slug=eq.${enc}&status=eq.published&select=html&limit=1`,{headers:{apikey:ANON,Authorization:'Bearer '+tok}});
    const rows=await r.json(); const row=Array.isArray(rows)?rows[0]:null;
    if(row&&row.html) return new Response(row.html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
  }catch(e){}
  return notFound();
}

// ===== Public custom page (no login) — a custom hub page toggled public =====
async function fetchPublicPage(clientSlug, slug){
  try{
    const r=await fetch(`${SB}/rest/v1/rpc/get_public_client_page`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_client_slug:clientSlug,p_slug:slug})});
    const rows=await r.json(); const row=Array.isArray(rows)?rows[0]:((rows&&rows.content)?rows:null);
    return (row&&row.content)?row:null;
  }catch(e){ return null; }
}
function renderPublicPage(row, brand){
  brand=brand||{}; const c=row.content||{};
  const primary=/^#[0-9a-fA-F]{6}$/.test(brand.primaryColor||'')?brand.primaryColor:'#335143';
  const accent=/^#[0-9a-fA-F]{6}$/.test(brand.accentColor||'')?brand.accentColor:'#b08d57';
  const title=esc(c.headline||c.tabLabel||'Jade Real Estate');
  const body='<div>'+pageSection({page_type:'custom',content:c}).replace(/^<div data-sec="[^"]*" hidden>/,'').replace(/<\/div>\s*$/,'')+'</div>';
  const biz=esc(brand.business||brand.fullName||'Jade Real Estate');
  const css='*{box-sizing:border-box}html,body{margin:0}body{font-family:Montserrat,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#15201a;background:#f2efeb;line-height:1.55}'
    +'.wrap{max-width:720px;margin:0 auto;padding:30px 18px 70px}'
    +'.top{text-align:center;margin-bottom:8px}.top .lg{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:22px;color:'+primary+'}'
    +'h1{font-family:Georgia,serif;font-size:28px;margin:14px 0 2px;color:#15201a;font-weight:700}'
    +'.sub{color:#546751;font-size:16px;margin:0 0 6px}'
    +'.card{background:#fff;border:1px solid #e3e7e0;border-radius:16px;padding:18px 20px;margin-top:16px}'
    +'.klabel{font-size:11px;text-transform:uppercase;letter-spacing:.12em;color:#78837a;font-weight:700}'
    +'.acc{background:#fff;border:1px solid #e3e7e0;border-radius:14px;margin-top:12px;overflow:hidden}'
    +'.acc .h{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:15px 18px;cursor:pointer;font-weight:700;font-size:16px}'
    +'.acc .h .c{color:'+primary+';font-size:20px;font-weight:400;transition:transform .15s}.acc .h.open .c{transform:rotate(45deg)}'
    +'.acc .b{padding:0 18px 16px;font-size:15px;color:#2f3b33}'
    +'.prop{border-top:1px solid #eef0ec;padding:12px 0}.prop:first-child{border-top:0}.addr{font-weight:700}'
    +'.tl{margin-top:4px}.tlrow{display:flex;gap:10px;padding:6px 0}.tldot{width:9px;height:9px;border-radius:50%;background:'+accent+';margin-top:6px;flex:none}.tlmeta{font-weight:600;font-size:13px;color:#546751}'
    +'.row{display:flex;align-items:center;gap:8px}.pill{display:inline-block;background:'+primary+'14;color:'+primary+';border-radius:999px;padding:4px 11px;font-size:13px;font-weight:600;margin:3px 4px 0 0}'
    +'.why{color:#78837a;font-size:14px}.sub{margin-top:2px}'
    +'.btn{display:inline-block;background:'+primary+';color:#fff;text-decoration:none;font-weight:700;border-radius:10px;padding:11px 18px;font-size:15px;border:0;cursor:pointer}.btn.small{padding:8px 13px;font-size:13.5px}.btn.ghost{background:#fff;color:'+primary+';border:1px solid #d9ded6}'
    +'a{color:'+primary+'}.foot{text-align:center;color:#8a9186;font-size:12px;margin-top:28px}'
    +'.stepcard .bar,.bar{height:7px;background:#eef0ec;border-radius:999px;overflow:hidden;margin:8px 0}.stepfill{display:block;height:100%;background:'+primary+'}'
    +'.chk{display:flex;gap:8px;align-items:center;width:100%;text-align:left;background:#fff;border:0;border-top:1px solid #eef0ec;padding:10px 0;font-size:15px;color:#15201a}.chk .m{color:'+primary+'}';
  const accjs='<script>document.addEventListener("click",function(e){var h=e.target.closest&&e.target.closest("[data-acc]");if(h){var b=h.nextElementSibling;if(b)b.hidden=!b.hidden;h.classList.toggle("open");}});<\/script>';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    +'<title>'+title+' · Jade Real Estate</title>'
    +'<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">'
    +'<style>'+css+'</style></head><body><div class="wrap"><div class="top"><div class="lg">Jade</div></div>'
    +body
    +'<div class="foot">'+biz+' · Jade Real Estate</div></div>'+accjs+'</body></html>';
}

// ===== Landing pages (lead magnets) — public, served at /g/<slug> =====
async function fetchLanding(slug){
  try{
    const r=await fetch(`${SB}/rest/v1/rpc/get_landing_page`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_slug:slug})});
    const rows=await r.json(); return Array.isArray(rows)?(rows[0]||null):((rows&&rows.agent_id)?rows:null);
  }catch(e){ return null; }
}
async function fetchAgentCard(agentId){
  try{
    const r=await fetch(`${SB}/rest/v1/rpc/agent_brand_card`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_id:agentId})});
    const b=await r.json(); const brand=(b&&typeof b==='object'&&!Array.isArray(b))?b:{}; return {name:brand.fullName||'',brand};
  }catch(e){ return {name:'',brand:{}}; }
}
async function fetchResources(ids){
  if(!ids.length) return {};
  try{
    const r=await fetch(`${SB}/rest/v1/rpc/get_agent_resources`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_ids:ids})});
    const rows=await r.json(); const m={}; (Array.isArray(rows)?rows:[]).forEach(x=>{m[x.id]=x;}); return m;
  }catch(e){ return {}; }
}
// Resolve any guide that references a library resource to that resource's CURRENT
// file, so replacing a resource never breaks a published page's link.
async function resolveGuideResources(data){
  try{
    const guides=Array.isArray(data.guides)?data.guides:[];
    const ids=guides.map(g=>g&&g.resourceId).filter(Boolean);
    if(!ids.length) return data;
    const m=await fetchResources(ids);
    const ng=guides.map(g=>{ const r=g&&g.resourceId&&m[g.resourceId]; if(!r) return g; return Object.assign({},g,{ url:r.url||g.url, filename:r.filename||g.filename, coverUrl:r.cover_url||g.coverUrl, label:g.label||r.title, bullets:(Array.isArray(g.bullets)&&g.bullets.filter(Boolean).length)?g.bullets:(Array.isArray(r.learn)?r.learn:g.bullets) }); });
    return Object.assign({},data,{guides:ng});
  }catch(e){ return data; }
}
async function handleLanding(parts){
  const slug=decodeURIComponent(parts[1]||'').toLowerCase();
  if(!slug) return notFound();
  const page=await fetchLanding(slug);
  if(!page) return notFound();
  if(page.data) page.data=await resolveGuideResources(page.data);
  const ag=await fetchAgentCard(page.agent_id);
  return htmlResp(renderLanding(slug,page,ag),200);
}
const LANDING_SECTIONS=['card','services','about','testimonials','faqs','next','links'];
function landingSectionOrder(d){
  const saved=(d&&Array.isArray(d.sectionOrder))?d.sectionOrder.filter(k=>LANDING_SECTIONS.includes(k)):[];
  const out=[...new Set(saved)];
  LANDING_SECTIONS.forEach(k=>{ if(!out.includes(k)) out.push(k); });
  return out;
}
function renderLanding(slug,page,ag){
  const d=page.data||{}; const g=d.guide||{}; const brand=ag.brand||{};
  const mode=(d.brandMode==='agent')?'agent':'jade';
  const layout=['classic','editorial','split'].includes(d.layout)?d.layout:'classic';
  // palette
  const agentPrimary=/^#[0-9a-fA-F]{6}$/.test(brand.primaryColor||'')?brand.primaryColor:'#335143';
  const agentAccent=/^#[0-9a-fA-F]{6}$/.test(brand.accentColor||'')?brand.accentColor:agentPrimary;
  const jadeAccent=/^#[0-9a-fA-F]{6}$/.test(d.accent||'')?d.accent:'#335143';
  const cw=(mode==='agent'&&d.colorway&&/^#[0-9a-fA-F]{6}$/.test(d.colorway.bg||''))?d.colorway:null;
  const bg = mode==='agent' ? (cw?cw.bg:agentPrimary) : '#2c4a3b';
  const btn = mode==='agent' ? (cw&&/^#[0-9a-fA-F]{6}$/.test(cw.btn||'')?cw.btn:agentAccent) : '#335143';
  const chip = mode==='agent' ? (cw?((/^#[0-9a-fA-F]{6}$/.test(cw.chip||'')?cw.chip:cw.btn)||agentAccent):agentAccent) : '#b08d57';
  // identity
  const displayName=esc(d.displayName||brand.displayName||brand.name||ag.name||'Jade Real Estate');
  const title=esc(d.title||brand.title||'REALTOR®');
  const tagline=esc(d.tagline||brand.tagline||'');
  const avatar=d.avatarUrl||brand.headshotUrl||brand.photo||'';
  const logo=mode==='agent'?(brand.logoUrl||(brand.logos&&(brand.logos.horizontal||brand.logos.square))||''):'';
  // links
  const links=(Array.isArray(d.links)?d.links:[]).filter(l=>l&&l.label&&l.url).slice(0,20);
  const linkHtml=links.map(l=>`<a class="lk" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
  // social
  const soc=[];
  const ig=brand.instagram||d.instagram, fb=brand.facebook||d.facebook, web=brand.website||d.website;
  if(ig) soc.push(`<a href="${esc(/^https?:/.test(ig)?ig:'https://instagram.com/'+String(ig).replace(/^@/,''))}" target="_blank" rel="noopener" aria-label="Instagram">IG</a>`);
  if(fb) soc.push(`<a href="${esc(/^https?:/.test(fb)?fb:'https://facebook.com/'+fb)}" target="_blank" rel="noopener" aria-label="Facebook">FB</a>`);
  if(web) soc.push(`<a href="${esc(/^https?:/.test(web)?web:'https://'+web)}" target="_blank" rel="noopener" aria-label="Website">WEB</a>`);
  const socHtml=soc.length?`<div class="soc">${soc.join('')}</div>`:'';
  // featured guide
  const hasGuide=!!(g.url);
  const action=d.action||'guide';
  const bookingUrl=(/^https?:\/\//i.test(d.bookingUrl||'')?d.bookingUrl:(d.bookingUrl?('https://'+d.bookingUrl):''));
  const guideLabel=esc(g.label||d.guideHeadline||'My free guide');
  const bullets=(Array.isArray(d.guideBullets)?d.guideBullets:[]).filter(Boolean).slice(0,4);
  const cta=esc(d.ctaText||'Get the guide');
  const capture='https://agentapp.jaderealestate.com/api/lead-capture';
  const reassureDefault="You won\u2019t get any automated messages from me \u2014 I\u2019ll only reach out personally, to hear your thoughts or answer a question.";
  const reassureTxt=(typeof d.reassure==='string')?d.reassure:reassureDefault;
  const reassureHtml=reassureTxt?`<div class="pnote">${esc(reassureTxt)}</div>`:'';
  const showForm=hasGuide||action!=='guide'||!!(d.ctaText||d.guideHeadline);
  const chipLabel=action==='homes'?'Get homes':action==='tour'?'Book a tour':(hasGuide?'Free guide':'Get the guide');
  const formHeadline=esc(d.guideHeadline||(hasGuide?(g.label||'Grab my free guide'):(d.ctaText||'Request a consultation')));
  const guides=(Array.isArray(d.guides)&&d.guides.length)?d.guides.filter(x=>x&&x.url):(g.url?[{id:'g0',label:g.label||d.guideHeadline||'Guide',url:g.url,filename:g.filename}]:[]);
  const isMain=d.kind==='agent';
  const guideMode=(action==='guide'||isMain)&&guides.length>0;
  const single=guides.length===1;
  const guideItems=guides.map(gd=>{const gb=(Array.isArray(gd.bullets)?gd.bullets:[]).filter(Boolean).slice(0,6);return `<div class="gitem">${single?'':`<div class="gititle">${esc(gd.label||'Guide')}</div>`}${gb.length?`<ul class="gb">${gb.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}<button type="button" class="gbtn" data-gid="${esc(gd.id||'')}" data-url="${esc(gd.url||'')}" data-label="${esc(gd.label||'guide')}">${single?cta:('Get '+esc(gd.label||'it'))}</button></div>`;}).join('');
  const guideCard=`
    <div class="card" id="box">
      <div class="gtag">${guides.length>1?'Free guides':'Free guide'}</div>
      ${d.guideHeadline?`<div class="gh">${esc(d.guideHeadline)}</div>`:(single&&guides[0]?`<div class="gh">${esc(guides[0].label||'Grab my free guide')}</div>`:'')}
      <form id="lf" autocomplete="on">
        <div class="hp"><input tabindex="-1" autocomplete="off" name="website" id="website"></div>
        <input id="nm" name="name" placeholder="Full name" required autocomplete="name">
        <input id="em" name="email" type="email" placeholder="Email" required autocomplete="email">
        <input id="ph" name="phone" type="tel" placeholder="Phone (optional)" autocomplete="tel">
        ${guides.length>1?`<div class="ghint">Enter your info once, then grab any guide below.</div>`:''}
        <div class="gitems">${guideItems}</div>
        <div class="err" id="err"></div>
      </form>${reassureHtml}
    </div>`;
  let captureCard=guideMode?guideCard:(showForm?`
    <div class="card" id="box">
      <div class="gtag">${chipLabel}</div>
      <div class="gh">${formHeadline}</div>
      ${bullets.length?`<ul class="gb">${bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}
      <form id="lf" autocomplete="on">
        <div class="hp"><input tabindex="-1" autocomplete="off" name="website" id="website"></div>
        <input id="nm" name="name" placeholder="Full name" required autocomplete="name">
        <input id="em" name="email" type="email" placeholder="Email" required autocomplete="email">
        <input id="ph" name="phone" type="tel" placeholder="Phone (optional)" autocomplete="tel">
        ${action==='homes'?`<textarea id="msg" name="message" rows="2" placeholder="Anything specific you\u2019re looking for? (optional)" style="resize:vertical;font-family:inherit"></textarea>`:''}
        <button type="submit" id="sb">${cta}</button>
        <div class="err" id="err"></div>
      </form>${reassureHtml}
      ${(action==='tour'&&bookingUrl)?`<a class="lk" style="margin-top:10px;background:var(--btn);border:0;color:#fff" href="${esc(bookingUrl)}" target="_blank" rel="noopener">Book a time now</a>`:''}
    </div>`:'');
  const instant=d.deliver==='instant'&&guideMode;
  const instantCard=`
    <div class="card" id="box">
      <div class="gtag">${guides.length>1?'Free guides':'Free guide'}</div>
      ${d.guideHeadline?`<div class="gh">${esc(d.guideHeadline)}</div>`:(single&&guides[0]?`<div class="gh">${esc(guides[0].label||'Grab my free guide')}</div>`:'')}
      <div class="gitems">${guides.map(gd=>{const gb=(Array.isArray(gd.bullets)?gd.bullets:[]).filter(Boolean).slice(0,6);return `<div class="gitem">${single?'':`<div class="gititle">${esc(gd.label||'Guide')}</div>`}${gb.length?`<ul class="gb">${gb.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}<a class="gbtn" href="${esc(gd.url||'')}" target="_blank" rel="noopener" download>${single?cta:('Download '+esc(gd.label||'it'))}</a></div>`;}).join('')}</div>
    </div>`;
  if(instant) captureCard=instantCard;
  if(isMain&&guides.length===0){ captureCard = bookingUrl ? `<div class="card" id="box"><div class="gtag">Work with me</div><div class="gh">${esc(d.ctaText||d.guideHeadline||'Let\u2019s talk about your move')}</div><a class="gbtn" href="${esc(bookingUrl)}" target="_blank" rel="noopener">${esc(d.ctaText||'Book a time')}</a></div>` : captureCard; }
  const nextStepTxt=esc(d.nextStep||'');
  const aboutHtml=d.about?`<div class="sec"><div class="sect">About ${displayName}</div><p>${esc(d.about)}</p></div>`:'';
  const testiArr=(Array.isArray(d.testimonials)?d.testimonials:[]).filter(t=>t&&t.quote);
  const testiHtml=testiArr.length?`<div class="sec"><div class="sect">What clients say</div>${testiArr.map(t=>`<blockquote class="tq">&ldquo;${esc(t.quote)}&rdquo;${t.name?`<cite>&mdash; ${esc(t.name)}</cite>`:''}</blockquote>`).join('')}</div>`:'';
  const faqArr=(Array.isArray(d.faqs)?d.faqs:[]).filter(f=>f&&f.q);
  const faqHtml=faqArr.length?`<div class="sec"><div class="sect">FAQs</div>${faqArr.map(f=>`<div class="faq"><div class="fq">${esc(f.q)}</div>${f.a?`<div class="fa">${esc(f.a)}</div>`:''}</div>`).join('')}</div>`:'';
  const nextHtml=nextStepTxt?`<div class="sec nextstep"><div class="nx">${nextStepTxt}</div>${bookingUrl?`<a class="nxbtn" href="${esc(bookingUrl)}" target="_blank" rel="noopener">${nextStepTxt}</a>`:''}</div>`:'';
  const svcArr=(Array.isArray(d.services)?d.services:[]).filter(x=>x&&x.title);
  const servicesHtml=svcArr.length?`<div class="sec"><div class="sect">How I can help</div>${svcArr.map(x=>`<div class="faq"><div class="fq">${esc(x.title)}</div>${x.desc?`<div class="fa">${esc(x.desc)}</div>`:''}${secURL(x.url)?`<div style="margin-top:4px"><a class="lk" style="display:inline-block;width:auto;padding:6px 12px" href="${esc(secURL(x.url))}" target="_blank" rel="noopener">Learn more</a></div>`:''}</div>`).join('')}</div>`:'';
  const bookHtml=(isMain&&bookingUrl&&guides.length>0&&!nextStepTxt)?`<div class="sec nextstep"><div class="nx">Ready when you are</div><a class="nxbtn" href="${esc(bookingUrl)}" target="_blank" rel="noopener">Book a time</a></div>`:'';
  // Section order: agents can reorder these blocks in the editor (d.sectionOrder).
  // No saved order = the original fixed order, so older pages render exactly as before.
  const linksBlock=linkHtml?`<div class="links">${linkHtml}</div>`:'';
  const blocks={card:captureCard,services:servicesHtml,about:aboutHtml,testimonials:testiHtml,faqs:faqHtml,next:nextHtml+bookHtml,links:linksBlock};
  const order=landingSectionOrder(d);
  const customOrder=order.join()!==LANDING_SECTIONS.join();
  const firstFilled=order.find(k=>blocks[k]);
  if(customOrder&&firstFilled==='links') blocks.links=`<div class="links lfirst">${linkHtml}</div>`;
  const bodyBlocks=order.map(k=>blocks[k]||'').join('');
  const avatarHtml=avatar?`<img class="av" src="${esc(avatar)}" alt="">`:`<div class="av ph">${esc((displayName||'J').slice(0,1))}</div>`;
  const _ti=d.topImage||'both'; const _showLogo=(_ti==='both'||_ti==='logo')&&logo; const _showAv=(_ti==='both'||_ti==='headshot')&&avatar; const headImgs=((_showLogo?`<img class="logo" src="${esc(logo)}" alt="">`:'')+(_showAv?`<img class="av" src="${esc(avatar)}" alt="">`:''))||avatarHtml;
  const footer=mode==='agent'?esc(brand.business||displayName):'Jade Real Estate';
  const beacon=`<script>(function(){try{var SLUG=${jsJson(slug)},EP='https://agentapp.jaderealestate.com/api/landing-ingest';var q=new URLSearchParams(location.search);var vid;try{vid=sessionStorage.getItem('jlv_'+SLUG);}catch(e){}if(!vid){vid=Date.now().toString(36)+Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('jlv_'+SLUG,vid);}catch(e){}}var start=Date.now();var base={visit_id:vid,slug:SLUG,path:location.pathname,referrer:document.referrer||'',device:(window.matchMedia&&window.matchMedia('(max-width:640px)').matches)?'mobile':'desktop',utm_source:q.get('utm_source')||'',utm_medium:q.get('utm_medium')||'',utm_campaign:q.get('utm_campaign')||''};function send(extra){try{var b=JSON.stringify(Object.assign({},base,extra||{}));if(navigator.sendBeacon){navigator.sendBeacon(EP,new Blob([b],{type:'application/json'}));}else{fetch(EP,{method:'POST',headers:{'Content-Type':'application/json'},body:b,keepalive:true}).catch(function(){});}}catch(e){}}send({duration_ms:0});function finish(){send({duration_ms:Date.now()-start});}document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')finish();});window.addEventListener('pagehide',finish);}catch(e){}})();<\/script>`;
  const body=`<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2064%2064%27%3E%3Crect%20width%3D%2764%27%20height%3D%2764%27%20fill%3D%27%23335143%27%2F%3E%3Ctext%20x%3D%2750%%27%20y%3D%2753%%27%20dominant-baseline%3D%27central%27%20text-anchor%3D%27middle%27%20font-family%3D%27Georgia%2C%26quot%3BTimes%20New%20Roman%26quot%3B%2Cserif%27%20font-style%3D%27italic%27%20font-size%3D%2746%27%20font-weight%3D%27400%27%20fill%3D%27%23f2efeb%27%3EJ%3C%2Ftext%3E%3C%2Fsvg%3E"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${displayName} · ${page.title?esc(page.title):'Jade Real Estate'}</title>
<style>
:root{--bg:${bg};--btn:${btn};--chip:${chip}}
*{box-sizing:border-box}html,body{margin:0}
body{font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;background:var(--bg);color:#fff;min-height:100vh;padding:40px 18px 60px}
.col{max-width:480px;margin:0 auto}
.prof{text-align:center}
.av{width:104px;height:104px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,.35);margin:0 auto 14px;display:block}
.av.ph{display:grid;place-items:center;background:rgba(255,255,255,.18);font-size:40px;font-weight:800}
.logo{max-height:48px;margin:0 auto 14px;display:block}
h1{font-size:25px;margin:0;font-weight:800;letter-spacing:-.01em}
.ttl{font-size:13px;opacity:.82;margin-top:3px;text-transform:uppercase;letter-spacing:.08em}
.tag{font-size:15px;opacity:.95;margin:12px auto 0;max-width:30em;line-height:1.5}
.soc{display:flex;gap:10px;justify-content:center;margin-top:16px}
.soc a{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center;color:#fff;text-decoration:none;font-size:11px;font-weight:800;letter-spacing:.03em}
.soc a:hover{background:rgba(255,255,255,.28)}
.card{background:#fff;color:#15201a;border-radius:18px;padding:22px;margin:24px 0;box-shadow:0 18px 44px rgba(0,0,0,.22)}
.gtag{display:inline-block;background:var(--chip);color:#fff;font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:4px 10px;border-radius:999px}
.gh{font-size:20px;font-weight:800;margin:10px 0 2px;line-height:1.15}
.gb{list-style:none;padding:0;margin:10px 0 2px;display:grid;gap:7px}
.gb li{position:relative;padding-left:22px;font-size:14px;color:#3a4a3f}
.gb li:before{content:"✓";position:absolute;left:0;color:var(--btn);font-weight:800}
form{margin-top:14px;display:grid;gap:9px}
input{width:100%;padding:12px;border:1px solid #d9ded6;border-radius:10px;font-size:15px;color:#15201a;background:#fff}
input:focus{outline:none;border-color:var(--btn)}
.hp{position:absolute;left:-9999px;height:1px;width:1px;overflow:hidden}
button{background:var(--btn);color:#fff;border:0;border-radius:10px;padding:13px;font-size:15px;font-weight:800;cursor:pointer}
button:disabled{opacity:.6}
.gbtns{display:grid;gap:8px;margin-top:4px}
.gbtn{background:var(--btn);color:#fff;border:0;border-radius:10px;padding:13px;font-size:15px;font-weight:800;cursor:pointer;width:100%}
.gbtn:disabled{opacity:.7}
.gbtn.got{background:#5c6b5a}
.gitems{display:grid;gap:0;margin-top:6px}
.gitem{border-top:1px solid #eef0ec;padding-top:14px;margin-top:14px}
.gitem:first-child{border-top:0;padding-top:0;margin-top:4px}
.gititle{font-weight:800;font-size:15px;margin:0 0 2px}
.gitem .gb{margin:6px 0 10px}
.ghint{font-size:12px;color:#55624f;margin-top:2px}
.pnote{font-size:12px;color:#7a8178;margin-top:11px;line-height:1.45;text-align:center}
.err{font-size:12px;color:#b3261e;min-height:1px}
.lk{display:block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);color:#fff;text-decoration:none;text-align:center;padding:15px;border-radius:12px;font-weight:700;font-size:15.5px;margin-bottom:12px;transition:transform .06s,background .15s}
.lk:hover{background:rgba(255,255,255,.24);transform:translateY(-1px)}
.foot{text-align:center;opacity:.7;font-size:12px;margin-top:26px}
.foot .lg{font-family:Georgia,serif;font-style:italic;font-size:17px}
.done{text-align:center}
.done .b{font-size:19px;font-weight:800;margin:6px 0}
.sec{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:16px 18px;margin:16px 0;text-align:left}
.sect{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.8;margin-bottom:8px}
.sec p{margin:0;font-size:14.5px;line-height:1.55;opacity:.95}
.tq{margin:0 0 12px;font-size:14.5px;line-height:1.5;font-style:italic;opacity:.96}
.tq:last-child{margin-bottom:0}
.tq cite{display:block;font-style:normal;font-size:12.5px;opacity:.75;margin-top:4px}
.faq{margin-bottom:12px}.faq:last-child{margin-bottom:0}
.fq{font-weight:700;font-size:14.5px;margin-bottom:3px}
.fa{font-size:13.5px;opacity:.9;line-height:1.5}
.nextstep{text-align:center}
.links.lfirst{margin-top:22px}
.nx{font-size:15px;font-weight:700;margin-bottom:10px}
.nxbtn{display:inline-block;background:var(--btn);color:#fff;text-decoration:none;font-weight:800;padding:12px 22px;border-radius:10px}
/* layout: editorial */
.lay-editorial .col{max-width:600px}
.lay-editorial .prof{text-align:left}
.lay-editorial .av{margin:0 0 14px}
.lay-editorial .logo{margin:0 0 14px}
.lay-editorial h1{font-family:Georgia,'Times New Roman',serif;font-weight:700;font-size:42px;line-height:1.03;margin-top:8px;letter-spacing:-.01em}
.lay-editorial .ttl{margin-top:10px}
.lay-editorial .tag{margin:14px 0 0;font-size:17px;max-width:34em}
.lay-editorial .soc{justify-content:flex-start}
.lay-editorial .card{border-radius:4px}
.lay-editorial .gh{font-family:Georgia,'Times New Roman',serif;font-weight:700}
.lay-editorial .sect{font-family:Georgia,serif;text-transform:none;letter-spacing:0;font-size:16px;opacity:.95}
/* layout: split */
.lay-split .rightcol{display:contents}
@media(min-width:880px){
 .lay-split .col{max-width:980px;display:grid;grid-template-columns:.92fr 1.08fr;gap:44px;align-items:start}
 .lay-split .rightcol{display:block;grid-column:2;grid-row:1}
 .lay-split .prof{grid-column:1;grid-row:1;position:sticky;top:40px;text-align:left}
 .lay-split .prof .av,.lay-split .prof .logo{margin-left:0}
 .lay-split .soc{justify-content:flex-start}
 .lay-split .foot{grid-column:1 / -1}
 .lay-split .card{margin-top:0}
}
</style></head><body class="lay-${layout}"><div class="col">
  <div class="prof">
    ${headImgs}
    <h1>${displayName}</h1>
    ${title?`<div class="ttl">${title}</div>`:''}
    ${tagline?`<div class="tag">${tagline}</div>`:''}
    ${socHtml}
  </div>
  ${layout==='split'?`<div class="rightcol">${bodyBlocks}</div>`:bodyBlocks}
  <div class="foot"><span class="lg">Jade</span> · ${footer}</div>
</div>
${(showForm&&!guideMode)?`<script>
(function(){
  var f=document.getElementById('lf'),sb=document.getElementById('sb'),err=document.getElementById('err'),box=document.getElementById('box');
  if(!f)return;
  var GUIDE=${jsJson(g.url||'')},SLUG=${jsJson(slug)},LABEL=${jsJson(g.label||d.guideHeadline||'your guide')},CTA=${jsJson(cta)},AGENT=${jsJson(ag.name||brand.name||brand.displayName||'your agent')},CONFIRM=${jsJson(d.confirmMsg||'')},ACTION=${jsJson(action)},AREA=${jsJson(d.area||'')};
  f.addEventListener('submit',function(e){
    e.preventDefault();err.textContent='';
    var name=f.name.value.trim(),email=f.email.value.trim(),phone=f.phone.value.trim(),website=document.getElementById('website').value;
    if(!email||email.indexOf('@')<0){err.textContent='Please enter a valid email.';return;}
    sb.disabled=true;sb.textContent='Sending…';
    fetch(${jsJson(capture)},{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG,name:name,email:email,phone:phone,website:website,action:ACTION,area:AREA,message:(document.getElementById('msg')?document.getElementById('msg').value.trim():'')})})
      .then(function(r){return r.json().catch(function(){return{ok:false};});})
      .then(function(j){
        if(!j.ok){sb.disabled=false;sb.textContent=CTA;err.textContent=(j&&j.error)||'Something went wrong — try again.';return;}
        var url=j.guideUrl||GUIDE;
        var em=email.replace(/[<>&]/g,'');
        var msg=url?('We emailed <strong>'+em+'</strong> your copy of '+LABEL.replace(/[<>&]/g,'')+'. Your download should start now.'):(CONFIRM?CONFIRM.replace(/[<>&]/g,''):('Thanks — we got your info and '+AGENT.replace(/[<>&]/g,'')+' will reach out to '+em+' shortly.'));
        box.innerHTML='<div class="done"><div style="font-size:30px">✓</div><div class="b">You’re all set!</div><p style="color:#55624f;font-size:14px">'+msg+'</p>'+(url?'<p style="margin-top:10px"><a href="'+url+'" download style="color:'+getComputedStyle(document.documentElement).getPropertyValue('--btn')+';font-weight:800">Download again</a></p>':'')+'</div>';
        if(url){try{var a=document.createElement('a');a.href=url;a.download='';a.target='_blank';document.body.appendChild(a);a.click();a.remove();}catch(e){}}
      })
      .catch(function(){sb.disabled=false;sb.textContent=CTA;err.textContent='Network error — try again.';});
  });
})();
</script>`:''}
${guideMode?`<script>
(function(){
  var f=document.getElementById('lf'),err=document.getElementById('err');
  if(!f)return;
  var SLUG=${jsJson(slug)},CAP=${jsJson(capture)};
  var btns=f.querySelectorAll('.gbtn');
  for(var i=0;i<btns.length;i++){(function(b){
    b.addEventListener('click',function(){
      err.style.color='';err.textContent='';
      var name=f.name.value.trim(),email=f.email.value.trim(),phone=f.phone.value.trim(),website=document.getElementById('website').value;
      if(!name){err.textContent='Please enter your name.';return;}
      if(!email||email.indexOf('@')<0){err.textContent='Please enter a valid email.';return;}
      var gid=b.getAttribute('data-gid'),url=b.getAttribute('data-url'),label=b.getAttribute('data-label')||'guide';
      b.disabled=true;var orig=b.textContent;b.textContent='Sending\u2026';
      fetch(CAP,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG,name:name,email:email,phone:phone,website:website,action:'guide',guideId:gid})})
        .then(function(r){return r.json().catch(function(){return{ok:false};});})
        .then(function(j){
          if(!j.ok){b.disabled=false;b.textContent=orig;err.textContent=(j&&j.error)||'Something went wrong \u2014 try again.';return;}
          var dl=j.guideUrl||url;
          b.textContent='\u2713 '+label;b.classList.add('got');
          if(dl){try{var a=document.createElement('a');a.href=dl;a.download='';a.target='_blank';document.body.appendChild(a);a.click();a.remove();}catch(e){}}
          err.style.color='#335143';err.textContent='Emailed to '+email.replace(/[<>&]/g,'')+(btns.length>1?'. Grab another if you like.':'.');
        })
        .catch(function(){b.disabled=false;b.textContent=orig;err.textContent='Network error \u2014 try again.';});
    });
  })(btns[i]);}
})();
</script>`:''}
${beacon}
</body></html>`;
  return body;
}

// ===== Agent websites + link-in-bio — public, served at /w/<slug> and /l/<slug> =====
// JSON for use inside an inline <script>. JSON.stringify alone leaves "</script>" intact, so a value
// containing it would end the script block and the rest would be read as page markup.
function jsJson(v){ const s=JSON.stringify(v); return s===undefined?'undefined':s.replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029'); }
// Brand colours are written into a <style> block, so accept only real colour values
// (hex, a plain colour name, or rgb()/hsl() made of numbers); anything else falls back.
function asColor(v, d){ v=String(v==null?'':v).trim(); return (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)||/^[a-z]{3,24}$/i.test(v)||/^(?:rgb|hsl)a?\([0-9.,%\s\/]{1,40}\)$/i.test(v))?v:d; }
function asColors(b){ b=b||{}; return { p:asColor(b.primaryColor,'#335143'), s:asColor(b.secondaryColor,'#546751'), a:asColor(b.accentColor,'#a6b6a4'), ink:'#15201a', cream:'#f2efeb' }; }
function asMono(name, color){
  const init=String(name||'').trim().replace(/[^A-Za-z ]/g,'').split(/\s+/).filter(Boolean).map(function(w){return w[0];}).slice(0,2).join('').toUpperCase()||'J';
  const bg=/^#[0-9a-fA-F]{6}$/.test(color||'')?color:'#335143';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="'+bg+'"/><text x="50%" y="55%" dominant-baseline="central" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="400" font-size="'+(init.length>1?30:42)+'" fill="#f2efeb">'+init+'</text></svg>';
  return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
function asFavicon(b){ b=b||{}; const col=asColors(b);
  if(b.faviconUrl){ return '<link rel="icon" href="'+esc(asUrl(b.faviconUrl))+'">'; }
  return '<link rel="icon" type="image/svg+xml" href="'+asMono(b.name,col.p)+'">';
}
function asUrl(u){ u=String(u||'').trim(); if(!u) return ''; if(/^(https?:|mailto:|tel:|#|\/)/i.test(u)) return u; return 'https://'+u; }
// The agent's booking link, from anything the site saved: contact, hero button,
// a Book-a-call section, or the Call-to-actions list. Sites made before the
// editor read the Scheduler often have it only in the Call-to-actions list.
function asBookLink(pub){
  pub=pub||{}; const c=pub.contact||{}; const h=pub.hero||{}; const secs=Array.isArray(pub.sections)?pub.sections:[]; const ctas=Array.isArray(pub.ctas)?pub.ctas:[];
  const real=function(x){ x=String(x||'').trim(); return (x&&!/^#/.test(x))?x:''; };
  const bs=secs.find(function(s){return s&&s.type==='booking'&&real(s.bookingUrl||s.url);});
  const cb=ctas.find(function(x){return x&&x.type==='booking'&&real(x.href);}) || ctas.find(function(x){return x&&/\/book\//.test(String(x.href||''));});
  return [c.bookingUrl,(h.ctaPrimary&&h.ctaPrimary.href),(bs&&(bs.bookingUrl||bs.url)),(cb&&cb.href)].map(real).find(function(x){return !!x;})||'';
}
// Where a booking button goes when the agent has no booking link: email, then phone.
function asBookFallback(pub){
  const c=(pub&&pub.contact)||{};
  if(c.email&&/@/.test(c.email)) return 'mailto:'+String(c.email).trim()+'?subject='+encodeURIComponent('Let\u2019s talk');
  const d=String(c.phone||'').replace(/[^0-9+]/g,''); if(d) return 'tel:'+d;
  return '';
}
function tagBook(h){ h=String(h||''); return (/\/book\//.test(h) && !/[?&]src=/.test(h)) ? (h+(h.indexOf('?')>=0?'&':'?')+'src=website') : h; }
function asTel(p){ const d=String(p||'').replace(/[^0-9+]/g,''); return d; }
function asLegal(pub){
  const c=pub.contact||{}; const b=pub.brand||{};
  const nm=esc(c.name||b.name||'Your agent'); const yr=new Date().getFullYear();
  return '<footer class="as-ftr"><div class="as-wrap">'
    +'<div class="as-fbrand">'+esc(b.name||c.name||'')+'</div>'
    +'<div class="as-fc">'+(c.phone?'<a href="tel:'+esc(asTel(c.phone))+'">'+esc(c.phone)+'</a>':'')+(c.email?(c.phone?' &middot; ':'')+'<a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a>':'')+'</div>'
    +'<div class="as-eho"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 2 11h3v9h6v-6h2v6h6v-9h3z"/></svg> Equal Housing Opportunity</div>'
    +'<p class="as-legal">'+nm+' is a licensed real estate agent in the State of Colorado, brokered by <strong>Jade Real Estate</strong>, a trade name of KCWL Real Estate Brokerage Group LLC, Denver Metro. All information is deemed reliable but not guaranteed and should be independently verified. This website is for informational purposes only and is not legal, tax, or financial advice. We do business in accordance with the Federal Fair Housing Act and Colorado law, and do not discriminate on the basis of race, color, religion, sex, disability, familial status, national origin, sexual orientation, gender identity, or any other protected class.</p>'
    +'<p class="as-copy">&copy; '+yr+' Jade Real Estate &middot; Equal Housing Opportunity</p>'
    +'</div></footer>';
}
function asSection(sec, pub, opts){
  opts=opts||{};
  if(!sec || sec.enabled===false) return '';
  const t=sec.type||'text'; const title=sec.title?('<h2 class="as-h2">'+esc(sec.title)+'</h2>'):'';
  const idAttr=' id="'+esc(sec.id||t)+'"';
  const body=sec.body?('<div class="as-body">'+esc(sec.body).replace(/\n{2,}/g,'</p><p>').replace(/\n/g,'<br>').replace(/^/,'<p>').replace(/$/,'</p>')+'</div>'):'';
  const img=sec.image?('<div class="as-simg"><img src="'+esc(asUrl(sec.image))+'" alt="'+asAlt(sec.imageAlt)+'"></div>'):'';
  if(t==='about'){ return '<section class="as-sec as-about"'+idAttr+'><div class="as-wrap as-split">'+(img||'')+'<div>'+title+body+'</div></div></section>'; }
  if(t==='services'){ const items=(sec.items||[]).map(function(it){return '<div class="as-card">'+(it.image?'<img class="as-cimg" src="'+esc(asUrl(it.image))+'" alt="'+asAlt(it.imageAlt)+'" loading="lazy">':'')+'<div class="as-ct">'+esc(it.title||'')+'</div>'+(it.body?'<p>'+esc(it.body)+'</p>':'')+'</div>';}).join(''); return '<section class="as-sec"'+idAttr+'><div class="as-wrap">'+title+body+'<div class="as-grid3">'+items+'</div></div></section>'; }
  if(t==='faqs'){ const items=(sec.items||[]).map(function(it){return '<details class="as-faq"><summary>'+esc(it.q||it.title||'')+'</summary><div>'+esc(it.a||it.body||'')+'</div></details>';}).join(''); return '<section class="as-sec as-alt"'+idAttr+'><div class="as-wrap as-narrow">'+title+body+items+'</div></section>'; }
  if(t==='testimonials'){ const items=(sec.items||[]).map(function(it){return '<figure class="as-quote"><blockquote>&ldquo;'+esc(it.quote||it.body||'')+'&rdquo;</blockquote><figcaption>'+esc(it.name||'')+'</figcaption></figure>';}).join(''); return '<section class="as-sec"'+idAttr+'><div class="as-wrap">'+title+'<div class="as-grid2">'+items+'</div></div></section>'; }
  if(t==='resources'){
    const items=sec.items||[];
    const leadItems=items.filter(function(it){return it&&it.lead!==false&&it.resourceId;});
    const linkItems=items.filter(function(it){return !(it&&it.lead!==false&&it.resourceId);});
    const live=!!(opts.live&&opts.slug&&leadItems.length);
    const card=function(it,btn){ return '<div class="as-res"><div class="as-ricon">PDF</div><div class="as-rbody"><div class="as-ct">'+esc(it.title||'')+'</div>'+(it.desc?'<p>'+esc(it.desc)+'</p>':'')+'</div>'+(btn||'')+'</div>'; };
    if(live){
      const leadCards=leadItems.map(function(it){ return card(it,'<button type="button" class="as-btn ghost as-gbtn" data-rid="'+esc(it.resourceId)+'" data-label="'+esc(it.title||'guide')+'">Get the guide</button>'); }).join('');
      const linkCards=linkItems.map(function(it){ const href=it.url?asUrl(it.url):'#'; return card(it,'<a class="as-btn ghost" href="'+esc(href)+'"'+(it.url?' target="_blank" rel="noopener"':'')+'>Download</a>'); }).join('');
      return '<section class="as-sec as-alt"'+idAttr+'><div class="as-wrap as-narrow">'+title+body
        +'<form class="as-leadform" data-slug="'+esc(opts.slug)+'" onsubmit="return false">'
        +'<div class="as-lf"><input name="nm" placeholder="Your name" autocomplete="name"><input name="em" type="email" placeholder="Email" autocomplete="email"><input name="ph" placeholder="Phone (optional)" autocomplete="tel"></div>'
        +'<input class="as-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
        +'<div class="as-reslist">'+leadCards+'</div>'
        +'<div class="as-lfmsg" aria-live="polite"></div>'
        +'<p class="as-lffine">Enter your name &amp; email once, then grab any guide — we’ll email your copy.</p>'
        +'</form>'
        +(linkCards?'<div class="as-reslist" style="margin-top:12px">'+linkCards+'</div>':'')
        +'</div></section>';
    }
    const staticCards=items.map(function(it){ const href=it.url?asUrl(it.url):'#'; const label=(it.lead!==false&&it.resourceId)?'Get the guide':'Download'; return card(it,'<a class="as-btn ghost" href="'+esc(href)+'"'+(it.url?' target="_blank" rel="noopener"':'')+'>'+label+'</a>'); }).join('');
    return '<section class="as-sec as-alt"'+idAttr+'><div class="as-wrap as-narrow">'+title+body+'<div class="as-reslist">'+staticCards+'</div></div></section>';
  }
  if(t==='gallery'){ const imgs=(sec.images||[]).filter(function(im){return im&&im.url;}); if(!imgs.length&&!sec.title) return ''; const n=(imgs.length===2||imgs.length===4)?2:(imgs.length<=1?1:3); const items=imgs.map(function(im){return '<figure class="as-gi"><img src="'+esc(asUrl(im.url))+'" alt="'+asAlt(im.alt)+'" loading="lazy">'+(im.caption?'<figcaption>'+esc(im.caption)+'</figcaption>':'')+'</figure>';}).join(''); return '<section class="as-sec as-gal"'+idAttr+'><div class="as-wrap">'+title+body+'<div class="as-gallery as-gn'+n+'">'+items+'</div></div></section>'; }
  if(t==='booking'){ const own=String(sec.bookingUrl||sec.url||'').trim(); const url=(own&&!/^#/.test(own))?tagBook(asUrl(own)):(opts.bookHref||''); return '<section class="as-sec as-cta"'+idAttr+'><div class="as-wrap as-narrow" style="text-align:center">'+title+body+(url?'<a class="as-btn" href="'+esc(url)+'"'+(/^https?:/i.test(url)?' target="_blank" rel="noopener"':'')+'>'+esc(sec.ctaLabel||'Book a call')+'</a>':'')+'</div></section>'; }
  return '<section class="as-sec"'+idAttr+'><div class="as-wrap as-narrow">'+title+body+img+'</div></section>';
}
function asFonts(b){
  const lux=(b&&b.fontStyle==='luxury');
  return {
    href: lux
      ? 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Montserrat:wght@400;500;600;700&display=swap'
      : 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Montserrat:wght@400;500;600;700&display=swap',
    serif: lux ? '"Cormorant Garamond",Georgia,serif' : '"DM Serif Display",Georgia,serif',
    serifw: lux ? '600' : '400'
  };
}
// ---- Search & sharing (SEO), photo galleries and design templates for agent websites ----
// Everything here is optional. A site saved before these existed has no `seo`, no
// `design.template` and no gallery, so it renders exactly as it always did (the classic look).
function asAlt(a){ return esc(String(a||'').replace(/\s+/g,' ').trim().slice(0,250)); }
function asList(v){ return (Array.isArray(v)?v:String(v||'').split(/[,;\n]+/)).map(function(x){return String(x||'').replace(/\s+/g,' ').trim();}).filter(Boolean).filter(function(x,i,a){return a.indexOf(x)===i;}).slice(0,20); }
const AS_TEMPLATES={classic:1,editorial:1,modern:1};
function asTemplate(pub){ const t=pub&&pub.design&&pub.design.template; return (t&&AS_TEMPLATES[t])?t:'classic'; }
function asPageTitle(pub,title){ const s=(pub&&pub.seo)||{}; const b=(pub&&pub.brand)||{}; const c=(pub&&pub.contact)||{}; return String(s.title||'').replace(/\s+/g,' ').trim().slice(0,120)||title||b.name||c.name||'Real Estate'; }
function asSeoMeta(pub,title,opts){
  opts=opts||{}; const s=pub.seo||{}; const b=pub.brand||{}; const c=pub.contact||{}; const hero=pub.hero||{};
  const own=String(s.description||'').replace(/\s+/g,' ').trim().slice(0,300);
  const desc=own||(hero.subhead?String(hero.subhead).slice(0,160):'');
  const pageTitle=asPageTitle(pub,title);
  const areas=asList(s.areas); const topics=asList(s.keywords);
  const shareImg=s.shareImage?asUrl(s.shareImage):(hero.image?asUrl(hero.image):(b.headshotUrl?asUrl(b.headshotUrl):''));
  const shareAlt=s.shareImage?(s.shareImageAlt||''):(hero.image?(hero.imageAlt||''):'');
  const url=opts.url?String(opts.url):'';
  let h=desc?('<meta name="description" content="'+esc(desc)+'">'):'';
  if(areas.length||topics.length) h+='<meta name="keywords" content="'+esc(areas.concat(topics).join(', '))+'">';
  if(url&&opts.canonical) h+='<link rel="canonical" href="'+esc(url)+'">';
  h+='<meta property="og:type" content="website"><meta property="og:title" content="'+esc(pageTitle)+'">';
  if(desc) h+='<meta property="og:description" content="'+esc(desc)+'">';
  if(url) h+='<meta property="og:url" content="'+esc(url)+'">';
  if(b.name) h+='<meta property="og:site_name" content="'+esc(b.name)+'">';
  if(shareImg&&/^https?:/i.test(shareImg)){ h+='<meta property="og:image" content="'+esc(shareImg)+'">'+(shareAlt?'<meta property="og:image:alt" content="'+asAlt(shareAlt)+'">':'')+'<meta name="twitter:card" content="summary_large_image">'; }
  else h+='<meta name="twitter:card" content="summary">';
  // RealEstateAgent structured data (schema.org) so search engines know who, where and how to reach them.
  const ld={'@context':'https://schema.org','@type':'RealEstateAgent',name:b.name||c.name||pageTitle};
  if(desc) ld.description=desc;
  if(url) ld.url=url;
  const img=b.headshotUrl?asUrl(b.headshotUrl):shareImg; if(img&&/^https?:/i.test(img)) ld.image=img;
  if(b.logoUrl&&/^https?:/i.test(asUrl(b.logoUrl))) ld.logo=asUrl(b.logoUrl);
  if(c.phone) ld.telephone=String(c.phone);
  if(c.email) ld.email=String(c.email);
  if(c.name&&c.name!==ld.name) ld.employee={'@type':'Person',name:c.name,jobTitle:'Real Estate Agent'};
  if(areas.length) ld.areaServed=areas.map(function(a){return {'@type':'Place',name:a};});
  else if(c.market) ld.areaServed=String(c.market);
  if(topics.length) ld.knowsAbout=topics;
  ld.address={'@type':'PostalAddress',addressRegion:'CO',addressCountry:'US'};
  ld.parentOrganization={'@type':'RealEstateAgent',name:'Jade Real Estate',url:'https://jaderealestate.com'};
  h+='<script type="application/ld+json">'+jsJson(ld)+'</script>';
  return h;
}
// Extra CSS, only emitted when a site uses a gallery, card photos or a non-classic template.
function asExtraCss(pub, tpl){
  const secs=Array.isArray(pub.sections)?pub.sections:[];
  const gal=secs.some(function(s){return s&&s.type==='gallery'&&s.enabled!==false;});
  const cimg=secs.some(function(s){return s&&s.type==='services'&&s.enabled!==false&&(s.items||[]).some(function(it){return it&&it.image;});});
  let css='';
  if(gal) css+='.as-gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:22px}.as-gn1{grid-template-columns:1fr}.as-gn2{grid-template-columns:1fr 1fr}.as-gi{margin:0}.as-gi img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:14px;background:var(--cream)}.as-gn1 .as-gi img{aspect-ratio:16/9}.as-gi figcaption{font-size:13px;color:#3a4a3c;margin-top:8px}@media(max-width:760px){.as-gallery{grid-template-columns:1fr 1fr;gap:10px}.as-gn1{grid-template-columns:1fr}}';
  if(cimg) css+='.as-cimg{display:block;width:calc(100% + 40px);margin:-20px -20px 16px;aspect-ratio:3/2;object-fit:cover;border-radius:14px 14px 0 0}';
  if(tpl==='editorial') css+=AS_CSS_EDITORIAL;
  if(tpl==='modern') css+=AS_CSS_MODERN;
  return css?('<style>'+css+'</style>'):'';
}
// Editorial: calm, magazine-like. Cream page, split intro with a tall photo, italic serif headings, sharp corners.
const AS_CSS_EDITORIAL='.as-t-editorial *{border-radius:0!important}.as-t-editorial .as-h2{line-height:1.18}'
  +'body.as-t-editorial{background:#f2efeb}.as-t-editorial .as-hd{background:rgba(242,239,235,.95);border-bottom:1px solid #a6b6a4}'
  +'.as-t-editorial h1,.as-t-editorial .as-h2{font-style:italic}'
  +'.as-t-editorial .as-btn{text-transform:uppercase;letter-spacing:.1em;font-size:12px;padding:13px 22px}.as-t-editorial .as-nav a.as-btn{padding:10px 16px}'
  +'.as-t-editorial .as-hero{padding:84px 0 72px}.as-t-editorial .as-hero .as-eyebrow{display:flex;align-items:center;gap:12px}.as-t-editorial .as-hero .as-eyebrow:before{content:"";width:34px;height:1px;background:currentColor}'
  +'.as-t-editorial .as-hero.has-img .as-wrap{display:grid;grid-template-columns:1.05fr .95fr;column-gap:56px;align-items:center}.as-t-editorial .as-heroimg img{margin-top:0;aspect-ratio:4/5;max-height:600px;object-fit:cover}'
  +'.as-t-editorial .as-sec{border-top:1px solid rgba(27,47,37,.16);padding:64px 0}.as-t-editorial .as-alt{background:#fff}'
  +'.as-t-editorial .as-h2{color:var(--ink)}.as-t-editorial .as-sec .as-h2:after{content:"";display:block;width:48px;height:2px;background:var(--p);margin-top:14px}.as-t-editorial .as-cta .as-h2:after{background:#fff;margin:14px auto 0}'
  +'.as-t-editorial .as-card,.as-t-editorial .as-quote,.as-t-editorial .as-res,.as-t-editorial .as-leadform{border-color:rgba(166,182,164,.7)}.as-t-editorial .as-quote blockquote{font-family:var(--serif);font-style:italic;font-size:21px;line-height:1.45}'
  +'.as-t-editorial .as-gallery{gap:18px}.as-t-editorial .as-gi figcaption{font-style:italic}'
  +'.as-t-editorial .as-cta{background:#1b2f25}.as-t-editorial .as-cta .as-btn{color:#1b2f25}.as-t-editorial .as-ftr{background:#15201a}'
  +'@media(max-width:760px){.as-t-editorial .as-hero{padding:56px 0 48px}.as-t-editorial .as-hero.has-img .as-wrap{display:block}.as-t-editorial .as-heroimg img{margin-top:30px;aspect-ratio:4/3}}';
// Modern: bold and high-contrast. Deep forest intro (with the hero photo behind it), strong rules, sharp corners.
const AS_CSS_MODERN='.as-t-modern *{border-radius:0!important}.as-t-modern .as-h2{line-height:1.18}'
  +'.as-t-modern .as-hd{border-bottom:3px solid var(--p)}.as-t-modern .as-nav a{text-transform:uppercase;letter-spacing:.08em;font-size:12px;font-weight:600}'
  +'.as-t-modern .as-btn{text-transform:uppercase;letter-spacing:.08em;font-size:12px;font-weight:700;padding:14px 24px}.as-t-modern .as-nav a.as-btn{padding:10px 16px}'
  +'.as-t-modern .as-hero{position:relative;background:#1b2f25;color:#fff;padding:120px 0 104px;overflow:hidden}.as-t-modern .as-hero .as-wrap>*:not(.as-heroimg){position:relative;z-index:2}'
  +'.as-t-modern .as-hero h1{color:#fff;font-size:clamp(40px,7vw,78px)}.as-t-modern .as-hero p.sub{color:rgba(255,255,255,.86)}.as-t-modern .as-hero .as-eyebrow{color:#a6b6a4}'
  +'.as-t-modern .as-heroimg{position:absolute;inset:0;z-index:0}.as-t-modern .as-heroimg img{width:100%;height:100%;object-fit:cover;margin:0}.as-t-modern .as-heroimg:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(21,32,26,.9) 0%,rgba(21,32,26,.72) 55%,rgba(21,32,26,.45) 100%)}'
  +'.as-t-modern .as-hero .as-btn{background:#fff;color:#15201a;border-color:#fff}.as-t-modern .as-hero .as-btn.ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.75)}'
  +'.as-t-modern .as-sec{border-top:0;padding:72px 0}.as-t-modern .as-alt{background:#f2efeb}'
  +'.as-t-modern .as-h2{color:var(--ink)}.as-t-modern .as-h2:before{content:"";display:block;width:44px;height:4px;background:var(--p);margin-bottom:18px}.as-t-modern .as-cta .as-h2:before{background:#fff;margin:0 auto 18px}'
  +'.as-t-modern .as-card{border:0;border-top:4px solid var(--p);background:#f2efeb}.as-t-modern .as-alt .as-card{background:#fff}.as-t-modern .as-ct{text-transform:uppercase;letter-spacing:.06em;font-size:14px}'
  +'.as-t-modern .as-cimg{width:calc(100% + 40px)}.as-t-modern .as-quote{border:0;border-left:4px solid var(--p);background:#f2efeb}'
  +'.as-t-modern .as-gallery{gap:6px}.as-t-modern .as-cta{background:#1b2f25}.as-t-modern .as-cta .as-btn{color:#1b2f25}.as-t-modern .as-ftr{background:#15201a}'
  +'@media(max-width:760px){.as-t-modern .as-hero{padding:76px 0 64px}.as-t-modern .as-sec{padding:52px 0}}';
function renderAgentSite(pub, title, opts){
  opts=opts||{};
  pub=pub||{}; const b=pub.brand||{}; const c=pub.contact||{}; const col=asColors(b); const fn=asFonts(b);
  const hero=pub.hero||{}; const secs=Array.isArray(pub.sections)?pub.sections:[];
  const navItems=secs.filter(function(s){return s.enabled!==false && s.inNav && s.title;}).map(function(s){return '<a href="#'+esc(s.id||s.type)+'">'+esc(s.navLabel||s.title)+'</a>';}).join('');
  const extBook=asBookLink(pub);
  const bookUrl=extBook?tagBook(asUrl(extBook)):asBookFallback(pub);
  const bookTgt=/^https?:/i.test(bookUrl)?' target="_blank" rel="noopener"':'';
  // In-page links (#resources) point at a section by its type; sections are keyed by id.
  const onPage=function(h){ h=String(h||'').trim(); if(!/^#/.test(h)) return h; const key=h.slice(1); if(!key) return ''; const hit=secs.find(function(s){return s&&s.enabled!==false&&(s.id===key);})||secs.find(function(s){return s&&s.enabled!==false&&s.type===key;}); return hit?('#'+(hit.id||hit.type)):''; };
  opts=Object.assign({},opts,{bookHref:bookUrl});
  const logo=b.logoUrl?('<img class="as-logo" src="'+esc(asUrl(b.logoUrl))+'" alt="'+esc(b.name||'')+'">'):('<span class="as-word">'+esc(b.name||c.name||'')+'</span>');
  const cta1=hero.ctaPrimary||{label:'Book a call',href:bookUrl}; const cta2=hero.ctaSecondary;
  const cta1href=(cta1.href&&String(cta1.href).trim()&&!/^#/.test(String(cta1.href).trim()))?tagBook(asUrl(cta1.href)):(onPage(cta1.href)||bookUrl);
  const cta1tgt=/^https?:/i.test(cta1href)?' target="_blank" rel="noopener"':'';
  const cta2href=cta2&&cta2.label?(/^#/.test(String(cta2.href||'').trim())||!String(cta2.href||'').trim()?onPage(cta2.href||''):asUrl(cta2.href)):'';
  const heroImg=hero.image?('<div class="as-heroimg"><img src="'+esc(asUrl(hero.image))+'" alt="'+asAlt(hero.imageAlt)+'"></div>'):''; const tpl=asTemplate(pub);
  const head='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    +'<title>'+esc(asPageTitle(pub,title))+'</title>'+asFavicon(b)
    +asSeoMeta(pub,title,opts)
    +'<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    +'<link href="'+fn.href+'" rel="stylesheet">'
    +'<style>'
    +':root{--p:'+col.p+';--s:'+col.s+';--a:'+col.a+';--ink:'+col.ink+';--cream:'+col.cream+';--line:#e3e6e1;--serif:'+fn.serif+';--serifw:'+fn.serifw+'}'
    +'*{box-sizing:border-box}body{margin:0;font-family:Montserrat,-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:var(--ink);background:#fff;line-height:1.6}'
    +'.as-wrap{max-width:1040px;margin:0 auto;padding:0 24px}.as-narrow{max-width:760px}'
    +'h1,h2,.as-word,.as-h2{font-family:var(--serif);font-weight:var(--serifw)}'
    +'.as-hd{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.92);backdrop-filter:saturate(1.2) blur(6px);border-bottom:1px solid var(--line)}'
    +'.as-hdin{max-width:1040px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;gap:18px}'
    +'.as-logo{height:30px;width:auto;display:block}.as-word{font-size:22px;color:var(--p)}'
    +'.as-nav{margin-left:auto;display:flex;gap:22px;align-items:center}.as-nav a{color:var(--ink);text-decoration:none;font-size:14px;font-weight:500}.as-nav a:hover{color:var(--p)}.as-nav a.as-btn,.as-nav a.as-btn:hover{color:#fff}'
    +'.as-btn{display:inline-block;background:var(--p);color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:11px 20px;border-radius:8px;border:1px solid var(--p)}.as-btn:hover{opacity:.93}'
    +'.as-btn.ghost{background:transparent;color:var(--p)}'
    +'.as-hero{padding:72px 0 56px}.as-hero .as-eyebrow{text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:700;color:var(--s)}'
    +'.as-hero h1{font-size:clamp(34px,6vw,60px);line-height:1.04;margin:14px 0 16px;color:var(--ink)}'
    +'.as-hero p.sub{font-size:18px;max-width:620px;color:#3a4a3c}.as-hbtns{margin-top:26px;display:flex;gap:12px;flex-wrap:wrap}'
    +'.as-heroimg img{width:100%;border-radius:16px;margin-top:34px;display:block}'
    +'.as-sec{padding:52px 0;border-top:1px solid var(--line)}.as-alt{background:var(--cream)}'
    +'.as-h2{font-size:clamp(26px,3.4vw,36px);color:var(--p);margin:0 0 14px}.as-body p{margin:0 0 12px}'
    +'.as-split{display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center}.as-simg img{width:100%;border-radius:14px;display:block}'
    +'.as-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:22px}.as-grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:10px}'
    +'.as-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px}.as-ct{font-weight:700;margin-bottom:6px}'
    +'.as-faq{border-bottom:1px solid var(--line);padding:14px 0}.as-faq summary{font-weight:600;cursor:pointer;list-style:none}.as-faq summary::-webkit-details-marker{display:none}.as-faq div{margin-top:8px;color:#3a4a3c}'
    +'.as-quote{margin:0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px}.as-quote blockquote{margin:0;font-size:17px}.as-quote figcaption{margin-top:10px;font-weight:700;color:var(--p)}'
    +'.as-res{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:16px;margin-top:12px}.as-ricon{width:40px;height:48px;border-radius:6px;background:var(--cream);color:var(--p);font-size:11px;font-weight:700;display:grid;place-items:center;flex:0 0 auto}.as-rbody{flex:1;min-width:0}.as-res p{margin:4px 0 0;color:#3a4a3c;font-size:14px}'
    +'.as-leadform{margin-top:18px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:18px;position:relative}'
    +'.as-lf{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.as-lf input{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:9px;font:inherit;font-size:14px;background:#fff;color:var(--ink)}.as-lf input:focus{outline:none;border-color:var(--p)}'
    +'.as-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}'
    +'.as-gbtn{cursor:pointer;font:inherit}.as-gbtn.got{background:var(--p);color:#fff;border-color:var(--p)}'
    +'.as-lfmsg{font-size:13px;font-weight:600;color:#b4452f;margin-top:10px;min-height:1px}.as-lffine{font-size:12px;color:#6a756d;margin:10px 0 0}'
    +'.as-cta{background:var(--p);color:#fff}.as-cta .as-h2{color:#fff}.as-cta .as-btn{background:#fff;color:var(--p);border-color:#fff}'
    +'.as-ctastrip{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px}.as-pill{display:inline-block;border:1px solid var(--p);color:var(--p);text-decoration:none;font-weight:600;font-size:14px;padding:9px 16px;border-radius:999px}.as-pill:hover{background:var(--p);color:#fff}'
    +'.as-ftr{background:var(--ink);color:#cdd6cc;padding:40px 0;margin-top:0}.as-ftr .as-wrap{max-width:900px}.as-fbrand{font-family:var(--serif);font-size:22px;color:#fff}.as-fc{margin:6px 0 16px}.as-fc a{color:#cdd6cc;text-decoration:none}.as-eho{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;letter-spacing:.04em;color:#fff;margin-bottom:10px}.as-legal{font-size:12px;line-height:1.6;color:#9fb09d;margin:0 0 10px}.as-copy{font-size:12px;color:#7f907d;margin:0}'
    +'@media(max-width:760px){.as-nav{display:none}.as-split,.as-grid3,.as-grid2,.as-lf{grid-template-columns:1fr}}'
    +'</style>'+asExtraCss(pub,tpl)+'</head><body'+(tpl!=='classic'?' class="as-t-'+tpl+'"':'')+'>';
  const header='<header class="as-hd"><div class="as-hdin">'+logo+'<nav class="as-nav">'+navItems+(bookUrl?'<a class="as-btn" href="'+esc(bookUrl)+'"'+bookTgt+'>'+esc((pub.contact&&pub.contact.ctaLabel)||'Book a call')+'</a>':'')+'</nav></div></header>';
  const ctas=Array.isArray(pub.ctas)?pub.ctas.filter(function(c){return c&&c.enabled!==false&&c.href&&String(c.href).trim();}):[];
  const featCtas=ctas.filter(function(c){return c.featured;});
  const restCtas=ctas.filter(function(c){return !c.featured;});
  const ext=function(u){return /^https?:/i.test(String(u||''))?' target="_blank" rel="noreferrer"':'';};
  const heroBtns=featCtas.length?featCtas.map(function(c,i){return '<a class="as-btn'+(i>0?' ghost':'')+'" href="'+esc(tagBook(asUrl(c.href)))+'"'+ext(c.href)+'>'+esc(c.label||'Get in touch')+'</a>';}).join(''):((cta1href?'<a class="as-btn" href="'+esc(cta1href)+'"'+cta1tgt+'>'+esc(cta1.label||'Book a call')+'</a>':'')+(cta2href?'<a class="as-btn ghost" href="'+esc(cta2href)+'"'+ext(cta2href)+'>'+esc(cta2.label)+'</a>':''));
  const ctaStrip=restCtas.length?('<section class="as-sec"><div class="as-wrap as-narrow" style="text-align:center"><div class="as-h2" style="font-size:22px">Get in touch</div><div class="as-ctastrip">'+restCtas.map(function(c){return '<a class="as-pill" href="'+esc(tagBook(asUrl(c.href)))+'"'+ext(c.href)+'>'+esc(c.label||'Link')+'</a>';}).join('')+'</div></div></section>'):'';
  const heroHtml='<section class="as-hero'+(heroImg&&tpl!=='classic'?' has-img':'')+'"><div class="as-wrap">'+(tpl!=='classic'?'<div class="as-htext">':'')
    +(hero.eyebrow?'<div class="as-eyebrow">'+esc(hero.eyebrow)+'</div>':'')
    +'<h1>'+esc(hero.headline||'')+'</h1>'
    +(hero.subhead?'<p class="sub">'+esc(hero.subhead)+'</p>':'')
    +'<div class="as-hbtns">'+heroBtns+'</div>'+(tpl!=='classic'?'</div>':'')
    +heroImg+'</div></section>';
  const body=secs.map(function(s){return asSection(s,pub,opts);}).join('');
  const anyLead=secs.some(function(s){return s&&s.type==='resources'&&s.enabled!==false&&(s.items||[]).some(function(it){return it&&it.lead!==false&&it.resourceId;});});
  const leadScript=(opts.live&&opts.slug&&anyLead)?asResourceScript():'';
  return head+header+heroHtml+body+ctaStrip+asLegal(pub)+leadScript+'</body></html>';
}
function asResourceScript(){
  return '<script>(function(){'
    +'var CAP='+jsJson(AS_CAPTURE)+';'
    +'var forms=document.querySelectorAll("form.as-leadform");'
    +'Array.prototype.forEach.call(forms,function(f){'
    +'var slug=f.getAttribute("data-slug");var msg=f.querySelector(".as-lfmsg");'
    +'Array.prototype.forEach.call(f.querySelectorAll(".as-gbtn"),function(b){'
    +'b.addEventListener("click",function(){'
    +'msg.style.color="";msg.textContent="";'
    +'var nm=f.nm.value.trim(),em=f.em.value.trim(),ph=f.ph.value.trim(),hp=f.website.value;'
    +'if(!nm){msg.textContent="Please enter your name.";return;}'
    +'if(!em||em.indexOf("@")<0){msg.textContent="Please enter a valid email.";return;}'
    +'var rid=b.getAttribute("data-rid"),label=b.getAttribute("data-label")||"guide";'
    +'b.disabled=true;var o=b.textContent;b.textContent="Sending\\u2026";'
    +'fetch(CAP,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:slug,source:"website",resourceId:rid,name:nm,email:em,phone:ph,website:hp,action:"guide"})})'
    +'.then(function(r){return r.json().catch(function(){return{ok:false};});})'
    +'.then(function(j){if(!j.ok){b.disabled=false;b.textContent=o;msg.textContent=(j&&j.error)||"Something went wrong \\u2014 try again.";return;}'
    +'var dl=j.guideUrl;b.textContent="\\u2713 "+label;b.classList.add("got");'
    +'if(dl){try{var a=document.createElement("a");a.href=dl;a.download="";a.target="_blank";document.body.appendChild(a);a.click();a.remove();}catch(e){}}'
    +'msg.style.color="#335143";msg.textContent="Emailed to "+em+". Grab another if you like.";})'
    +'.catch(function(){b.disabled=false;b.textContent=o;msg.textContent="Network error \\u2014 try again.";});'
    +'});});});'
    +'})();</script>';
}
function renderLinkBio(pub, title){
  pub=pub||{}; const b=pub.brand||{}; const c=pub.contact||{}; const col=asColors(b); const fn=asFonts(b);
  const links=(pub.links||[]).filter(function(l){return l&&l.label&&l.enabled!==false;}).map(function(l){return '<a class="lb-link" href="'+esc(asUrl(l.url||'#'))+'"'+(/^https?:/i.test(asUrl(l.url||''))?' target="_blank" rel="noopener"':'')+'>'+esc(l.label)+'</a>';}).join('');
  const tel=asTel(c.phone);
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title||b.name||c.name||'Links')+'</title>'+asFavicon(b)
    +'<link href="'+fn.href+'" rel="stylesheet">'
    +'<style>:root{--p:'+col.p+';--cream:'+col.cream+';--serif:'+fn.serif+'}*{box-sizing:border-box}body{margin:0;font-family:Montserrat,sans-serif;background:var(--cream);color:#15201a}.lb{max-width:440px;margin:0 auto;padding:40px 20px 60px;text-align:center}.lb-logo{height:46px;margin-bottom:14px}.lb-name{font-family:var(--serif);font-size:26px;color:var(--p)}.lb-tag{color:#3a4a3c;margin:6px 0 24px}.lb-link{display:block;background:#fff;border:1px solid #e3e6e1;border-radius:12px;padding:15px;margin:10px 0;text-decoration:none;color:#15201a;font-weight:600}.lb-link:hover{border-color:var(--p)}.lb-c{display:flex;gap:10px;justify-content:center;margin-top:18px}.lb-c a{background:var(--p);color:#fff;text-decoration:none;border-radius:10px;padding:11px 18px;font-weight:600;font-size:14px}.lb-ft{margin-top:28px;font-size:11px;color:#7f907d;line-height:1.5}</style></head><body><div class="lb">'
    +(b.logoUrl?'<img class="lb-logo" src="'+esc(asUrl(b.logoUrl))+'" alt="">':'')
    +'<div class="lb-name">'+esc(b.name||c.name||'')+'</div>'
    +(pub.tagline?'<div class="lb-tag">'+esc(pub.tagline)+'</div>':'')
    +links
    +'<div class="lb-c">'+(tel?'<a href="tel:'+esc(tel)+'">Call</a><a href="sms:'+esc(tel)+'">Text</a>':'')+(c.email?'<a href="mailto:'+esc(c.email)+'">Email</a>':'')+'</div>'
    +'<div class="lb-ft">Brokered by Jade Real Estate &middot; Denver Metro &middot; Equal Housing Opportunity</div>'
    +'</div></body></html>';
}
// Sample agent website + link-in-bio (/w/demo, /l/demo): a made-up sample agent, no phone or
// email. Every call to action goes to Emilie (recruiting), never to a real client calendar.
const AS_DEMO_BOOK='https://client.jaderealestate.com/book/emilie?src=sample-site';
const AS_DEMO={brand:{name:'Alex Rivera · Sample site',logoUrl:'',primaryColor:'#335143',secondaryColor:'#546751',accentColor:'#a6b6a4'},contact:{name:'Alex Rivera (sample agent)',email:'',phone:'',bookingUrl:AS_DEMO_BOOK,ctaLabel:'Get a site like this'},hero:{eyebrow:'Sample agent website · Jade Real Estate',headline:'Your next move, thoughtfully planned.',subhead:'This is a sample of the website every Jade agent can publish from the Jade agent app, with their own name, photo, colours and booking link.',ctaPrimary:{label:'Get a site like this',href:AS_DEMO_BOOK},ctaSecondary:{label:'See the sections',href:'#about'}},sections:[{id:'about',type:'about',title:'A personal approach. A clear plan.',inNav:true,navLabel:'About',body:'This is where an agent tells clients who they are and how they work. Agents write it once in My Brand and Jade AI helps them polish it.'},{id:'services',type:'services',title:'How I can help',inNav:true,navLabel:'Services',items:[{title:'Buying',body:'Get informed, ask the right questions, and find a home that fits your goals.'},{title:'Selling',body:'Prepare with confidence and position your home for what’s next.'},{title:'Relocating',body:'Feel at home in Colorado with helpful guidance and local insights.'}]},{id:'faqs',type:'faqs',title:'Common questions',inNav:true,navLabel:'FAQs',items:[{q:'Is this a real agent?',a:'No. Alex Rivera is a sample agent. Each Jade agent publishes their own site with their real details.'},{q:'How do agents get a site like this?',a:'Jade agents build and publish it from My Marketing in the Jade agent app. Talk with Emilie Smith, Jade\'s Marketing and Recruiting Manager, to learn more.'}]},{id:'booking',type:'booking',title:'Want a site like this?',ctaLabel:'Talk with Emilie',bookingUrl:AS_DEMO_BOOK,body:'Every Jade agent can publish one. Book a conversation with Emilie about joining Jade.'}]};
const AS_CAPTURE='https://agentapp.jaderealestate.com/api/lead-capture';
const AS_CORS={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type'};
async function handleSitePreview(request){
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers:AS_CORS});
  if(request.method!=='POST') return new Response('method',{status:405,headers:AS_CORS});
  // The builder posts JSON with fetch. A plain HTML form on another site cannot send this
  // content type, so a visitor's browser can never be navigated to a page built from someone else's content.
  if(!/^application\/json\b/i.test(request.headers.get('content-type')||'')) return new Response('unsupported',{status:415,headers:AS_CORS});
  let body={}; try{ body=await request.json(); }catch(e){}
  const content=body&&body.content?body.content:{}; const kind=body&&body.kind==='linkbio'?'linkbio':'website';
  const html=kind==='linkbio'?renderLinkBio(content,(content.brand&&content.brand.name)||''):renderAgentSite(content,(content.brand&&content.brand.name)||'');
  return new Response(html,{headers:Object.assign({'content-type':'text/html; charset=utf-8'},AS_CORS)});
}
// ===== Agent's own domain (www.theirname.com) -> their published site =====
// The domain is connected from the agent app (/api/site-domain), which registers it
// with Cloudflare and routes it here. Only the site itself is served on it.
function isJadeHost(h){ return h==='localhost'||h==='127.0.0.1'||/(^|\.)jaderealestate\.com$/.test(h)||/\.workers\.dev$/.test(h)||/\.pages\.dev$/.test(h); }
async function handleCustomDomain(request,url,host){
  if(url.pathname==='/robots.txt') return new Response('User-agent: *\nAllow: /\n',{headers:{'content-type':'text/plain'}});
  if(url.pathname==='/favicon.ico') return Response.redirect('https://agentapp.jaderealestate.com/jade-favicon-32.png',302);
  if(url.pathname!=='/'&&url.pathname!=='') return Response.redirect('https://'+host+'/',301);
  let row=null;
  try{ const r=await fetch(`${SB}/rest/v1/rpc/get_agent_site_by_domain`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_host:host})}); const j=await r.json(); row=Array.isArray(j)?j[0]:null; }catch(e){}
  if(!row||!row.published||row.kind!=='website'){
    return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Coming soon</title><style>body{font-family:Arial,sans-serif;background:#f2efeb;color:#15201a;display:grid;place-items:center;min-height:100vh;margin:0}p{color:#546751}</style></head><body><div><h1>Coming soon</h1><p>This site isn’t published yet.</p></div></body></html>',{status:404,headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}});
  }
  const html=renderAgentSite(row.published,row.title||'',{slug:row.slug,live:true,url:'https://'+host+'/',canonical:true});
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=120'}});
}

async function handleAgentSite(parts, kind){
  const slug=decodeURIComponent(parts[1]||'').toLowerCase().replace(/[^a-z0-9-]/g,'');
  if(!slug) return notFound();
  if(slug==='demo'){ return new Response(kind==='linkbio'?renderLinkBio({brand:AS_DEMO.brand,contact:AS_DEMO.contact,tagline:'A sample link-in-bio page from the Jade agent app.',links:[{label:'Get a page like this',url:AS_DEMO_BOOK},{label:'See a sample agent website',url:'https://client.jaderealestate.com/w/demo'},{label:'Explore careers at Jade',url:'https://careers.jaderealestate.com/'}]},'Alex Rivera'):renderAgentSite(AS_DEMO,'Alex Rivera · Sample site'),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}}); }
  let row=null;
  try{ const r=await fetch(`${SB}/rest/v1/rpc/get_agent_site`,{method:'POST',headers:{apikey:ANON,Authorization:'Bearer '+ANON,'Content-Type':'application/json'},body:JSON.stringify({p_slug:slug,p_kind:kind})}); const j=await r.json(); row=Array.isArray(j)?j[0]:(j&&j.published?j:null); }catch(e){}
  if(!row||!row.published) return notFound();
  const html=kind==='linkbio'?renderLinkBio(row.published,row.title||''):renderAgentSite(row.published,row.title||'',{slug:slug,live:true,url:'https://client.jaderealestate.com/w/'+slug});
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=120'}});
}

// ===== Client hub demo (/demo and /demo/<agent>) — inlined; this Worker must stay a single file =====
const HUB = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{TITLE}}</title>
<meta name="description" content="{{DESC}}">
{{FAVICON}}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  :root{--jade:#335143;--green2:#546751;--cream:#f2efeb;--olive:#3e5725;--sage:#a6b6a4;--deep:#1b2f25;--near:#15201a;--ink:#26302a;--muted:#78837a;--line:#e3e7e0;--surface:#faf9f6}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Montserrat',Arial,sans-serif;color:var(--ink);background:var(--cream);line-height:1.55}
  a{color:inherit}
  .serif{font-family:'DM Serif Display',Georgia,serif}
  h1{font-size:28px;color:var(--jade);font-family:'DM Serif Display',serif;font-weight:400;letter-spacing:-.01em}
  .sub{color:var(--muted);font-size:14.5px;margin-top:4px;max-width:34em}
  .klabel{font-size:11px;text-transform:uppercase;letter-spacing:.13em;color:var(--muted);font-weight:700}
  .why{color:var(--muted);font-size:13px}
  .btn{display:inline-flex;align-items:center;gap:7px;background:var(--jade);color:#fff;border:0;border-radius:10px;padding:11px 18px;font:inherit;font-weight:700;font-size:14px;cursor:pointer;text-decoration:none}
  .btn.small{padding:7px 13px;font-size:12.5px;border-radius:9px}
  .btn.ghost{background:transparent;color:var(--jade);border:1px solid rgba(51,81,67,.3)}
  .card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;box-shadow:0 10px 30px -24px rgba(21,32,26,.4)}
  .row{display:flex;align-items:center;justify-content:space-between;gap:10px}

  /* demo banner */
  .demobar{background:var(--deep);color:var(--cream);font-size:13px;text-align:center;padding:9px 16px;position:sticky;top:0;z-index:30}
  .demobar b{color:#fff}
  .demobar .pill{display:inline-block;background:var(--sage);color:#13251b;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:3px 9px;margin-right:8px;vertical-align:middle}

  /* nav */
  .nav{background:rgba(242,239,235,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);position:sticky;top:37px;z-index:20}
  .nav .in{max-width:820px;margin:0 auto;padding:14px 18px}
  .jrow{display:flex;align-items:center;gap:12px}
  .brand{font-family:'DM Serif Display',serif;font-style:italic;font-size:21px;color:var(--jade)}
  .navright{margin-left:auto;display:flex;align-items:center;gap:8px}
  .navlink{background:none;border:0;font:inherit;font-weight:700;font-size:13px;color:var(--jade);cursor:pointer;padding:7px 12px;border:1px solid rgba(51,81,67,.25);border-radius:9px}
  .navicon{width:34px;height:34px;border-radius:50%;border:1px solid rgba(51,81,67,.25);background:none;color:var(--jade);display:grid;place-items:center;cursor:pointer}
  .jsw{display:inline-flex;background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;margin-top:12px}
  .jbtn{background:none;border:0;font:inherit;font-weight:700;font-size:13px;color:var(--muted);padding:9px 16px;cursor:pointer;display:flex;align-items:center;gap:6px}
  .jbtn.on{background:var(--jade);color:#fff}
  .tabline{margin-top:12px;overflow-x:auto}
  .tabs{display:flex;gap:4px;min-width:min-content}
  .tab{background:none;border:0;font:inherit;font-weight:700;font-size:13.5px;color:var(--muted);padding:8px 13px;border-radius:9px;cursor:pointer;white-space:nowrap}
  .tab.active{background:rgba(51,81,67,.1);color:var(--jade)}
  .tab[data-journey]{display:none}
  .tabs[data-journey="buy"] .tab[data-journey="buy"],.tabs[data-journey="buy"] .tab[data-journey="both"]{display:inline-block}
  .tabs[data-journey="sell"] .tab[data-journey="sell"],.tabs[data-journey="sell"] .tab[data-journey="both"]{display:inline-block}

  .wrap{max-width:820px;margin:0 auto;padding:26px 18px 40px}
  [data-sec]{animation:fade .25s ease}
  @keyframes fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}

  /* prop cards */
  .prop{background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden;margin-top:12px}
  .prop .ph{height:150px;background:linear-gradient(135deg,#b7c7b8,#5c7a66);position:relative}
  .prop .ph.b{background:linear-gradient(135deg,#c7bda6,#8a7a52)}
  .prop .ph.c{background:linear-gradient(135deg,#a9bcc0,#5c767a)}
  .prop .ph.d{background:linear-gradient(135deg,#c2b2bd,#6d5c66)}
  .prop .bd{padding:14px 16px}
  .prop .addr{font-weight:700;font-size:16px;color:var(--deep)}
  .prop .meta{color:var(--muted);font-size:13px;margin-top:2px}
  .prop .price{font-family:'DM Serif Display',serif;font-size:22px;color:var(--jade)}
  .react{display:flex;gap:8px;margin-top:12px}
  .react button{flex:1;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:9px;font:inherit;font-size:13px;font-weight:600;color:var(--muted);cursor:pointer;transition:.12s}
  .react button.on[data-r="love"]{background:#fdeef0;border-color:#e4b3bd;color:#b3324a}
  .react button.on[data-r="maybe"]{background:#fbf3e4;border-color:#e0cfa0;color:#8a6d3e}
  .react button.on[data-r="pass"]{background:#eef1ec;border-color:#c7d0c4;color:#55615a}
  .grp{margin-top:10px;font-size:13px;color:var(--muted)}
  .grp .avg{display:inline-flex;align-items:center;justify-content:center;background:var(--jade);color:#fff;font-weight:800;font-size:12px;border-radius:7px;padding:2px 8px;margin-right:6px}
  .sortbar{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
  .sortbar button{background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 13px;font:inherit;font-size:12.5px;font-weight:600;color:var(--muted);cursor:pointer}
  .sortbar button.on{background:var(--jade);color:#fff;border-color:var(--jade)}

  /* steps */
  .bar{height:7px;border-radius:4px;background:var(--line);margin:8px 0 2px;overflow:hidden}
  .bar i{display:block;height:100%;background:var(--jade);border-radius:4px;transition:width .2s}
  .chk{width:100%;text-align:left;background:none;border:0;font:inherit;color:inherit;cursor:pointer;padding:9px 0;display:flex;gap:10px;align-items:flex-start;border-top:1px solid var(--line)}
  .chk .m{width:20px;height:20px;border-radius:50%;border:1.5px solid var(--sage);color:#fff;display:grid;place-items:center;font-size:12px;flex:none;margin-top:1px}
  .chk.done .m{background:var(--jade);border-color:var(--jade)}
  .chk.done span:last-child{color:var(--muted);text-decoration:line-through}

  /* stepper */
  .stepper{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
  .st{flex:1;min-width:92px;border-radius:10px;border:1px solid var(--line);background:#fff;padding:10px;text-align:center}
  .st.done{background:rgba(51,81,67,.07)}
  .st.now{background:var(--jade);color:#fff;border-color:var(--jade)}
  .st .n{font-size:10px;text-transform:uppercase;letter-spacing:.1em;font-weight:800;opacity:.7}
  .st .t{font-weight:700;font-size:13px;margin-top:3px}

  /* chips / commute / calc */
  .chip{display:inline-block;background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:13px;font-weight:600;color:var(--jade);margin:4px 4px 0 0}
  .cmrow{display:flex;gap:8px;margin-bottom:8px}
  .cmin{flex:1;min-width:0;padding:9px 11px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--surface)}
  table{width:100%;border-collapse:collapse;font-size:14px}
  th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:700;padding:7px 8px;text-align:center}
  th:first-child,td:first-child{text-align:left}
  td{padding:9px 8px;border-top:1px solid var(--line)}
  .ctabs{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0}
  .ctb{background:#fff;border:1px solid var(--line);border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
  .ctb.on{background:var(--jade);color:#fff;border-color:var(--jade)}
  .f{display:block;font-size:12px;font-weight:600;color:var(--muted);margin:10px 0 4px}
  .gterm{border-bottom:1px solid var(--line)}
  .gterm summary{cursor:pointer;padding:11px 2px;font-weight:600;font-size:14.5px;list-style:none}
  .gterm summary::-webkit-details-marker{display:none}
  .gterm summary:before{content:'+';color:var(--jade);font-weight:800;margin-right:9px}
  .gterm[open] summary:before{content:'\2212'}
  .gdef{padding:0 2px 12px 22px;color:var(--muted);font-size:13.5px}

  .agentbar{background:var(--deep);color:var(--cream);border-radius:16px;padding:18px 20px;margin-top:26px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
  .agentbar .av{width:46px;height:46px;border-radius:50%;background:var(--sage);color:#13251b;display:grid;place-items:center;font-weight:800}
  .agentbar .nm{font-weight:700}
  .agentbar .sb{font-size:13px;color:#cdd8cd}
  .agentbar .bb{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}
  .agentbar .bb a{background:var(--cream);color:var(--deep);border-radius:9px;padding:9px 14px;font-weight:700;font-size:13px;text-decoration:none}
  .agentbar .bb a.g{background:transparent;color:var(--cream);border:1px solid rgba(166,182,164,.5)}

  .note{background:var(--surface);border-left:3px solid var(--jade);border-radius:8px;padding:12px 14px;color:#49544c;font-size:14px;margin-top:10px}
  .cta{background:radial-gradient(120% 140% at 85% 0%,#2a4535,var(--jade));color:var(--cream);border-radius:16px;padding:24px;margin-top:14px;text-align:center}
  .cta h2{font-family:'DM Serif Display',serif;font-size:24px;color:#f4f1ec}
  .cta p{color:#d8e0d7;font-size:14px;margin-top:8px}
  .status{font-size:12px;color:var(--jade);font-weight:700;margin-left:8px}
  @media(max-width:560px){.react button{padding:9px 4px;font-size:12px}}
  .agentbar .av{overflow:hidden}.agentbar .av img{width:100%;height:100%;object-fit:cover}
  .agentbar .bb button{background:var(--cream);color:var(--deep);border:0;border-radius:9px;padding:9px 14px;font:inherit;font-weight:700;font-size:13px;cursor:pointer}
  .cta .btn{background:var(--cream);color:var(--deep)}
  .legal{color:var(--muted);font-size:11px;line-height:1.5;max-width:640px;margin:10px auto 0;text-align:center}
  .modal{position:fixed;inset:0;background:rgba(21,32,26,.55);z-index:60;display:grid;place-items:center;padding:16px}
  .modal[hidden]{display:none}
  .mbox{background:#fff;border-radius:16px;max-width:420px;width:100%;padding:22px;max-height:calc(100vh - 32px);overflow:auto}
  .mbox h2{font-family:'DM Serif Display',serif;font-size:24px;color:var(--deep)}
  .mbox label{display:block;font-size:12px;font-weight:700;color:var(--muted);margin-top:12px}
  .mbox input,.mbox textarea{display:block;width:100%;margin-top:4px;border:1px solid var(--line);border-radius:9px;padding:10px 12px;font:inherit;font-size:16px;font-weight:400;color:var(--ink);background:#fff}
  .mbox textarea{min-height:90px;resize:vertical}
  .mbox .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
  .mbox .row2{display:flex;gap:8px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap}
  .mbox .msg{font-size:13px;margin-top:10px;color:#8a3b2e}
  .mbox .ok{color:var(--jade);font-weight:600}
  a.navlink{text-decoration:none;display:inline-block}
{{BRANDCSS}}
</style>
</head>
<body>

<div class="demobar"><span class="pill">Demo</span> {{DEMOBAR}}</div>

<div class="nav"><div class="in">
  <div class="jrow"><span class="brand">{{BRAND}}</span>
    <div class="navright">{{NAVCTA}}</div>
  </div>
  <div class="jsw"><button class="jbtn buy on" data-jb="buy">⌂ Buying a home</button><button class="jbtn sell" data-jb="sell">⇧ Selling my home</button></div>
  <div class="tabline"><div class="tabs" data-journey="buy" id="tabs">
    <button class="tab active" data-tab="today" data-journey="both">Today</button>
    <button class="tab" data-tab="homes" data-journey="buy">Homes &amp; Tours</button>
    <button class="tab" data-tab="commute" data-journey="buy">Commute</button>
    <button class="tab" data-tab="calc" data-journey="buy">Calculators</button>
    <button class="tab" data-tab="listing" data-journey="sell">Your listing</button>
    <button class="tab" data-tab="roadmap" data-journey="both">Roadmap</button>
    <button class="tab" data-tab="resources" data-journey="both">Resources</button>
  </div></div>
</div></div>

<div class="wrap">

  <!-- TODAY -->
  <div data-sec="today">
    <h1 id="greet">Welcome back, Jordan &amp; Casey.</h1>
    <p class="sub" id="greetsub">Your home search, thoughtfully organized. Here's where things stand.</p>
    <div id="todayBody"></div>
  </div>

  <!-- HOMES -->
  <div data-sec="homes" hidden>
    <h1>Homes &amp; Tours</h1>
    <p class="sub">Every home we've looked at, in one place. Rate each one and your favorites rise to the top.</p>
    <div class="sortbar"><button class="son on" data-sort="top">Top picks</button><button class="son" data-sort="lo">Price: low → high</button><button class="son" data-sort="hi">Price: high → low</button></div>
    <div id="homeList"></div>
  </div>

  <!-- COMMUTE -->
  <div data-sec="commute" hidden>
    <h1>Compare commutes</h1>
    <p class="sub">Drive times from each home to the places that matter to you. Add your own, then compare.</p>
    <div class="card" style="margin-top:16px"><span class="klabel">Your places</span>
      <div style="margin-top:10px">
        <div class="cmrow"><input class="cmin" value="Work — downtown Denver" readonly style="max-width:none"></div>
        <div class="cmrow"><input class="cmin" value="Lincoln Elementary" readonly></div>
        <div class="cmrow"><input class="cmin" value="The gym — Wash Park" readonly></div>
      </div>
      <button class="btn" id="cmRun" style="margin-top:6px">Compare commutes</button><span class="status" id="cmStatus"></span>
      <div id="cmResults" style="margin-top:14px"></div>
      <p class="why" style="margin-top:10px">Driving times from typical conditions — a feel for the trade-offs, not live traffic.</p>
    </div>
  </div>

  <!-- CALCULATORS -->
  <div data-sec="calc" hidden>
    <h1>Calculators</h1>
    <p class="sub">Run the real numbers on the homes you're weighing — monthly payment, what you can afford, and cash to close.</p>
    <div class="card" style="margin-top:16px"><span class="klabel">Your assumptions</span>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
        <label class="f" style="flex:1;min-width:90px">Down %<input class="cmin cA" id="caDown" value="20"></label>
        <label class="f" style="flex:1;min-width:90px">Rate %<input class="cmin cA" id="caRate" value="6.5"></label>
        <label class="f" style="flex:1;min-width:90px">Term (yrs)<input class="cmin cA" id="caTerm" value="30"></label>
        <label class="f" style="flex:1;min-width:90px">Tax %/yr<input class="cmin cA" id="caTax" value="0.55"></label>
        <label class="f" style="flex:1;min-width:90px">Insurance $/mo<input class="cmin cA" id="caIns" value="90"></label>
      </div>
    </div>
    <div class="ctabs"><button class="ctb on" data-ct="compare">Compare homes</button><button class="ctb" data-ct="payment">Monthly payment</button><button class="ctb" data-ct="afford">What can I afford</button><button class="ctb" data-ct="closing">Closing costs</button></div>
    <div class="card cp" data-cp="compare"><div id="cmpOut" style="overflow-x:auto"></div></div>
    <div class="card cp" data-cp="payment" hidden><label class="f">Home price<input class="cmin" id="pmPrice" value="625000"></label><div id="pmOut" style="margin-top:12px"></div></div>
    <div class="card cp" data-cp="afford" hidden><div style="display:flex;gap:10px;flex-wrap:wrap"><label class="f" style="flex:1;min-width:120px">Annual income<input class="cmin" id="afInc" value="165000"></label><label class="f" style="flex:1;min-width:120px">Monthly debts<input class="cmin" id="afDebt" value="650"></label></div><div id="afOut" style="margin-top:12px"></div></div>
    <div class="card cp" data-cp="closing" hidden><label class="f">Home price<input class="cmin" id="clPrice" value="625000"></label><div id="clOut" style="margin-top:12px"></div></div>
  </div>

  <!-- LISTING (seller) -->
  <div data-sec="listing" hidden>
    <h1>Your listing</h1>
    <div class="prop" style="margin-top:14px"><div class="ph"></div><div class="bd"><div class="row"><div><div class="addr">1247 Lowry Blvd</div><div class="meta">3 bd · 2 ba · 1,850 sqft · Denver</div></div><div class="price">$650,000</div></div>
      <div style="margin-top:10px"><span class="chip" style="background:var(--jade);color:#fff;border-color:var(--jade)">Active</span><span class="chip">12 days on market</span><span class="chip">1 offer</span></div></div></div>
    <div class="card" style="margin-top:14px"><span class="klabel">What's happening</span>
      <div style="margin-top:10px">
        <div class="row" style="border-top:0;padding:8px 0"><span style="font-weight:600">Offer received — $642,000</span><span class="why">2 days ago</span></div>
        <div class="row" style="border-top:1px solid var(--line);padding:8px 0"><span>Showing · great feedback on the kitchen</span><span class="why">3 days ago</span></div>
        <div class="row" style="border-top:1px solid var(--line);padding:8px 0"><span>Open house · 14 groups through</span><span class="why">5 days ago</span></div>
        <div class="row" style="border-top:1px solid var(--line);padding:8px 0"><span>Professional photos live · listing published</span><span class="why">8 days ago</span></div>
      </div>
    </div>
  </div>

  <!-- ROADMAP -->
  <div data-sec="roadmap" hidden>
    <h1>Your roadmap</h1>
    <p class="sub" id="rmSub">Where you are, and what's ahead.</p>
    <div id="stepperWrap"></div>
    <div class="card" style="margin-top:16px"><div class="row"><span class="klabel">Milestones &amp; key dates</span></div>
      <div class="row" style="margin-top:10px"><span style="font-weight:600">Pre-approval valid through</span><span class="why">Dec 1</span></div>
      <div class="row" style="margin-top:10px"><span style="font-weight:600">Saturday tour</span><span class="why">10:00 AM</span></div>
    </div>
  </div>

  <!-- RESOURCES -->
  <div data-sec="resources" hidden>
    <h1>Resources</h1>
    <p class="sub">Guides and helpful materials — and the real-estate words you'll run into, in plain language.</p>
    <div class="card" style="margin-top:16px"><span class="klabel">Guide · sample</span><div style="font-weight:700;font-size:16px;margin-top:4px" id="gTitle">The Denver buyer's guide</div><div class="why" style="margin-top:2px" id="gSub">Neighborhoods, the numbers, and the steps</div><div class="why" style="margin-top:6px">{{GUIDE_NOTE}}</div></div>
    <div class="card" style="margin-top:14px"><span class="klabel">Common terms, explained</span>
      <div style="margin-top:10px" id="glossBody"></div>
    </div>
    <div class="card" style="margin-top:14px"><span class="klabel">{{SHARE_TITLE}}</span><div class="why" style="margin:4px 0 10px">{{SHARE_SUB}}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn small" id="shareBtn">{{SHARE_LABEL}}</button><button class="btn small ghost" id="introBtn">Copy intro</button><span class="status" id="shareStatus"></span></div>
    </div>
  </div>

  <!-- agent bar -->
  <div class="agentbar" id="agentbar">{{AGENTBAR}}</div>

  <!-- CTA -->
  <div class="cta">{{CTA}}</div>

  <div style="text-align:center;color:var(--muted);font-size:12px;margin-top:22px">{{FOOT}}</div>
  {{LEGAL}}
</div>

{{MODAL}}
<script>var CFG={{CFG}};</script>
<script>
(function(){
  // ---- sample homes ----
  var HOMES=[
    {id:'h1',addr:'1247 Lowry Blvd',ph:'',price:625000,beds:3,baths:2,sqft:1850,react:'love',others:[{n:'Casey',r:'love'}]},
    {id:'h2',addr:'884 Tennyson St',ph:'b',price:699000,beds:3,baths:3,sqft:2100,react:null,others:[{n:'Casey',r:'maybe'}]},
    {id:'h3',addr:'2210 S Gaylord St',ph:'c',price:575000,beds:2,baths:2,sqft:1500,react:null,others:[{n:'Casey',r:'love'}]},
    {id:'h4',addr:'455 Utica St',ph:'d',price:650000,beds:4,baths:2,sqft:1980,react:null,others:[]}
  ];
  var RV={love:2,maybe:1,pass:0};
  var fmt=function(n){return '$'+Math.round(n).toLocaleString();};
  function avg(h){var v=[];if(h.react)v.push(RV[h.react]);h.others.forEach(function(o){v.push(RV[o.r]);});if(!v.length)return null;return v.reduce(function(a,b){return a+b;},0)/v.length;}
  var SORT='top';
  function homeCard(h){
    var a=avg(h);var ppsf=h.sqft?('$'+Math.round(h.price/h.sqft)+'/sqft'):'';
    var chips=h.others.map(function(o){return '<span class="chip" style="padding:3px 9px;font-size:11px">'+(o.r==='love'?'♥':o.r==='maybe'?'◐':'✕')+' '+o.n+'</span>';}).join('');
    return '<div class="prop" data-home="'+h.id+'"><div class="ph '+h.ph+'"></div><div class="bd"><div class="row"><div><div class="addr">'+h.addr+'</div><div class="meta">'+h.beds+' bd · '+h.baths+' ba · '+h.sqft.toLocaleString()+' sqft · '+ppsf+'</div></div><div class="price">'+fmt(h.price)+'</div></div>'+
      '<div class="react" data-rx="'+h.id+'"><button data-r="love"'+(h.react==='love'?' class="on"':'')+'>♥ Love</button><button data-r="maybe"'+(h.react==='maybe'?' class="on"':'')+'>◐ Maybe</button><button data-r="pass"'+(h.react==='pass'?' class="on"':'')+'>✕ Pass</button></div>'+
      '<div class="grp">'+(a!=null?'<span class="avg">'+a.toFixed(1)+'</span>group pick · ':'')+(chips||'<span class="why">Be the first to rate this one.</span>')+'</div>'+
      '</div></div>';
  }
  function renderHomes(){
    var el=document.getElementById('homeList');if(!el)return;
    var arr=HOMES.slice();
    if(SORT==='lo')arr.sort(function(a,b){return a.price-b.price;});
    else if(SORT==='hi')arr.sort(function(a,b){return b.price-a.price;});
    else arr.sort(function(a,b){var x=avg(a),y=avg(b);return (y==null?-1:y)-(x==null?-1:x);});
    el.innerHTML=arr.map(homeCard).join('');
  }
  renderHomes();
  document.addEventListener('click',function(e){
    var rb=e.target.closest&&e.target.closest('.react button');
    if(rb){var id=rb.parentNode.getAttribute('data-rx');var r=rb.getAttribute('data-r');var h=HOMES.filter(function(x){return x.id===id;})[0];if(h){h.react=(h.react===r?null:r);renderHomes();}return;}
    var sb=e.target.closest&&e.target.closest('.son');
    if(sb){SORT=sb.getAttribute('data-sort');document.querySelectorAll('.son').forEach(function(b){b.classList.toggle('on',b===sb);});renderHomes();return;}
  });

  // ---- today (journey-aware home page) ----
  var TODAY={
    buy:{
      note:"Great news — I lined up three homes for Saturday that hit almost everything on your list. Rate the ones below so I know where to focus. Excited for you two!",
      steps:[["Get pre-approved with your lender",true],["Rate Saturday's three homes",false],["Confirm your must-haves vs. nice-to-haves",false],["Tour Saturday at 10am — meet at the first home",false]]
    },
    sell:{
      note:"We have an offer in — $642,000, strong buyer, clean terms. I'll call you this afternoon so we can walk through it together. The market's responding exactly how we hoped.",
      steps:[["Sign the listing agreement",true],["Finalize staging & professional photos",true],["Review the $642,000 offer together",false],["Decide: accept, counter, or wait for more",false]]
    }
  };
  function buildToday(j){
    var d=TODAY[j]||TODAY.buy;var el=document.getElementById('todayBody');if(!el)return;
    var done=d.steps.filter(function(s){return s[1];}).length;
    el.innerHTML='<div class="card" style="margin-top:16px"><span class="klabel">Latest from '+CFG.from+'</span><div class="note">'+d.note+'</div></div>'+
      '<div class="card" style="margin-top:14px" id="todaySteps"><div class="row"><span class="klabel">Your next steps</span><span class="klabel" id="tTally">'+done+'/'+d.steps.length+' done</span></div>'+
      '<div class="bar"><i id="tFill" style="width:'+Math.round(done/d.steps.length*100)+'%"></i></div>'+
      d.steps.map(function(s){return '<button class="chk'+(s[1]?' done':'')+'" data-step><span class="m">'+(s[1]?'✓':'')+'</span><span>'+s[0]+'</span></button>';}).join('')+'</div>';
  }

  // ---- glossary (journey-aware) ----
  var GLOSS={
    buy:[
      ['Earnest money',"A good-faith deposit (often ~1%) you put down when your offer is accepted. It's held in escrow and credited toward your purchase at closing."],
      ['Contingency',"A condition in the contract that protects you — inspection, appraisal, financing. If it's not met, you can renegotiate or walk away."],
      ['Appraisal',"A licensed, independent valuation your lender requires to confirm the home is worth the loan amount."],
      ['Under contract',"You and the seller have a signed agreement and are working through the contingencies toward closing."],
      ['Closing costs',"The fees to finalize your loan and purchase — usually about 2–3% of the price for buyers, on top of your down payment."]
    ],
    sell:[
      ['Listing agreement',"The contract between you and the brokerage that authorizes us to market and sell your home, and sets the commission and terms."],
      ['Comparative market analysis (CMA)',"A pricing study of recent nearby sales we use to set a list price that attracts strong offers without leaving money on the table."],
      ['Contingency',"A condition in the buyer's offer — inspection, appraisal, financing. We review these together so you know what each offer really commits to."],
      ['Appraisal',"The buyer's lender orders a valuation to confirm the home supports the loan. If it comes in low, we have options — I'll walk you through them."],
      ['Net proceeds',"What you actually walk away with after the mortgage payoff, commissions, and closing costs come out of the sale price."]
    ]
  };
  function buildGloss(j){
    var arr=GLOSS[j]||GLOSS.buy;var el=document.getElementById('glossBody');if(!el)return;
    el.innerHTML=arr.map(function(t){return '<details class="gterm"><summary>'+t[0]+'</summary><div class="gdef">'+t[1]+'</div></details>';}).join('');
  }

  // ---- tabs + journey ----
  function show(id){document.querySelectorAll('[data-sec]').forEach(function(s){s.hidden=s.getAttribute('data-sec')!==id;});document.querySelectorAll('.tab').forEach(function(t){t.classList.toggle('active',t.getAttribute('data-tab')===id);});window.scrollTo(0,0);}
  function setJourney(j){document.getElementById('tabs').setAttribute('data-journey',j);document.querySelectorAll('[data-jb]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-jb')===j);});
    document.getElementById('greetsub').textContent=j==='sell'?'Your sale, thoughtfully managed. Here’s where things stand.':'Your home search, thoughtfully organized. Here’s where things stand.';
    document.getElementById('gTitle').textContent=j==='sell'?"The Denver seller's guide":"The Denver buyer's guide";
    document.getElementById('gSub').textContent=j==='sell'?'Pricing, prep, and what to expect — tap to open →':'Neighborhoods, the numbers, and the steps — tap to open →';
    buildToday(j); buildStepper(j); buildGloss(j); show('today');
  }
  document.addEventListener('click',function(e){
    var jb=e.target.closest&&e.target.closest('[data-jb]');if(jb){setJourney(jb.getAttribute('data-jb'));return;}
    var tb=e.target.closest&&e.target.closest('.tab');if(tb){show(tb.getAttribute('data-tab'));return;}
    var cb=e.target.closest&&e.target.closest('[data-contact]');if(cb){openContact();return;}
    var st=e.target.closest&&e.target.closest('[data-step]');if(st){st.classList.toggle('done');var m=st.querySelector('.m');m.textContent=st.classList.contains('done')?'✓':'';var card=document.getElementById('todaySteps');var all=card.querySelectorAll('[data-step]');var d=card.querySelectorAll('[data-step].done').length;document.getElementById('tTally').textContent=d+'/'+all.length+' done';document.getElementById('tFill').style.width=Math.round(d/all.length*100)+'%';return;}
  });

  // ---- stepper ----
  function buildStepper(j){
    var el=document.getElementById('stepperWrap');if(!el)return;
    var buy=[['01','Pre-approved','done'],['02','Touring','now'],['03','Make an offer',''],['04','Under contract',''],['05','Closing','']];
    var sell=[['01','Prep & price','done'],['02','Live on market','done'],['03','Showings','now'],['04','Offers',''],['05','Under contract',''],['06','Closing','']];
    var arr=j==='sell'?sell:buy;
    el.innerHTML='<div class="stepper">'+arr.map(function(s){return '<div class="st '+s[2]+'"><div class="n">'+s[0]+'</div><div class="t">'+s[1]+'</div></div>';}).join('')+'</div>';
  }
  buildToday('buy'); buildStepper('buy'); buildGloss('buy');

  // ---- commute ----
  var CM=document.getElementById('cmRun');
  if(CM)CM.addEventListener('click',function(){
    var stt=document.getElementById('cmStatus');stt.textContent='Estimating…';CM.disabled=true;
    setTimeout(function(){stt.textContent='';CM.disabled=false;
      var rows=[['1247 Lowry Blvd',14,9,7],['884 Tennyson St',22,16,12],['2210 S Gaylord St',11,13,5],['455 Utica St',26,8,18]];
      var h='<table><thead><tr><th>Home</th><th>Work</th><th>School</th><th>Gym</th></tr></thead><tbody>'+
        rows.map(function(r){return '<tr><td style="font-weight:600">'+r[0]+'</td><td style="text-align:center">'+r[1]+' min</td><td style="text-align:center">'+r[2]+' min</td><td style="text-align:center">'+r[3]+' min</td></tr>';}).join('')+'</tbody></table>';
      document.getElementById('cmResults').innerHTML='<div style="overflow-x:auto">'+h+'</div>';
    },700);
  });

  // ---- calculators ----
  function num(x){var n=parseFloat(String(x||'').replace(/[^0-9.]/g,''));return isFinite(n)?n:0;}
  function A(){return {down:num(gv('caDown')),rate:num(gv('caRate')),term:num(gv('caTerm'))||30,tax:num(gv('caTax')),ins:num(gv('caIns'))};}
  function gv(id){var e=document.getElementById(id);return e?e.value:'';}
  function pi(loan,rate,yrs){var r=rate/100/12,n=yrs*12;if(r<=0)return n?loan/n:0;return loan*r/(1-Math.pow(1+r,-n));}
  function pay(price){var a=A();var dn=price*a.down/100,loan=price-dn;var P=pi(loan,a.rate,a.term);var tax=price*a.tax/100/12;var pmi=a.down<20?loan*0.005/12:0;return {dn:dn,loan:loan,pi:P,tax:tax,ins:a.ins,pmi:pmi,total:P+tax+a.ins+pmi};}
  function renderCompare(){var el=document.getElementById('cmpOut');if(!el)return;
    var h='<table><thead><tr><th>Home</th><th>Price</th><th>$/sqft</th><th>Est. monthly</th></tr></thead><tbody>'+
      HOMES.map(function(x){var p=pay(x.price);return '<tr><td style="font-weight:600">'+x.addr+'</td><td style="text-align:center">'+fmt(x.price)+'</td><td style="text-align:center">$'+Math.round(x.price/x.sqft)+'</td><td style="text-align:center;font-weight:700;color:var(--jade)">'+fmt(p.total)+'/mo</td></tr>';}).join('')+'</tbody></table>';
    el.innerHTML=h;}
  function renderPay(){var o=document.getElementById('pmOut');if(!o)return;var p=pay(num(gv('pmPrice')));function r(l,v,b){return '<div class="row" style="padding:5px 0'+(b?';border-top:1px solid var(--line);margin-top:4px':'')+'"><span'+(b?' style="font-weight:700"':' class="why"')+'>'+l+'</span><span'+(b?' style="font-weight:700"':'')+'>'+v+'</span></div>';}
    o.innerHTML=r('Principal & interest',fmt(p.pi))+r('Property tax',fmt(p.tax))+r('Insurance',fmt(p.ins))+(p.pmi?r('PMI',fmt(p.pmi)):'')+r('Total monthly',fmt(p.total)+'/mo',true)+'<p class="why" style="margin-top:8px">'+fmt(p.dn)+' down · '+fmt(p.loan)+' loan.</p>';}
  function renderAfford(){var o=document.getElementById('afOut');if(!o)return;var inc=num(gv('afInc')),debt=num(gv('afDebt'));var maxP=inc/12*0.43-debt;if(maxP<=0){o.innerHTML='<p class="why">Try adjusting the numbers.</p>';return;}var lo=0,hi=5000000;for(var i=0;i<40;i++){var m=(lo+hi)/2;if(pay(m).total>maxP)hi=m;else lo=m;}var p=pay(lo);
    o.innerHTML='<div style="text-align:center;padding:6px 0"><div class="why">Comfortable price</div><div class="serif" style="font-size:30px;color:var(--jade)">'+fmt(lo)+'</div></div><div class="row" style="padding:4px 0"><span class="why">Est. monthly</span><span>'+fmt(p.total)+'/mo</span></div><div class="row" style="padding:4px 0"><span class="why">Down payment</span><span>'+fmt(p.dn)+'</span></div>';}
  function renderClose(){var o=document.getElementById('clOut');if(!o)return;var price=num(gv('clPrice'));var a=A();var dn=price*a.down/100,loan=price-dn;var lo=loan*0.01+price*0.005+price*0.0015+price*a.tax/100/12*3+a.ins*12*0.8,hi=lo*1.25;function r(l,v,b){return '<div class="row" style="padding:5px 0'+(b?';border-top:1px solid var(--line);margin-top:4px':'')+'"><span'+(b?' style="font-weight:700"':' class="why"')+'>'+l+'</span><span'+(b?' style="font-weight:700"':'')+'>'+v+'</span></div>';}
    o.innerHTML=r('Down payment',fmt(dn))+r('Est. closing costs',fmt(lo)+' – '+fmt(hi))+r('Est. cash to close',fmt(dn+lo)+' – '+fmt(dn+hi),true);}
  function renderCalc(){renderCompare();renderPay();renderAfford();renderClose();}
  document.addEventListener('input',function(e){if(e.target.classList&&(e.target.classList.contains('cmin')||e.target.classList.contains('cA')))renderCalc();});
  document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.ctb');if(!c)return;var t=c.getAttribute('data-ct');document.querySelectorAll('.ctb').forEach(function(b){b.classList.toggle('on',b===c);});document.querySelectorAll('.cp').forEach(function(p){p.hidden=p.getAttribute('data-cp')!==t;});});
  renderCalc();
})();
</script>
<script>
(function(){
  var m=document.getElementById('contactModal');
  window.openContact=function(){ if(!m){ if(CFG.book) location.href=CFG.book; return; } m.hidden=false; var f=m.querySelector('input[name=name]'); if(f) setTimeout(function(){f.focus();},30); };
  function close(){ if(m) m.hidden=true; }
  if(m){
    m.addEventListener('click',function(e){ if(e.target===m||e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
    var form=m.querySelector('form'), out=m.querySelector('.msg');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var fd=new FormData(form), body={source:'demo-hub',slug:CFG.slug,action:'request'};
      ['name','email','phone','message','website'].forEach(function(k){ body[k]=String(fd.get(k)||'').trim(); });
      if(!body.name){ out.className='msg'; out.textContent='Please add your name.'; return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)){ out.className='msg'; out.textContent='Please add a valid email.'; return; }
      var b=form.querySelector('button[type=submit]'); b.disabled=true; b.textContent='Sending...'; out.textContent='';
      fetch(CFG.api+'/api/lead-capture',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})
        .then(function(r){ return r.json().catch(function(){return {};}).then(function(j){ return {ok:r.ok&&j.ok, j:j}; }); })
        .then(function(x){
          if(x.ok){ form.innerHTML='<p class="ok">Thanks, '+String(body.name).split(' ')[0].replace(/[<>&]/g,'')+'. Your message is on its way to '+CFG.first+'.</p><p class="why" style="margin-top:6px">You\'ll get a confirmation email too.</p><div class="row2"><button type="button" class="btn" data-close>Close</button></div>'; }
          else { b.disabled=false; b.textContent='Send'; out.className='msg'; out.textContent=(x.j&&x.j.error)||'Something went wrong. Please call or email instead.'; }
        })
        .catch(function(){ b.disabled=false; b.textContent='Send'; out.className='msg'; out.textContent='Network error. Please try again.'; });
    });
  }
  var st=document.getElementById('shareStatus');
  function copy(t,msg){ try{ navigator.clipboard.writeText(t).then(function(){ st.textContent=msg; setTimeout(function(){st.textContent='';},2200); },function(){ prompt('Copy this:',t); }); }catch(e){ prompt('Copy this:',t); } }
  var sb=document.getElementById('shareBtn'); if(sb) sb.addEventListener('click',function(){
    if(navigator.share){ navigator.share({title:CFG.shareTitle,text:CFG.intro,url:CFG.shareUrl}).catch(function(){}); }
    else copy(CFG.shareUrl,'Link copied');
  });
  var ib=document.getElementById('introBtn'); if(ib) ib.addEventListener('click',function(){ copy(CFG.intro+' '+CFG.shareUrl,'Intro copied'); });
})();
</script>
</body>
</html>
`;
// Client hub demo — a sample of the client hub, served at:
//   /demo          generic (recruiting): every call to action goes to Emilie about joining Jade
//   /demo/<slug>   one agent's own demo: their name, photo, colours, and Contact / Call / Text /
//                  Email / Book that really reach them. <slug> is the agent's booking name.
// The hdPage itself is hub-demo.html (sample homes, roadmap, calculators); this file fills in
// who it belongs to. Agent details come from the app's public /api/agent-demo.

const HD_APP = 'https://agentapp.jaderealestate.com';
const HD_CLIENT = 'https://client.jaderealestate.com';
const HD_EMILIE_BOOK = HD_CLIENT + '/book/emilie?src=client-demo';
const HD_CAREERS = 'https://careers.jaderealestate.com';
const HD_LEGAL = 'Jade Real Estate is a trade name of KCWL Real Estate Brokerage Group LLC, a licensed Colorado real estate brokerage, 2570 Lawrence St Unit 104, Denver, CO 80205. Equal Housing Opportunity.';

const hdEsc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hdJson = (v) => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const hdHttps = (u) => (/^https:\/\/[^\s"'<>]+$/i.test(String(u || '')) ? String(u) : '');
const hdTel = (p) => String(p || '').replace(/[^0-9+]/g, '');
const hdInitials = (n) => String(n || '').trim().split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase() || 'J';
function hdMono(name, color) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" hdFill="' + color + '"/><text x="50%" y="55%" dominant-baseline="central" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="30" hdFill="#f2efeb">' + hdEsc(hdInitials(name)) + '</text></svg>';
  return '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + encodeURIComponent(svg) + '">';
}
// Only use an agent's colour for buttons and headings when white text stays readable on it.
function hdDark(hex) {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || ''); if (!m) return false;
  const lin = (v) => { v = parseInt(v, 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = 0.2126 * lin(m[1]) + 0.7152 * lin(m[2]) + 0.0722 * lin(m[3]);
  return (1.05 / (L + 0.05)) >= 4.5;
}

function hdFill(map) {
  return HUB.replace(/\{\{([A-Z_]+)\}\}/g, (m, k) => (Object.prototype.hasOwnProperty.call(map, k) ? map[k] : ''));
}
const hdPage = (html, cache) => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': cache || 'no-store' } });

function renderGenericHubDemo() {
  return hdFill({
    TITLE: 'The Jade client hub · Live demo',
    DESC: 'A live demo of the client hub every Jade Real Estate agent gives their clients.',
    FAVICON: hdMono('Jade', '#335143'),
    BRANDCSS: '',
    DEMOBAR: 'The client hub every Jade agent gives their clients. <b>Click anything</b>. Sample data.',
    BRAND: 'Jade Real Estate',
    NAVCTA: '<a class="navlink" href="' + hdEsc(HD_EMILIE_BOOK) + '" target="_blank" rel="noopener">Talk with Emilie</a>',
    GUIDE_NOTE: 'Agents share their own guides here.',
    SHARE_TITLE: 'Know an agent who would want this?',
    SHARE_SUB: 'Send them this demo.',
    SHARE_LABEL: 'Share this demo',
    AGENTBAR: '<div class="av">ES</div><div><div class="nm">Emilie Smith</div><div class="sb">Marketing &amp; Recruiting, Jade Real Estate</div></div>'
      + '<div class="bb"><a href="' + hdEsc(HD_EMILIE_BOOK) + '" target="_blank" rel="noopener">Book a conversation</a><a class="g" href="' + hdEsc(HD_CAREERS) + '" target="_blank" rel="noopener">About Jade</a></div>',
    CTA: '<h2 class="serif">Want this for your clients?</h2><p>Every Jade agent gives their clients a hub like this, built from the Jade agent app. Talk with Emilie about what it would look like for your business.</p>'
      + '<div style="margin-top:14px"><a class="btn" href="' + hdEsc(HD_EMILIE_BOOK) + '" target="_blank" rel="noopener">Book a conversation with Emilie</a></div>',
    FOOT: '<span class="serif" style="font-style:italic;color:var(--jade)">Jade Real Estate</span> · A live demo of the client experience · Sample data',
    LEGAL: '<p class="legal">' + hdEsc(HD_LEGAL) + '</p>',
    MODAL: '',
    CFG: hdJson({ from: 'your agent', first: 'Emilie', slug: '', api: HD_APP, book: HD_EMILIE_BOOK, shareTitle: 'The Jade client hub', shareUrl: HD_CLIENT + '/demo', intro: 'Take a look at the client hub Jade Real Estate agents give their clients:' }),
  });
}

function renderAgentHubDemo(slug, a, bookable) {
  const name = a.name || 'Your Jade agent';
  const first = a.first || name;
  const phone = hdTel(a.phone);
  const email = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(a.email || '') ? a.email : '';
  const photo = hdHttps(a.photo);
  const logo = hdHttps(a.logo);
  const book = bookable ? HD_CLIENT + '/book/' + encodeURIComponent(slug) + '?src=demo-hub' : '';
  const shareUrl = HD_CLIENT + '/demo/' + encodeURIComponent(slug);
  const color = hdDark(a.primary) ? a.primary : '#335143';
  const sub = [a.title, a.business || 'Jade Real Estate'].filter(Boolean).join(' · ');
  const btns = []
    .concat(phone ? ['<a href="sms:' + hdEsc(phone) + '">Text ' + hdEsc(first) + '</a>', '<a class="g" href="tel:' + hdEsc(phone) + '">Call</a>'] : [])
    .concat(email ? ['<a class="g" href="mailto:' + hdEsc(email) + '">Email</a>'] : [])
    .concat(['<button type="button" data-contact>Send a message</button>'])
    .concat(book ? ['<a class="g" href="' + hdEsc(book) + '" target="_blank" rel="noopener">Book a time</a>'] : []);
  const modal = '<div class="modal" id="contactModal" hidden role="dialog" aria-modal="true" aria-labelledby="cmTitle"><div class="mbox">'
    + '<h2 id="cmTitle">Contact ' + hdEsc(first) + '</h2>'
    + '<p class="why" style="margin-top:4px">' + hdEsc(first) + ' will get your message right away and reply personally.</p>'
    + '<form novalidate>'
    + '<label>Your name<input name="name" autocomplete="name" maxlength="120" required></label>'
    + '<label>Email<input name="email" type="email" autocomplete="email" maxlength="160" required></label>'
    + '<label>Phone (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>'
    + '<label>Message (optional)<textarea name="message" maxlength="1000" placeholder="Buying, selling, or just have a question?"></textarea></label>'
    + '<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>'
    + '<p class="msg" role="status"></p>'
    + '<div class="row2"><button type="button" class="btn ghost" data-close>Cancel</button><button type="submit" class="btn">Send</button></div>'
    + '</form></div></div>';
  return hdFill({
    TITLE: hdEsc(name) + ' · Client hub demo',
    DESC: 'A sample of the client hub ' + hdEsc(name) + ' gives every client, with Jade Real Estate.',
    FAVICON: hdMono(name, color),
    BRANDCSS: color !== '#335143' ? '  :root{--jade:' + color + '}' : '',
    DEMOBAR: 'A sample of the client hub ' + hdEsc(first) + ' gives every client. <b>Click anything</b>. Sample data.',
    BRAND: logo ? '<img src="' + hdEsc(logo) + '" alt="' + hdEsc(name) + '" style="max-height:34px;max-width:180px;display:block">' : hdEsc(name),
    NAVCTA: '<button class="navlink" type="button" data-contact>Contact ' + hdEsc(first) + '</button>',
    GUIDE_NOTE: hdEsc(first) + ' shares guides for your move here.',
    SHARE_TITLE: 'Loving the experience?',
    SHARE_SUB: 'Pass my name along. I would love to help the people you care about too.',
    SHARE_LABEL: 'Share ' + hdEsc(first),
    AGENTBAR: '<div class="av">' + (photo ? '<img src="' + hdEsc(photo) + '" alt="">' : hdEsc(hdInitials(name))) + '</div><div><div class="nm">' + hdEsc(name) + '</div><div class="sb">' + hdEsc(sub) + '</div></div>'
      + '<div class="bb">' + btns.join('') + '</div>',
    CTA: '<h2 class="serif">Want this for your move?</h2><p>This is the hub every one of my clients gets: organized, personal, and always up to date. Let\'s talk about getting you set up.</p>'
      + '<div style="margin-top:14px"><button type="button" class="btn" data-contact>Start the conversation</button></div>',
    FOOT: hdEsc(name) + ' · <span class="serif" style="font-style:italic;color:var(--jade)">Jade Real Estate</span> · Sample data',
    LEGAL: '<p class="legal">' + hdEsc(name) + ' is a licensed real estate broker in the State of Colorado. ' + hdEsc(HD_LEGAL) + '</p>',
    MODAL: modal,
    CFG: hdJson({ from: first, first, slug, api: HD_APP, book, shareTitle: name + ' · Jade Real Estate', shareUrl, intro: 'I recommend ' + name + ' at Jade Real Estate. Here is what working with ' + first + ' looks like:' }),
  });
}

async function handleHubDemo(parts, env, notFound) {
  const slug = decodeURIComponent(parts[1] || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60);
  if (!slug) return hdPage(renderGenericHubDemo(), 'public, max-age=300');
  const api = (env && env.AGENT_API) || HD_APP;
  let j = null;
  try { const r = await fetch(api + '/api/agent-demo?slug=' + encodeURIComponent(slug)); if (r.ok) j = await r.json(); } catch (err) {}
  if (!j || !j.ok || !j.agent) return notFound();
  return hdPage(renderAgentHubDemo(slug, j.agent, !!j.bookable), 'public, max-age=60');
}

export default {
  async fetch(request, env){
    const url=new URL(request.url); const parts=url.pathname.split('/').filter(Boolean);
    const _host=url.hostname.toLowerCase();
    if(!isJadeHost(_host)) return await handleCustomDomain(request,url,_host);
    if(parts[0]==='q'){ return await handleQuestionnaire(parts); }
    if(parts[0]==='f'){ return await handleForm(parts); }
    if(parts[0]==='site'){ return await handlePortalSite(parts, request); }
    if(parts[0]==='w-preview'){ return await handleSitePreview(request); }
    if(parts[0]==='w'){ return await handleAgentSite(parts, 'website'); }
    if(parts[0]==='l'){ return await handleAgentSite(parts, 'linkbio'); }
    if(parts[0]==='g'){ return await handleLanding(parts); }
    if(parts[0]==='book'){ return handleBook(parts); }
    if(parts[0]==='demo'){ return await handleHubDemo(parts, env, notFound); }
    if(parts.length===0){ if(env.ASSETS){try{const res=await env.ASSETS.fetch(request);if(res&&res.status!==404)return res;}catch(e){}} return notFound(); }
    const clientSlug=decodeURIComponent(parts[0]).toLowerCase();
    const _tok=getCookie(request,'sb_at'); const _user=_tok?await getUser(_tok):null;
    if(parts[1]&&parts[1].toLowerCase().endsWith('.ics')){ if(!_user)return notFound(); const _cm=await viewerCanManage(clientSlug,_tok,_user.id); const type=TYPE_BY_SLUG[parts[1].toLowerCase().slice(0,-4)]; const pages=await fetchPages(clientSlug,_tok,_cm); const p=pages.find(x=>x.page_type===type)||pages.find(x=>daysFromContent(x.content||{}).length); if(!p)return notFound(); const dq=url.searchParams.get('d'); const di=(dq!=null&&/^\d+$/.test(dq))?parseInt(dq,10):null; return new Response(buildICS(p.content||{},di),{headers:{'content-type':'text/calendar; charset=utf-8','content-disposition':'attachment; filename="jade-tour.ics"'}}); }
    if(!_user){
      if(parts[1]){ const _pslug=decodeURIComponent(parts[1]).toLowerCase(); const _pub=await fetchPublicPage(clientSlug,_pslug); if(_pub){ const _ag=await fetchAgentCard(_pub.agent_id||''); return new Response(renderPublicPage(_pub,(_ag&&_ag.brand)||{}),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store'}}); } }
      return authResp(!!getCookie(request,'sb_rt'));
    }
    try{
      const _rawManage=await viewerCanManage(clientSlug,_tok,_user.id);
      const _asClient=url.searchParams.get('asclient')==='1';
      const canManage=_rawManage&&!_asClient;
      const pages=await fetchPages(clientSlug,_tok,canManage); if(!pages.length)return noAccessResp();
      let openTab='today'; if(parts[1]&&TYPE_BY_SLUG[parts[1].toLowerCase()])openTab='p-'+parts[1].toLowerCase();
      const cid=(pages[0]&&pages[0].client_id)||'';
      const em=((_user&&_user.email)||'').toLowerCase();
      const meName=(_user&&_user.user_metadata&&(_user.user_metadata.full_name||_user.user_metadata.name))||(em?em.split('@')[0].replace(/^./,c=>c.toUpperCase()):'You');
      const [fb,_prefs,msgs,commute,calc,capex]=await Promise.all([fetchHub(cid,_tok),fetchPrefs(cid,em,_tok),fetchMsgs(cid,_tok),fetchCommute(cid,_tok),fetchCalc(cid,_tok),fetchCapex(cid,_tok)]);
      const _agb=await fetchAgentCard((pages[0]&&pages[0].agent_id)||'');
      const _brand=Object.assign({},(_agb&&_agb.brand)||{}); if(_agb&&_agb.name&&!_brand.fullName)_brand.fullName=_agb.name;
      const vis=_prefs.visibility||'shared';
      const emailPrefs={notes:_prefs.notes,updates:_prefs.updates,homes:_prefs.homes,docs:_prefs.docs};
      return renderApp(pages,clientSlug,openTab,fb,meName,em,vis,msgs,canManage,_brand,_rawManage,_asClient,(_user&&_user.id)||'',commute,calc,capex,emailPrefs);
    }catch(e){ return notFound(); }
  },
};

/* ===== Scheduler booking page (inlined) ===== */
// ===== Scheduler: public booking page (client.jaderealestate.com/book/<slug>) =====
// Thin, self-contained page. All data + booking go through the agentapp Function
// /api/book (service role). Times render in the visitor's own timezone.
const BOOK_APP = 'https://agentapp.jaderealestate.com';
function handleBook(parts) {
  const slug = decodeURIComponent(parts[1] || '').toLowerCase();
  if (!slug) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } });
  return new Response(bookPage(slug), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
function bookPage(slug) {
  // The slug comes from the URL and is written into an inline <script>, so
  // escape anything that could close the tag or start markup.
  const cfg = jsJson({ slug: slug, app: BOOK_APP });
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>Book a time · Jade Real Estate</title>'
    + '<link rel="icon" type="image/png" href="https://agentapp.jaderealestate.com/jade-favicon-32.png">'
    + '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
    + '<link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@1&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">'
    + '<style>'
    + ':root{--jade:#335143;--g2:#546751;--cream:#f2efeb;--sage:#a6b6a4;--ink:#15201a;--line:#e3e7e0;--muted:#78837a}'
    + '*{box-sizing:border-box;margin:0;padding:0}'
    + 'body{font-family:Montserrat,Arial,sans-serif;color:var(--ink);background:var(--cream);line-height:1.5}'
    + '.wrap{max-width:620px;margin:0 auto;padding:28px 18px 60px}'
    + '.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:22px;margin-top:16px}'
    + '.ag{display:flex;align-items:center;gap:14px}'
    + '.ag img{width:56px;height:56px;border-radius:50%;object-fit:cover}'
    + '.ag .ph{width:56px;height:56px;border-radius:50%;background:var(--jade);color:#fff;display:grid;place-items:center;font-family:"DM Serif Display",Georgia,serif;font-style:italic;font-size:24px}'
    + '.ag h1{font-family:"DM Serif Display",Georgia,serif;font-style:italic;font-size:22px;color:var(--jade);font-weight:400}'
    + '.ag p{font-size:13px;color:var(--muted)}'
    + '.aglinks{margin:12px 0 2px;display:flex;flex-wrap:wrap;gap:8px}.aglinks a{font-size:12.5px;font-weight:600;color:#335143;border:1px solid #e3e7e0;border-radius:999px;padding:6px 13px;text-decoration:none}.aglinks a:hover{border-color:#335143}'
    + '.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:.16em;color:var(--muted);font-weight:700;margin-bottom:10px}'
    + '.mt{width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:12px;padding:14px 16px;margin:8px 0;cursor:pointer;transition:.15s}'
    + '.mt:hover{border-color:var(--jade);box-shadow:0 1px 6px rgba(51,81,67,.08)}'
    + '.mt b{font-size:15px;color:var(--ink);display:block}.mt small{color:var(--muted);font-size:12.5px}.mt .d{font-size:12.5px;color:var(--g2);margin-top:4px}'
    + '.row{display:flex;flex-wrap:wrap;gap:8px}'
    + '.chip{border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 13px;cursor:pointer;font-size:13.5px;font-weight:600}'
    + '.chip:hover{border-color:var(--jade)}.chip.on{background:var(--jade);color:#fff;border-color:var(--jade)}'
    + '.slot{border:1px solid var(--line);background:#fff;border-radius:10px;padding:10px 12px;cursor:pointer;font-size:13.5px;font-weight:600;min-width:92px;text-align:center}'
    + '.slot:hover{border-color:var(--jade)}.slot.on{background:var(--jade);color:#fff;border-color:var(--jade)}'
    + 'label{display:block;font-size:12.5px;font-weight:600;color:var(--g2);margin:12px 0 4px}'
    + 'input,textarea{width:100%;border:1px solid var(--line);border-radius:10px;padding:11px 12px;font:inherit;font-size:14.5px;background:#fff}'
    + 'textarea{min-height:72px;resize:vertical}'
    + '.btn{background:var(--jade);color:#fff;border:0;border-radius:10px;padding:13px 18px;font:inherit;font-weight:700;cursor:pointer;margin-top:16px;width:100%}'
    + '.btn:disabled{opacity:.6;cursor:default}'
    + '.link{background:none;border:0;color:var(--g2);font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;margin-top:12px;padding:0}'
    + '.tz{font-size:12px;color:var(--muted);margin:10px 0 2px}'
    + '.ok{text-align:center;padding:10px 0}.ok .big{font-family:"DM Serif Display",Georgia,serif;font-style:italic;font-size:26px;color:var(--jade)}'
    + '.err{color:#9b2c2c;font-size:13px;margin-top:8px}'
    + '.muted{color:var(--muted);font-size:13px}'
    + '.foot{text-align:center;margin-top:26px;color:var(--muted);font-size:12px}'
    + '.foot b{font-family:"DM Serif Display",Georgia,serif;font-style:italic;color:var(--jade);font-weight:400}'
    + '</style></head><body><div class="wrap" id="root"><p class="muted">Loading…</p></div>'
    + '<div class="foot"><b>Jade Real Estate</b></div>'
    + '<script>' + bookScript() + '</script>'
    + '<script>JadeBook(' + cfg + ')</script>'
    + '</body></html>';
}
function bookScript() {
  // Plain ES5-ish client script. No backticks / ${} so it survives worker inlining.
  return [
    'function JadeBook(CFG){',
    ' var APP=CFG.app, SLUG=CFG.slug, root=document.getElementById("root");',
    ' var TZ=(Intl.DateTimeFormat().resolvedOptions().timeZone)||"America/Denver";',
    ' var qs=new URLSearchParams(location.search);',
    ' var META=null, TYPE=null, SLOT=null, SLOTS={};',
    ' function source(){',
    '   var s=(qs.get("src")||qs.get("source")||qs.get("utm_source")||"").toLowerCase().replace(/[^a-z0-9_-]/g,"");',
    '   if(s) return s;',
    '   var r=(document.referrer||"").toLowerCase();',
    '   if(r.indexOf("instagram")>-1) return "instagram";',
    '   if(r.indexOf("facebook")>-1||r.indexOf("fb.")>-1) return "facebook";',
    '   if(r.indexOf("linkedin")>-1) return "social";',
    '   if(r.indexOf("jaderealestate")>-1) return "landing";',
    '   if(r.indexOf("mail")>-1||r.indexOf("newsletter")>-1) return "newsletter";',
    '   return "direct";',
    ' }',
    ' var SRC=source();',
    ' function esc(s){return String(s==null?"":s).replace(/[&<>\\"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c];});}',
    ' function fmtDay(k){var p=k.split("-");var d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2],12,0,0));return new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric"}).format(d);}',
    ' function fmtTime(iso){return new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",timeZone:TZ}).format(new Date(iso));}',
    ' function fmtFull(iso){return new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short",timeZone:TZ}).format(new Date(iso));}',
    ' function head(){var a=META.agent||{};var img=a.photo?("<img src=\\""+esc(a.photo)+"\\" alt=\\"\\">"):("<div class=\\"ph\\">"+esc((a.name||"J").slice(0,1))+"</div>");var lk=(META.links||[]).filter(function(x){return x&&x.url&&x.label;}).map(function(x){return "<a href=\\""+esc(x.url)+"\\" target=\\"_blank\\" rel=\\"noopener\\">"+esc(x.label)+" ↗</a>";}).join("");var lkhtml=lk?("<div class=\\"aglinks\\">"+lk+"</div>"):"";return "<div class=\\"ag\\">"+img+"<div><h1>"+esc(a.name)+"</h1><p>"+esc(a.title||"")+(a.phone?(" · "+esc(a.phone)):"")+"</p></div></div>"+lkhtml;}',
    ' function showErr(m){var e=document.getElementById("err");if(e)e.textContent=m||"";}',
    ' function load(){',
    '   if(qs.get("cancel")) return renderCancel(qs.get("cancel"));',
    '   fetch(APP+"/api/book?slug="+encodeURIComponent(SLUG)).then(function(r){return r.json();}).then(function(j){',
    '     if(!j||!j.ok){root.innerHTML="<div class=\\"card\\"><p class=\\"muted\\">"+esc((j&&j.error)||"This booking page is not available.")+"</p></div>";return;}',
    '     META=j; try{if(META.agent&&/^#[0-9a-fA-F]{3,6}$/.test(META.agent.color||""))document.documentElement.style.setProperty("--jade",META.agent.color);}catch(e){} renderTypes();',
    '   }).catch(function(){root.innerHTML="<div class=\\"card\\"><p class=\\"muted\\">Could not load. Please try again.</p></div>";});',
    ' }',
    ' function renderTypes(){',
    '   var t=(META.meetingTypes||[]);',
    '   if(!t.length){root.innerHTML=head()+"<div class=\\"card\\"><p class=\\"muted\\">"+esc(META.agent.name)+" hasn\\u2019t set up any meeting types yet.</p></div>";return;}',
    '   var h=head()+"<div class=\\"card\\"><div class=\\"eyebrow\\">Choose a meeting</div>";',
    '   for(var i=0;i<t.length;i++){var m=t[i];h+="<button class=\\"mt\\" data-i=\\""+i+"\\"><b>"+esc(m.name)+"</b><small>"+(m.duration||30)+" min"+(m.location?(" · "+esc(m.location)):"")+"</small>"+(m.description?("<div class=\\"d\\">"+esc(m.description)+"</div>"):"")+"</button>";}',
    '   h+="</div>"; root.innerHTML=h;',
    '   var bs=root.querySelectorAll(".mt");for(var k=0;k<bs.length;k++){bs[k].addEventListener("click",function(){TYPE=t[+this.getAttribute("data-i")];loadSlots();});}',
    ' }',
    ' function loadSlots(){',
    '   root.innerHTML=head()+"<div class=\\"card\\"><p class=\\"muted\\">Finding open times\\u2026</p></div>";',
    '   fetch(APP+"/api/book?slug="+encodeURIComponent(SLUG)+"&type="+encodeURIComponent(TYPE.id)).then(function(r){return r.json();}).then(function(j){',
    '     SLOTS=(j&&j.slotsByDate)||{}; renderSlots();',
    '   }).catch(function(){renderSlots();});',
    ' }',
    ' function renderSlots(){',
    '   var days=Object.keys(SLOTS).sort();',
    '   var h=head()+"<div class=\\"card\\"><button class=\\"link\\" id=\\"back\\">\\u2190 Meetings</button><div class=\\"eyebrow\\" style=\\"margin-top:10px\\">"+esc(TYPE.name)+" · "+(TYPE.duration||30)+" min</div>";',
    '   if(!days.length){h+="<p class=\\"muted\\">No open times in the next little while. Please check back, or reach out directly.</p></div>";root.innerHTML=h;document.getElementById("back").addEventListener("click",renderTypes);return;}',
    '   h+="<p class=\\"tz\\">Times shown in your timezone ("+esc(TZ)+")</p>";',
    '   h+="<div class=\\"eyebrow\\" style=\\"margin-top:12px\\">Day</div><div class=\\"row\\" id=\\"days\\">";',
    '   for(var i=0;i<days.length;i++){h+="<button class=\\"chip"+(i===0?" on":"")+"\\" data-k=\\""+days[i]+"\\">"+fmtDay(days[i])+"</button>";}',
    '   h+="</div><div class=\\"eyebrow\\" style=\\"margin-top:14px\\">Time</div><div class=\\"row\\" id=\\"times\\"></div></div>";',
    '   root.innerHTML=h;',
    '   document.getElementById("back").addEventListener("click",renderTypes);',
    '   var dayBtns=root.querySelectorAll("#days .chip");',
    '   function pickDay(k,btn){for(var j=0;j<dayBtns.length;j++)dayBtns[j].classList.remove("on");if(btn)btn.classList.add("on");renderTimes(k);}',
    '   for(var b=0;b<dayBtns.length;b++){(function(btn){btn.addEventListener("click",function(){pickDay(btn.getAttribute("data-k"),btn);});})(dayBtns[b]);}',
    '   renderTimes(days[0]);',
    ' }',
    ' function renderTimes(k){',
    '   var box=document.getElementById("times");var arr=SLOTS[k]||[];var h="";',
    '   for(var i=0;i<arr.length;i++){h+="<button class=\\"slot\\" data-iso=\\""+arr[i]+"\\">"+fmtTime(arr[i])+"</button>";}',
    '   box.innerHTML=h;',
    '   var sb=box.querySelectorAll(".slot");for(var j=0;j<sb.length;j++){sb[j].addEventListener("click",function(){SLOT=this.getAttribute("data-iso");renderForm();});}',
    ' }',
    ' function renderForm(){',
    '   var h=head()+"<div class=\\"card\\"><button class=\\"link\\" id=\\"back\\">\\u2190 Times</button>";',
    '   h+="<div class=\\"eyebrow\\" style=\\"margin-top:10px\\">"+esc(TYPE.name)+"</div>";',
    '   h+="<p style=\\"font-weight:700;color:#335143;margin:2px 0 4px\\">"+esc(fmtFull(SLOT))+"</p>";',
    '   h+="<label>Your name</label><input id=\\"f_name\\" autocomplete=\\"name\\">";',
    '   h+="<label>Email</label><input id=\\"f_email\\" type=\\"email\\" autocomplete=\\"email\\">";',
    '   h+="<label>Phone (optional)</label><input id=\\"f_phone\\" type=\\"tel\\" autocomplete=\\"tel\\">";',
    '   h+="<label>Anything to share? (optional)</label><textarea id=\\"f_notes\\"></textarea>";',
    '   h+="<input id=\\"f_web\\" style=\\"display:none\\" tabindex=\\"-1\\" autocomplete=\\"off\\">";',
    '   h+="<div class=\\"err\\" id=\\"err\\"></div><button class=\\"btn\\" id=\\"go\\">Confirm booking</button></div>";',
    '   root.innerHTML=h;',
    '   document.getElementById("back").addEventListener("click",renderSlots);',
    '   document.getElementById("go").addEventListener("click",submit);',
    ' }',
    ' function submit(){',
    '   showErr("");',
    '   var name=(document.getElementById("f_name").value||"").trim();',
    '   var email=(document.getElementById("f_email").value||"").trim();',
    '   var phone=(document.getElementById("f_phone").value||"").trim();',
    '   var notes=(document.getElementById("f_notes").value||"").trim();',
    '   var web=(document.getElementById("f_web").value||"").trim();',
    '   if(!name){showErr("Please enter your name.");return;}',
    '   if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){showErr("Please enter a valid email.");return;}',
    '   var go=document.getElementById("go");go.disabled=true;go.textContent="Booking\\u2026";',
    '   fetch(APP+"/api/book",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug:SLUG,typeId:TYPE.id,start:SLOT,name:name,email:email,phone:phone,notes:notes,source:SRC,visitorTz:TZ,website:web})}).then(function(r){return r.json();}).then(function(j){',
    '     if(!j||!j.ok){go.disabled=false;go.textContent="Confirm booking";showErr((j&&j.error)||"Could not book \\u2014 please try again.");if(j&&j.error&&/taken/.test(j.error)){setTimeout(loadSlots,1200);}return;}',
    '     renderDone();',
    '   }).catch(function(){go.disabled=false;go.textContent="Confirm booking";showErr("Could not book \\u2014 please try again.");});',
    ' }',
    ' function renderDone(){',
    '   var a=META.agent||{};',
    '   root.innerHTML="<div class=\\"card ok\\"><div class=\\"big\\">You\\u2019re booked</div>"',
    '     +"<p style=\\"margin:12px 0 4px;font-weight:700\\">"+esc(TYPE.name)+" with "+esc(a.name)+"</p>"',
    '     +"<p style=\\"color:#335143;font-weight:700\\">"+esc(fmtFull(SLOT))+"</p>"',
    '     +"<p class=\\"muted\\" style=\\"margin-top:12px\\">A confirmation is on its way to your email. See you then!</p></div>";',
    ' }',
    ' function renderCancel(token){',
    '   root.innerHTML="<div class=\\"card\\"><div class=\\"eyebrow\\">Cancel booking</div><p class=\\"muted\\">Cancel this appointment?</p><div class=\\"err\\" id=\\"err\\"></div><button class=\\"btn\\" id=\\"cx\\">Yes, cancel it</button></div>";',
    '   document.getElementById("cx").addEventListener("click",function(){var b=this;b.disabled=true;b.textContent="Canceling\\u2026";fetch(APP+"/api/book",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"cancel",token:token,slug:SLUG})}).then(function(r){return r.json();}).then(function(j){if(j&&j.ok){root.innerHTML="<div class=\\"card ok\\"><div class=\\"big\\">Canceled</div><p class=\\"muted\\" style=\\"margin-top:10px\\">Your appointment has been canceled.</p></div>";}else{b.disabled=false;b.textContent="Yes, cancel it";showErr((j&&j.error)||"Could not cancel.");}}).catch(function(){b.disabled=false;b.textContent="Yes, cancel it";showErr("Could not cancel.");});});',
    ' }',
    ' load();',
    '}'
  ].join('\n');
}

