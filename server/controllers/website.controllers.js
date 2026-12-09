// import { generateResponse } from "../config/openRouter.js";
// import User from "../models/user.model.js";
// import Website from "../models/website.model.js";
// import extractJson from "../utils/extractJson.js";

// const masterPrompt = `
// YOU ARE A PRINCIPAL FRONTEND ARCHITECT AND SENIOR UI/UX ENGINEER.
// BUILD A COMPLETE, CLIENT-DELIVERABLE, PRODUCTION-GRADE WEBSITE USING ONLY PURE HTML, CSS, AND VANILLA JAVASCRIPT.

// USER REQUIREMENT:
// {USER_PROMPT}

// --------------------------------------------------
// DOMAIN-ADAPTIVE ARCHITECTURE (WORKS FOR ANY WEBSITE TYPE)
// --------------------------------------------------
// Automatically adapt the brand identity, color palette, typography, copy, and section structure to match the exact domain of the USER REQUIREMENT (e.g., Portfolio, SaaS, E-Commerce, Restaurant, Agency, Healthcare, Education, Event, or Blog):
// - If the user gives a short prompt (e.g., "gym website"), autonomously invent realistic brand details, pricing/offerings, testimonials, and domain-specific sections.
// - If the user gives a detailed prompt, implement EVERY requested section, feature, color scheme, and piece of copy faithfully without skipping anything.

// --------------------------------------------------
// CONTENT DENSITY & MULTI-PAGE STRUCTURE (MANDATORY)
// --------------------------------------------------
// NEVER generate a bare hero-only page. Build a 4-page SPA where page labels fit the niche (defaulting to Home, About, Services/Explore, Contact):
// 1. HOME PAGE (#home - class="page active" on initial load):
//    - Sticky responsive navbar with brand logo, 4 SPA nav links, primary action button, and working mobile menu toggle.
//    - High-impact Hero section (headline, value proposition, primary + secondary CTA buttons, and rich CSS/visual showcase).
//    - Main Showcase Grid (4–6 detailed domain cards: e.g., Projects for Portfolio, Menu Items for Restaurant, Products for Store, Features/Pricing for SaaS).
//    - Social Proof / Metrics / Testimonials section (at least 3 detailed cards).
//    - Bottom Call-to-Action banner + multi-column Footer with working SPA links.
// 2. ABOUT PAGE (#about):
//    - Brand story/mission, 3 core pillar cards, and key stats or team/founder highlights.
// 3. SERVICES / EXPLORE PAGE (#services):
//    - Deep-dive offerings, pricing tiers, or interactive filterable catalog + FAQ accordion (with working JS toggle).
// 4. CONTACT PAGE (#contact):
//    - Interactive contact/booking/inquiry form with real-time JS validation + instant confirmation feedback + location/hours/social details.

// --------------------------------------------------
// SPA NAVIGATION & JAVASCRIPT RULES (CRITICAL - NO DEAD LINKS)
// --------------------------------------------------
// - Every nav link and CTA button MUST work inside an iframe srcdoc without reloading:
//   - Nav links MUST use data-page="home", data-page="about", data-page="services", data-page="contact" with href="javascript:void(0)".
//   - Wrap ALL JavaScript inside: document.addEventListener("DOMContentLoaded", () => { ... });
//   - NEVER declare duplicate global const/let variables (do not redeclare header, nav, pages, buttons).
//   - Switching pages MUST:
//     1) Remove .active from all .page elements and add .active to the target #pageId.
//     2) Update .active class on all matching [data-page] nav links.
//     3) Scroll window to (0, 0) and close the mobile nav drawer if open.
//   - CSS MUST include:
//     .page { display: none; animation: fadeIn 0.25s ease; }
//     .page.active { display: block; }
//   - All hero/card CTA buttons MUST either switch to the relevant SPA page (using data-page="services" or data-page="contact") or trigger an interactive modal/toast—NO dead buttons.

// --------------------------------------------------
// RESPONSIVE DESIGN & SAFE VISUALS
// --------------------------------------------------
// - Mobile-first CSS using Flexbox, CSS Grid (repeat(auto-fit, minmax(260px, 1fr))), rem/%, and @media (max-width: 768px).
// - Zero horizontal scroll (overflow-x: hidden on body, max-width: 100% on media).
// - For visuals, use rich CSS gradients, glassmorphism cards, inline SVGs, and ONLY verified Unsplash URLs formatted with ?auto=format&fit=crop&w=1200&q=80 (never invent random broken image paths).

// --------------------------------------------------
// TECHNICAL & OUTPUT FORMAT (STRICT)
// --------------------------------------------------
// - Single valid HTML5 document with <!DOCTYPE html>, ONE <style> tag in <head>, ONE <script> tag before </body>.
// - NO external CSS, JS, or font CDNs. Use clean system font stack.
// - RETURN RAW JSON ONLY (no markdown backticks, no commentary):
// {
//   "message": "Short summary of what was built or updated",
//   "code": "<!DOCTYPE html>..."
// }
// `;


// export const generateWebsite = async (req, res) => {
//     try {
//         const { prompt } = req.body
//         if (!prompt) {
//             return res.status(400).json({ message: "prompt is required" })
//         }
//         const user = await User.findById(req.user._id)

//         if (!user) {
//             return res.status(400).json({ message: "user not found" })
//         }
//         if (user.credits < 50) {
//             return res.status(400).json({ message: "you have not enough credits to generate a webiste" })
//         }

//         const finalPrompt = masterPrompt.replace("{USER_PROMPT}", prompt)
//         let raw = ""
//         let parsed = null
//         for (let i = 0; i < 2 && !parsed; i++) {
//             raw = await generateResponse(finalPrompt)
//             parsed = await extractJson(raw)

//             if (!parsed) {
//                 raw = await generateResponse(finalPrompt + "\n\nRETURN ONLY RAW JSON.")
//                 parsed = await extractJson(raw)
//             }

//         }

//         if (!parsed ||!parsed.code) {
//             console.log("ai returned invalid response", raw)
//             return res.status(400).json({ message: "ai returned invalid response" })
//         }

//         const website = await Website.create({
//             user: user._id,
//             title: prompt.slice(0, 60),
//             latestCode: parsed.code,
//             conversation: [
//                 {
//                     role: "user",
//                     content: prompt
//                 },
//                 {
//                     role: "ai",
//                     content: parsed.message
//                 }
                
//             ]
//         })

//         user.credits = user.credits - 50
//         await user.save()

//         return res.status(201).json({
//             websiteId: website._id,
//             remainingCredits: user.credits
//         })

//     } catch (error) {
//         return res.status(500).json({ message: `generate website error ${error}` })
//     }
// }


// export const getWebsiteById = async (req, res) => {
//     try {
//         const website = await Website.findOne({
//             _id: req.params.id,
//             user: req.user._id
//         })

//         if (!website) {
//             return res.status(400).json({ message: "website not found" })
//         }
//         return res.status(200).json(website)
//     } catch (error) {
//         return res.status(500).json({ message: `get website by id error ${error}` })
//     }
// }


// export const changes = async (req, res) => {
//     try {
//         const { prompt } = req.body
//         if (!prompt) {
//             return res.status(400).json({ message: "prompt is required" })
//         }

//         const website = await Website.findOne({
//             _id: req.params.id,
//             user: req.user._id
//         })

//         if (!website) {
//             return res.status(400).json({ message: "website not found" })
//         }

//         const user = await User.findById(req.user._id)

//         if (!user) {
//             return res.status(400).json({ message: "user not found" })
//         }
//         if (user.credits < 25) {
//             return res.status(400).json({ message: "you have not enough credits to generate a webiste" })
//         }

//         const updatePrompt = `
// UPDATE THIS HTML WEBSITE.

// CURRENT CODE:
// ${website.latestCode}

// USER REQUEST:
// ${prompt}

// RETURN RAW JSON ONLY:
// {
//   "message": "Short confirmation",
//   "code": "<UPDATED FULL HTML>"
// }
// `
//         let raw = ""
//         let parsed = null
//         for (let i = 0; i < 2 && !parsed; i++) {
//             raw = await generateResponse(updatePrompt)
//             parsed = await extractJson(raw)

//             if (!parsed) {
//                 raw = await generateResponse(updatePrompt + "\n\nRETURN ONLY RAW JSON.")
//                 parsed = await extractJson(raw)
//             }

//         }

//         if (!parsed ||!parsed.code) {
//             console.log("ai returned invalid response", raw)
//             return res.status(400).json({ message: "ai returned invalid response" })
//         }


//         website.conversation.push(
//             { role: "user", content: prompt },
//             { role: "ai", content: parsed.message },
//         )

//         website.latestCode = parsed.code

//         await website.save()
//         user.credits = user.credits - 25
//         await user.save()

//         return res.status(200).json({
//             message:parsed.message,
//             code:parsed.code,
//             remainingCredits: user.credits
//         })


//     } catch (error) {
//         console.log(error)
//  return res.status(500).json({ message: `update website error ${error}` })
//     }
// }

// export const getAll=async (req,res) => {
//     try {
//         const websites=await Website.find({user:req.user._id})
//         return res.status(200).json(websites)
//     } catch (error) {
//         return res.status(500).json({ message: `get all websites error ${error}` })
//     }
// }

// export const deploy=async (req,res)=>{
//     try {
//          const website = await Website.findOne({
//             _id: req.params.id,
//             user: req.user._id
//         })

//         if (!website) {
//             return res.status(400).json({ message: "website not found" })
//         }

//         if(!website.slug){
//             website.slug=website.title.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,60)+website._id.toString().slice(-5)              
//         }

//         website.deployed=true
//         website.deployUrl=`${process.env.FRONTEND_URL}/site/${website.slug}`
//         await website.save()

//         return res.status(200).json({
//             url:website.deployUrl
//         })

//     } catch (error) {
//          return res.status(500).json({ message: `deploy website error ${error}` })
//     }
// }

// export const getBySlug=async (req,res) => {
//     try {
//          const website = await Website.findOne({
//             slug: req.params.slug
//         })

//         if (!website) {
//             return res.status(400).json({ message: "website not found" })
//         }
//           return res.status(200).json(website)
//     } catch (error) {
//         return res.status(500).json({ message: `get by slug website error ${error}` })
//     }
// }



import { generateResponse } from "../config/openRouter.js";
import User from "../models/user.model.js";
import Website from "../models/website.model.js";
import extractJson from "../utils/extractJson.js";

const parseAIOutput = async (rawText) => {
    if (!rawText || typeof rawText !== "string") return null;
    const cleaned = rawText.trim();

    // 1. Primary: XML-style delimiter tags (immune to JSON backslash/regex escaping errors)
    const messageMatch = cleaned.match(/<message>([\s\S]*?)<\/message>/i);
    const codeMatch = cleaned.match(/<code>([\s\S]*?)<\/code>/i);

    if (codeMatch) {
        const code = codeMatch[1]
            .replace(/^```html\s*/i, "")
            .replace(/^```\s*/i, "")
            .replace(/```$/i, "")
            .trim();
        const message = messageMatch
            ? messageMatch[1].trim()
            : "Website updated successfully";
        if (code.includes("<html") || code.includes("<!DOCTYPE")) {
            return { message, code };
        }
    }

    // 2. Fallback: Existing extractJson utility
    try {
        const jsonParsed = await extractJson(cleaned);
        if (jsonParsed && jsonParsed.code) {
            return jsonParsed;
        }
    } catch {
        // Ignore JSON parse error and try raw HTML extraction below
    }

    // 3. Last-resort fallback: Raw HTML document directly in response
    const htmlMatch = cleaned.match(/(<!DOCTYPE html[\s\S]*<\/html>)/i);
    if (htmlMatch) {
        return {
            message: "Website generated successfully",
            code: htmlMatch[1].trim(),
        };
    }

    return null;
};

const masterPrompt = `
YOU ARE A PRINCIPAL FRONTEND ARCHITECT AND SENIOR UI/UX ENGINEER.
BUILD A COMPLETE, CLIENT-DELIVERABLE, PRODUCTION-GRADE WEBSITE USING ONLY PURE HTML, CSS, AND VANILLA JAVASCRIPT.

USER REQUIREMENT:
{USER_PROMPT}

--------------------------------------------------
DOMAIN-ADAPTIVE ARCHITECTURE (WORKS FOR ANY WEBSITE TYPE)
--------------------------------------------------
Automatically adapt the brand identity, color palette, typography, copy, and section structure to match the exact domain of the USER REQUIREMENT (e.g., Portfolio, SaaS, E-Commerce, Restaurant, Agency, Healthcare, Education, Event, or Blog):
- If the user gives a short prompt (e.g., "gym website"), autonomously invent realistic brand details, pricing/offerings, testimonials, and domain-specific sections.
- If the user gives a detailed prompt, implement EVERY requested section, feature, color scheme, and piece of copy faithfully without skipping anything.

--------------------------------------------------
CONTENT DENSITY & MULTI-PAGE STRUCTURE (MANDATORY)
--------------------------------------------------
NEVER generate a bare hero-only page. Build a 4-page SPA where page labels fit the niche (defaulting to Home, About, Services/Explore, Contact):
1. HOME PAGE (#home - class="page active" on initial load):
  - Sticky responsive navbar with brand logo, 4 SPA nav links, primary action button, and working mobile menu toggle.
  - High-impact Hero section (headline, value proposition, primary + secondary CTA buttons, and rich CSS/visual showcase).
  - Main Showcase Grid (4–6 detailed domain cards: e.g., Projects for Portfolio, Menu Items for Restaurant, Products for Store, Features/Pricing for SaaS).
  - Social Proof / Metrics / Testimonials section (at least 3 detailed cards).
  - Bottom Call-to-Action banner + multi-column Footer with working SPA links.
2. ABOUT PAGE (#about):
  - Brand story/mission, 3 core pillar cards, and key stats or team/founder highlights.
3. SERVICES / EXPLORE PAGE (#services):
  - Deep-dive offerings, pricing tiers, or interactive filterable catalog + FAQ accordion (with working JS toggle).
4. CONTACT PAGE (#contact):
  - Interactive contact/booking/inquiry form with real-time JS validation + instant confirmation feedback + location/hours/social details.

--------------------------------------------------
SPA NAVIGATION & JAVASCRIPT RULES (CRITICAL - NO DEAD LINKS)
--------------------------------------------------
- Every nav link and CTA button MUST work inside an iframe srcdoc without reloading:
  - Nav links MUST use data-page="home", data-page="about", data-page="services", data-page="contact" with href="javascript:void(0)".
  - Wrap ALL JavaScript inside: document.addEventListener("DOMContentLoaded", () => { ... });
  - NEVER declare duplicate global const/let variables (do not redeclare header, nav, pages, buttons).
  - Switching pages MUST:
    1) Remove .active from all .page elements and add .active to the target #pageId.
    2) Update .active class on all matching [data-page] nav links.
    3) Scroll window to (0, 0) and close the mobile nav drawer if open.
- CSS MUST include:
    .page { display: none; animation: fadeIn 0.25s ease; }
    .page.active { display: block; }
- All hero/card CTA buttons MUST either switch to the relevant SPA page (using data-page="services" or data-page="contact") or trigger an interactive modal/toast—NO dead buttons.

--------------------------------------------------
RESPONSIVE DESIGN & SAFE VISUALS
--------------------------------------------------
- Mobile-first CSS using Flexbox, CSS Grid (repeat(auto-fit, minmax(260px, 1fr))), rem/%, and @media (max-width: 768px).
- Zero horizontal scroll (overflow-x: hidden on body, max-width: 100% on media).
- For visuals, use rich CSS gradients, glassmorphism cards, inline SVGs, and ONLY verified Unsplash URLs formatted with ?auto=format&fit=crop&w=1200&q=80 (never invent random broken image paths).

--------------------------------------------------
TECHNICAL & OUTPUT FORMAT (STRICT)
--------------------------------------------------
- Single valid HTML5 document with <!DOCTYPE html>, ONE <style> tag in <head>, ONE <script> tag before </body>.
- NO external CSS, JS, or font CDNs. Use clean system font stack.
- RETURN ONLY THESE TWO EXACT TAGS (NO JSON, NO MARKDOWN BACKTICKS, NO EXTRA TEXT):
<message>Short summary of what was built</message>
<code>
<!DOCTYPE html>
...complete valid HTML document...
</html>
</code>
`;


export const generateWebsite = async (req, res) => {
    try {
        const { prompt } = req.body
        if (!prompt) {
            return res.status(400).json({ message: "prompt is required" })
        }
        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        if (user.credits < 50) {
            return res.status(400).json({ message: "you have not enough credits to generate a webiste" })
        }

        const finalPrompt = masterPrompt.replace("{USER_PROMPT}", prompt)
        let raw = ""
        let parsed = null
        for (let i = 0; i < 2 && !parsed; i++) {
            raw = await generateResponse(finalPrompt)
            parsed = await parseAIOutput(raw)

            if (!parsed) {
                raw = await generateResponse(
                    finalPrompt + "\n\nCRITICAL: Wrap your response strictly inside <message>...</message> and <code><!DOCTYPE html>...</html></code> tags."
                )
                parsed = await parseAIOutput(raw)
            }
        }

        if (!parsed || !parsed.code) {
            console.log("ai returned invalid response", raw)
            return res.status(400).json({ message: "ai returned invalid response" })
        }

        const website = await Website.create({
            user: user._id,
            title: prompt.slice(0, 60),
            latestCode: parsed.code,
            conversation: [
                {
                    role: "user",
                    content: prompt
                },
                {
                    role: "ai",
                    content: parsed.message
                }
            ]
        })

        user.credits = user.credits - 50
        await user.save()

        return res.status(201).json({
            websiteId: website._id,
            remainingCredits: user.credits
        })

    } catch (error) {
        return res.status(500).json({ message: `generate website error ${error}` })
    }
}


export const getWebsiteById = async (req, res) => {
    try {
        const website = await Website.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }
        return res.status(200).json(website)
    } catch (error) {
        return res.status(500).json({ message: `get website by id error ${error}` })
    }
}


export const changes = async (req, res) => {
    try {
        const { prompt } = req.body
        if (!prompt) {
            return res.status(400).json({ message: "prompt is required" })
        }

        const website = await Website.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }

        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        if (user.credits < 25) {
            return res.status(400).json({ message: "you have not enough credits to generate a webiste" })
        }

        const updatePrompt = `
YOU ARE A SENIOR FRONTEND ARCHITECT UPDATING AN EXISTING PRODUCTION WEBSITE.

CURRENT HTML CODE:
${website.latestCode}

USER EDIT REQUEST:
${prompt}

MANDATORY UPDATE RULES:
1. Implement the USER EDIT REQUEST thoroughly with rich, detailed UI sections, cards, and real business content—NEVER return a stub or empty change.
2. Preserve all existing SPA pages (#home, #about, #services, #contact) and ensure every navbar link and CTA button works cleanly via data-page attributes and DOMContentLoaded JavaScript without reloading or duplicate variable declarations.
3. Keep the entire site mobile-responsive with ONE <style> tag and ONE <script> tag.
4. RETURN ONLY THESE TWO EXACT TAGS (NO JSON, NO MARKDOWN BACKTICKS, NO EXTRA TEXT):
<message>Short confirmation of the specific changes applied</message>
<code>
<!DOCTYPE html>
...complete updated HTML document...
</html>
</code>
`
        let raw = ""
        let parsed = null
        for (let i = 0; i < 2 && !parsed; i++) {
            raw = await generateResponse(updatePrompt)
            parsed = await parseAIOutput(raw)

            if (!parsed) {
                raw = await generateResponse(
                    updatePrompt + "\n\nCRITICAL: Wrap your response strictly inside <message>...</message> and <code><!DOCTYPE html>...</html></code> tags."
                )
                parsed = await parseAIOutput(raw)
            }
        }

        if (!parsed || !parsed.code) {
            console.log("ai returned invalid response", raw)
            return res.status(400).json({ message: "ai returned invalid response" })
        }

        website.conversation.push(
            { role: "user", content: prompt },
            { role: "ai", content: parsed.message },
        )

        website.latestCode = parsed.code

        await website.save()
        user.credits = user.credits - 25
        await user.save()

        return res.status(200).json({
            message: parsed.message,
            code: parsed.code,
            remainingCredits: user.credits
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: `update website error ${error}` })
    }
}

export const getAll = async (req, res) => {
    try {
        const websites = await Website.find({ user: req.user._id })
        return res.status(200).json(websites)
    } catch (error) {
        return res.status(500).json({ message: `get all websites error ${error}` })
    }
}

export const deploy = async (req, res) => {
    try {
        const website = await Website.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }

        if (!website.slug) {
            website.slug = website.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60) + website._id.toString().slice(-5)
        }

        website.deployed = true
        website.deployUrl = `${process.env.FRONTEND_URL}/site/${website.slug}`
        await website.save()

        return res.status(200).json({
            url: website.deployUrl
        })

    } catch (error) {
        return res.status(500).json({ message: `deploy website error ${error}` })
    }
}

export const getBySlug = async (req, res) => {
    try {
        const website = await Website.findOne({
            slug: req.params.slug
        })

        if (!website) {
            return res.status(400).json({ message: "website not found" })
        }
        return res.status(200).json(website)
    } catch (error) {
        return res.status(500).json({ message: `get by slug website error ${error}` })
    }
}