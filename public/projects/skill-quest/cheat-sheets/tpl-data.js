/* AI Made EZ project templates (kits merged in). Built by all-nighter kits/gen.py from templates_data.py + kits_data.py. */
window.EZ_TPL = {
"sample": "Sample, made up for testing. Mira and her bakery are fictional.",
"checked": "25 Nov 2026",
"base": "https://vargas-studio.pages.dev/projects/skill-quest/cheat-sheets/",
"templates": [
{
"id": "website",
"name": "Your website",
"icon": "web",
"promise": "Build a one-page website with a real link.",
"covers": [
[
"who",
"Who it’s for"
],
[
"words",
"Your words"
],
[
"contact",
"Hours and contact"
],
[
"photos",
"Photos"
],
[
"look",
"Look"
],
[
"pages",
"Pages"
],
[
"publish",
"Publish"
]
],
"fields": [
{
"key": "biz",
"label": "Your business name",
"hint": "What’s on the sign.",
"ex": "Mira’s Bakery",
"covers": "who",
"multi": false
},
{
"key": "action",
"label": "The one thing visitors should do",
"hint": "Order, book, call or come in.",
"ex": "come in on Saturday or order a custom cake",
"covers": "who",
"multi": false
},
{
"key": "who",
"label": "Who visits, and what they want fast",
"hint": "Picture one real person.",
"ex": "Neighbors who walk by on the way to work, and parents planning birthdays. They want hours, prices and how to order, fast.",
"covers": "who",
"multi": true
},
{
"key": "headline",
"label": "Your headline",
"hint": "What you sell, in under 8 words.",
"ex": "Bread and buns, baked at 6, gone by noon.",
"covers": "words",
"multi": false
},
{
"key": "offer",
"label": "What you sell, with prices",
"hint": "Real prices only.",
"ex": "sourdough $8, rye loaf $7, cardamom buns $4.50 (Saturdays only), custom cakes from $48 (3 days’ notice).",
"covers": "words",
"multi": true
},
{
"key": "about",
"label": "About you, in 2 sentences",
"hint": "Who’s behind it.",
"ex": "I’m Mira. I bake everything here, using my grandmother’s Swedish recipes.",
"covers": "words",
"multi": true
},
{
"key": "hours",
"label": "Hours and address",
"hint": "",
"ex": "Tue–Sat 7am–2pm. 14 Elm Street.",
"covers": "contact",
"multi": false
},
{
"key": "contact",
"label": "Your main button",
"hint": "What it says and where it goes.",
"ex": "Order a cake (opens email to orders@example.com).",
"covers": "contact",
"multi": false
},
{
"key": "photos",
"label": "Your photos",
"hint": "No photos yet? Say “leave photo boxes”.",
"ex": "leave clearly marked photo boxes, I’ll add mine.",
"covers": "photos",
"multi": false
},
{
"key": "look",
"label": "The feel you want",
"hint": "Pick 3 words, or name a shop you like.",
"ex": "warm, lots of space, big photos, like a neighborhood shop.",
"covers": "look",
"multi": false
},
{
"key": "pages",
"label": "How many pages",
"hint": "One page is best for version 1.",
"ex": "One page",
"covers": "pages",
"multi": false
},
{
"key": "tool",
"label": "Where you’ll build it",
"hint": "Bolt gives a free public link.",
"ex": "Bolt (bolt.new)",
"covers": "publish",
"multi": false
}
],
"brief": [
[
"goal",
"Build a one-page website for {biz}. Visitors should {action}."
],
[
"who_its_for",
"{who}"
],
[
"context",
"Sections, in this order: 1) Headline: {headline} 2) What we sell: {offer} 3) About: {about} 4) Hours: {hours} 5) Contact button: {contact} Photos: {photos}"
],
[
"example",
"The feel I want: {look}"
],
[
"format",
"{pages}. Designed for a phone first. One big button for the main action. Easy-to-read text."
],
[
"rules",
"Use only the facts I gave. No made-up reviews, prices or awards. No stock photos of people. Ask me before adding pages."
]
],
"kit": "first-website",
"tools": [
[
"Bolt (bolt.new)",
"Free",
"Start here. Sign up free, paste the sheet into the chat box. Publish gives a free public link. A free allowance that refills daily."
],
[
"Google AI Studio",
"Free",
"Personal Google accounts can publish up to 2 apps free (not work or school accounts)."
],
[
"Lovable",
"Free",
"5 build credits a day. Free sites are invite-only: up to 10 people by email."
],
[
"Claude or ChatGPT",
"Paid for a link",
"Both can build it on Free. A public link needs Claude Pro, or ChatGPT Plus (build it as a Site, Deploy, Share)."
]
],
"stuck": [
[
"It broke after a change",
"Stop clicking Fix (each try uses up your free allowance). Go back to the last version that worked, describe what you see in plain words, and add “Explain what went wrong first. Don’t change anything yet.”"
],
[
"I ran out of free credits",
"They come back daily, up to a monthly cap. Come back tomorrow, or switch to Google AI Studio."
],
[
"I want my own .com",
"Custom domains are on paid plans. You don’t need one for version 1."
],
[
"It made up reviews or prices",
"Say “Delete anything I didn’t give you.” This is why the rules box exists."
]
],
"privacy": "Don’t paste private customer details into any builder. Lovable says Free and Pro content may train its models unless you turn that off.",
"time": "45–60 min",
"cost": "Free",
"steps": [
{
"t": "Paste it into Bolt",
"d": "Go to bolt.new, sign up free, and paste the whole brief into the chat box. (Any tool from the list works.)",
"ok": "You see a page with your headline and your prices."
},
{
"t": "Fix the words",
"d": "Read it as a stranger. Then paste:",
"p": "Change only the words. Make the headline say what I sell in under 8 words. Remove anything I didn’t tell you.",
"ok": "Every sentence is true about your business."
},
{
"t": "Check it on a phone",
"d": "Paste:",
"p": "Check the page at phone size. Make the button big and easy to tap, and make sure nothing runs off the side.",
"ok": "Use your tool’s preview at phone size, or open it on your phone."
},
{
"t": "Add your photos and publish",
"d": "Attach a photo in the chat and say “Put this in photo box 1.” Repeat. Then click Publish.",
"ok": "Open the link on your phone. Text it to one person."
}
],
"where": "tool",
"proof": {
"kitScore": 5.0,
"plainScore": 1.5,
"winner": "template",
"reason": "The template answer uses Mira's exact facts, prices, hours, address and email order button with clear photo placeholders and nothing invented, while the plain answer had none of them, so it built a different bakery (Golden Crumb) with made-up products, prices, hours, address, phone and story.",
"plainAsk": "Make me a website for my bakery.",
"plainImg": "../kits/img/first-website-plain.jpg",
"kitImg": "../kits/img/first-website-template.jpg"
},
"lead": null,
"group": "make",
"guide": [
[
"It should feel like a site you like",
"Make it feel like [a site I like]: the same amount of space and the same size photos. Don’t copy their words or logo."
],
[
"More orders",
"Put the main button at the top, and again at the bottom."
],
[
"Easy to change later",
"Keep all my prices in one list near the top, so I can edit them myself."
]
],
"out": {
"img": "../kits/img/first-website-template.jpg"
},
"sample": "Sample, made up for testing. Mira and her bakery are fictional.",
"pdf": "../summaries/kit-first-website.html"
},
{
"id": "app",
"name": "Your app",
"icon": "app",
"promise": "Plan a small app, room by room.",
"href": "../build-kit/",
"group": "make"
},
{
"id": "month-of-posts",
"name": "A month of posts",
"icon": "posts",
"promise": "Write a month of posts in your voice.",
"covers": [
[
"when",
"Platform and dates"
],
[
"who",
"Who follows you"
],
[
"voice",
"Your voice"
],
[
"news",
"This month"
],
[
"best",
"Posts that worked"
],
[
"limits",
"Length and no-go words"
]
],
"fields": [
{
"key": "platform",
"label": "Where you post",
"hint": "",
"ex": "Instagram",
"covers": "when",
"multi": false
},
{
"key": "month",
"label": "Which month",
"hint": "",
"ex": "March",
"covers": "when",
"multi": false
},
{
"key": "cadence",
"label": "How often",
"hint": "3 a week is plenty.",
"ex": "3 a week (Tue, Thu, Sat)",
"covers": "when",
"multi": false
},
{
"key": "who",
"label": "Who follows you",
"hint": "And why they follow.",
"ex": "Locals who stop by on the way to work, and parents planning birthdays.",
"covers": "who",
"multi": true
},
{
"key": "voice",
"label": "How you sound",
"hint": "Paste your Sounds like me profile, or describe it.",
"ex": "short, warm, plain words, a little dry; I say “See you at 7” and “gone by noon”; no emojis.",
"covers": "voice",
"multi": true
},
{
"key": "news",
"label": "What’s happening this month",
"hint": "Dates, new things, prices, closures.",
"ex": "cardamom buns every Saturday ($4.50, sell out by 11); new hot cross buns from March 17 ($3.75, until Easter); closed Tuesday March 3 for an oven repair; custom cakes need 3 days’ notice, from $48.",
"covers": "news",
"multi": true
},
{
"key": "best",
"label": "Two posts that did well",
"hint": "Paste them.",
"ex": "“Rye loaves are back. Crusty outside, soft inside, gone by noon. See you at 7.” and “We’re out of flour dust and into spring. Open 7am.”",
"covers": "best",
"multi": true
},
{
"key": "length",
"label": "Words per post, at most",
"hint": "",
"ex": "40",
"covers": "limits",
"multi": false
},
{
"key": "avoid",
"label": "What never to write",
"hint": "Words, emojis, hashtags.",
"ex": "No hashtags. No emojis. Don’t say “indulge”, “mouthwatering” or “treat yourself”.",
"covers": "limits",
"multi": false
}
],
"brief": [
[
"goal",
"Write 12 {platform} posts for {month}: {cadence}."
],
[
"who_its_for",
"{who}"
],
[
"context",
"My voice: {voice} This month: {news} Two posts that did well: {best}"
],
[
"format",
"A table: date, post, photo idea. Each post under {length} words."
],
[
"rules",
"Use only my facts and dates. {avoid}"
]
],
"kit": "month-of-posts",
"tools": [
[
"Claude, ChatGPT or Gemini",
"Free",
"Any of them. The prompt is the same."
]
],
"stuck": [
[
"They all sound the same",
"Say “Mix it up: 4 news, 4 behind the scenes, 4 questions to followers.”"
],
[
"It invented an event",
"Say “Remove anything not on my list.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "30–45 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Cut the weak ones",
"d": "Paste:",
"p": "Mark the 3 weakest posts and rewrite them more like the two that did well.",
"ok": "You’d post all 12."
},
{
"t": "Put them in a calendar",
"d": "Copy the table into a sheet or your scheduler.",
"ok": "12 rows, 12 dates."
}
],
"where": null,
"proof": {
"kitScore": 4.3,
"plainScore": 1.5,
"winner": "template",
"reason": "The template answer gives the 12 short dated Tue/Thu/Sat posts in a table with photo ideas and Mira's real facts, with a few small invented details like the 7am opening time, while the plain answer had no facts to use, so it gave a generic 20-post plan that has emojis, hashtags and placeholders.",
"plainAsk": "Write a month of Instagram posts for my bakery.",
"plainOut": "# A Month of Instagram Posts for Your Bakery\n\nI don't know your bakery's name, specialties or location, so I wrote this to work for most bakeries. Swap in your own items in the [brackets]. The plan is 4 weeks with 5 posts a week, which makes 20 posts. Stories are optional extras.\n\n**Weekly rhythm**\n- **Mon:** Behind the scenes\n- **Tue:** Product spotlight\n- **Wed:** Tip, story or education\n- **Thu:** Community and customers\n- **Fri/Sat:** Weekend special or call to action\n\n---\n\n## Week 1: Meet the Bakery\n\n**Day 1 (Mon): Behind the scenes (Reel)**\nCaption: 4 a.m. and the ovens are already warm. Here's what happens before you wake up. What time do you think we start? 👇\nVisual: Time-lapse of dough being shaped, or the first tray coming out.\nHashtags: #[YourTown]Bakery #BehindTheScenes #BakersOfInstagram #FreshBaked\n\n**Day 2 (Tue): Product spotlight (Photo)**\nCaption: Meet our [signature item]. [One sentence on what makes it special: the butter, the recipe, the slow rise.] It's the one people come back for. Have you tried it?\nVisual: Close-up in natural light, with a bite taken or a cross-section.\n\n**Day 3 (Wed): Our story (Carousel)**\nCaption: Why we started [Bakery Name]. Swipe to see how it began. [Two or three honest sentences about your why.]\nSlides: 1) Old photo or the first day. 2) The first recipe. 3) The team today. 4) \"Come say hi.\"\n\n**Day 4 (Thu): Community (Photo)**\nCaption: Our regulars are the best part of this job. Tag your favorite coffee-and-pastry order and we'll feature a few this week.\nVisual: Your counter, a happy customer (with permission), or a full pastry case.\n\n**Day 5 (Sat): Weekend special (Photo)**\nCaption: This weekend only: [special item]. Limited batch, so come early. Open [hours].\nVisual: Hero shot of the special on a tray.\n\n---\n\n## Week 2: Taste and Craft\n\n**Day 6 (Mon): Process (Reel)**\nCaption: Watch a croissant get its layers. Yes, it takes three days. No, we won't rush it.\nVisual: Laminating, folding, cutting, baking. Add trending or soft kitchen audio.\n\n**Day 7 (Tue): Poll (Story or feed)**\nCaption: Settle this: sweet or savory breakfast? Vote below. Winner gets a special on Friday.\nVisual: Split image with a pastry on each side.\n\n**Day 8 (Wed): Tip (Carousel)**\nCaption: 5 ways to keep bread fresh longer. Save this for later.\nSlides: 1) Don't refrigerate it. 2) Store it cut-side down. 3) Freeze slices. 4) Revive in the oven. 5) Use stale bread for toast or croutons.\n\n**Day 9 (Thu): Meet the team (Photo)**\nCaption: This is [Name]. They've been shaping loaves here for [X] years. Their favorite thing on the menu? [Item]. Ask them about it next time you visit.\nVisual: Portrait in the kitchen, flour on the apron.\n\n**Day 10 (Fri): Pre-order push (Photo)**\nCaption: Weekend orders are open. Cakes, boxes and brunch trays. Message us or use the link in bio by [day].\nVisual: A beautiful box or cake.\n\n---\n\n## Week 3: Seasonal and Social Proof\n\n**Day 11 (Mon): Seasonal launch (Reel)**\nCaption: It's here. Our [seasonal item: pumpkin loaf, peppermint cookies, etc.]. Available through [date].\nVisual: Reveal with a smooth pan across the display.\n\n**Day 12 (Tue): Customer review (Graphic)**\nCaption: \"[Real review quote]\" - [First name]. Thank you. Messages like this make the 4 a.m. mornings worth it.\nVisual: Quote on a brand-colored background beside a product photo.\n\n**Day 13 (Wed): Ingredient story (Photo)**\nCaption: Where our [flour/butter/fruit] comes from. We care about it because it shows up in every bite. [Local supplier name, if you have one.]\nVisual: The ingredient, or a photo of the supplier or farm.\n\n**Day 14 (Thu): Q&A (Story or Reel)**\nCaption: Ask us anything: recipes, wholesale, custom cakes, dietary options. We'll answer a few in a Reel this weekend.\n\n**Day 15 (Sat): Weekend special (Photo)**\nCaption: Saturday treat: buy [X], get [a small bonus]. Show this post at the counter. While supplies last.\n\n---\n\n## Week 4: Celebrate and Convert\n\n**Day 16 (Mon): Before and after (Reel)**\nCaption: Plain cake to showstopper in 30 seconds. Custom orders open for [upcoming holiday or event].\nVisual: Fast decorating time-lapse.\n\n**Day 17 (Tue): Menu guide (Carousel)**\nCaption: First time here? Here's what to order. Our top 5 for first-timers.\nSlides: One item per slide, with a one-line description.\n\n**Day 18 (Wed): Fun and relatable (Photo or Reel)**\nCaption: Me: \"I'm just popping in for bread.\" Also me, leaving with a bag of cookies. 🍪 Tell us your most \"I only came for…\" moment.\n\n**Day 19 (Thu): Gratitude (Photo)**\nCaption: A month of sharing our work with you. Thank you for the support, the shares and the tags. What do you want to see more of next month?\nVisual: Team photo or a full display case.\n\n**Day 20 (Fri/Sat): Holiday or giveaway (Photo)**\nCaption: GIVEAWAY: win a box of [item] for you and a friend. To enter: 1) follow us, 2) like this post, 3) tag a friend. Ends [date].\n\n---\n\n## Quick Tips\n- **Post times:** Early morning (7 to 9 a.m.) and late afternoon (3 to 5 p.m.) tend to work well for food.\n- **Use natural light.** Shoot near a window and skip the flash.\n- **Reply to every comment** within the first hour.\n- **Location tag:** Always tag your bakery and neighborhood.\n- **Stories:** Post daily when you can. Show the display case, a fresh tray or a sold-out sign.\n- **Repurpose:** Turn each Reel into a TikTok or Facebook post.\n\n---\n\nIf you tell me your bakery's name, location, top 3 items, tone (cozy, modern, playful) and any events this month, I'll rewrite every caption in your voice and add a content calendar with exact dates.",
"kitOut": "| Date | Post | Photo idea |\n|---|---|---|\n| Tue, Mar 3 | Closed today for an oven repair. Back Thursday, open at 7. | The dark oven with the door open, a tool bag on the floor. |\n| Thu, Mar 5 | We're open at 7. Cardamom buns are back on Saturday, $4.50, gone by 11. See you then. | A tray of cardamom buns, flour on the counter. |\n| Sat, Mar 7 | Cardamom buns today. $4.50 each. They sell out by 11, so come early. See you at 7. | Close-up of a cardamom bun, split open. |\n| Tue, Mar 10 | Birthday coming up? Custom cakes need 3 days' notice and start at $48. Ask us on your way to work. | A finished custom cake on the counter. |\n| Thu, Mar 12 | Hot cross buns start Tuesday, March 17. $3.75, until Easter. Cardamom buns this Saturday, $4.50. | A hand-written \"Tuesday\" sign next to the empty bun tray. |\n| Sat, Mar 14 | Cardamom buns today, $4.50. Gone by 11. Hot cross buns come Tuesday. See you at 7. | A line at the door early in the morning. |\n| Tue, Mar 17 | Hot cross buns are here. $3.75 each, until Easter. Warm, spiced, and gone by noon. Open 7am. | A tray of hot cross buns straight from the oven. |\n| Thu, Mar 19 | Cake for Sunday? Custom cakes need 3 days' notice, so today is the day to ask. From $48. | A baker piping the edge of a cake. |\n| Sat, Mar 21 | Two buns today. Cardamom, $4.50, gone by 11. Hot cross, $3.75, until Easter. See you at 7. | Both buns side by side on one tray. |\n| Tue, Mar 24 | Hot cross buns, $3.75. One for the walk to work, a few for later. Open 7am. | A paper bag of hot cross buns on the counter. |\n| Thu, Mar 26 | Planning a birthday for next week? Custom cakes start at $48 and need 3 days' notice. Ask us today. | A cake with a hand-lettered name on top. |\n| Sat, Mar 28 | Last cardamom Saturday of March. $4.50, gone by 11. Hot cross buns until Easter. See you at 7. | The last bun on an almost empty tray. |\n\nNotes: March has 13 Tuesdays, Thursdays and Saturdays, so I left out Tuesday, March 31 to keep it at 3 a week. I used the 2026 calendar, where March 3 is a Tuesday. Check \"back Thursday\" in the first post against your real plans."
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"Get replies",
"Make every 4th post a question my followers can answer."
],
[
"Shoot photos in one go",
"Then list every photo I need, grouped so I can take them in one afternoon."
],
[
"Ready for a scheduler",
"Also give it as CSV: date, time, caption."
]
],
"out": {
"text": "| Date | Post | Photo idea |\n|---|---|---|\n| Tue, Mar 3 | Closed today for an oven repair. Back Thursday, open at 7. | The dark oven with the door open, a tool bag on the floor. |\n| Thu, Mar 5 | We're open at 7. Cardamom buns are back on Saturday, $4.50, gone by 11. See you then. | A tray of cardamom buns, flour on the counter. |\n| Sat, Mar 7 | Cardamom buns today. $4.50 each. They sell out by 11, so come early. See you at 7. | Close-up of a cardamom bun, split open. |\n| Tue, Mar 10 | Birthday coming up? Custom cakes need 3 days' notice and start at $48. Ask us on your way to work. | A finished custom cake on the counter. |\n| Thu, Mar 12 | Hot cross buns start Tuesday, March 17. $3.75, until Easter. Cardamom buns this Saturday, $4.50. | A hand-written \"Tuesday\" sign next to the empty bun tray. |\n| Sat, Mar 14 | Cardamom buns today, $4.50. Gone by 11. Hot cross buns come Tuesday. See you at 7. | A line at the door early in the morning. |\n| Tue, Mar 17 | Hot cross buns are here. $3.75 each, until Easter. Warm, spiced, and gone by noon. Open 7am. | A tray of hot cross buns straight from the oven. |\n| Thu, Mar 19 | Cake for Sunday? Custom cakes need 3 days' notice, so today is the day to ask. From $48. | A baker piping the edge of a cake. |\n| Sat, Mar 21 | Two buns today. Cardamom, $4.50, gone by 11. Hot cross, $3.75, until Easter. See you at 7. | Both buns side by side on one tray. |\n| Tue, Mar 24 | Hot cross buns, $3.75. One for the walk to work, a few for later. Open 7am. | A paper bag of hot cross buns on the counter. |\n| Thu, Mar 26 | Planning a birthday for next week? Custom cakes start at $48 and need 3 days' notice. Ask us today. | A cake with a hand-lettered name on top. |\n| Sat, Mar 28 | Last cardamom Saturday of March. $4.50, gone by 11. Hot cross buns until Easter. See you at 7. | The last bun on an almost empty tray. |\n\nNotes: March has 13 Tuesdays, Thursdays and Saturdays, so I left out Tuesday, March 31 to keep it at 3 a week. I used the 2026 calendar, where March 3 is a Tuesday. Check \"back Thursday\" in the first post against your real plans."
},
"sample": "Sample, made up for testing. Mira and her bakery are fictional.",
"pdf": "../summaries/kit-month-of-posts.html"
},
{
"id": "sounds-like-me",
"name": "Sounds like me",
"icon": "voice",
"promise": "Get AI to write like you, plus 3 ready replies.",
"covers": [
[
"msgs",
"Your real messages"
],
[
"asked",
"Questions you get most"
],
[
"answers",
"Your real answers"
],
[
"never",
"Never say"
],
[
"save",
"Where you’ll save it"
]
],
"fields": [
{
"key": "messages",
"label": "3 to 5 messages you wrote",
"hint": "Texts, emails or posts. Take out names and numbers.",
"ex": "1) To a customer: \"Hi Jen! Yes, we can do the lemon cake for Saturday. 8 inch, serves 12, $48. Pick up after 10. See you then!\"\n2) To a supplier: \"Hey Tom, can we bump the flour order to 6 bags this week? Holiday rush. Thanks!\"\n3) To a customer: \"So sorry, we're sold out of cardamom buns today. They're back Saturday from 8. Come early, they go fast.\"\n4) Instagram: \"Rye loaves are back. Crusty outside, soft inside, gone by noon. See you at 7.\"",
"covers": "msgs",
"multi": true
},
{
"key": "top3",
"label": "The 3 messages you answer most",
"hint": "",
"ex": "1) “Can I order a custom cake?” 2) “Are you open on holidays?” 3) “Do you have gluten-free options?”",
"covers": "asked",
"multi": true
},
{
"key": "answers",
"label": "What you usually say back",
"hint": "The real facts.",
"ex": "custom cakes need 3 days’ notice, from $48; closed Christmas and New Year’s Day; no gluten-free, our kitchen uses wheat all day.",
"covers": "answers",
"multi": true
},
{
"key": "never",
"label": "Things you’d never write",
"hint": "",
"ex": "No emojis. Never “Dear valued customer”.",
"covers": "never",
"multi": false
},
{
"key": "tool",
"label": "Where you’ll save it",
"hint": "A Claude Project, or ChatGPT custom instructions.",
"ex": "A Claude Project",
"covers": "save",
"multi": false
}
],
"brief": [
[
"goal",
"Write a voice profile of how I write, then 3 reply templates in that voice."
],
[
"context",
"My real messages:\n{messages}\nThe 3 messages I answer most: {top3} (Answers: {answers})"
],
[
"format",
"Voice profile under 150 words (Tone, Words I use, Length, How I start, How I end, Never). Then the 3 templates, under 60 words each, with [brackets] for the parts that change."
],
[
"rules",
"Only describe what you can see in my messages. Quote my real phrases. Don’t make me sound fancier than I am. {never}"
]
],
"kit": "sounds-like-me",
"tools": [
[
"Claude",
"Free",
"Make a Project (Free includes up to 5), then Set project instructions, paste, Save."
],
[
"ChatGPT",
"Free",
"Save it in Settings → Personalization → Custom instructions."
],
[
"Gemini",
"Free",
"Customize → Skills → Create → Create manually. (Gems closed to new ones on 17 Nov 2026.)"
]
],
"stuck": [
[
"It sounds too formal",
"Paste 2 more casual messages and say “Match these.”"
],
[
"It forgets my voice in new chats",
"It only remembers if you saved it (step 2)."
],
[
"It copies my messages word for word",
"Say “Use my style, not my sentences.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "20–30 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Save it",
"d": "Copy the profile into the place your app keeps instructions.",
"ok": "Open a new chat (in Claude, inside your Project) and ask “What do you know about how I write?”"
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 2.3,
"winner": "template",
"reason": "The template answer gives a voice profile and short templates that use the real facts (3 days' notice from $48, holiday closures, no gluten-free because of wheat), while the plain answer is generic and long and leaves out those facts.",
"plainAsk": "Write 3 reply templates for my bakery customers.",
"plainOut": "Here are 3 reply templates you can copy and adjust. Swap the [brackets] for your details.\n\n## 1. Custom order inquiry\n\nHi [Name]! Thank you so much for thinking of us for your [birthday/wedding/event]. \n\nWe'd love to help. To put together a quote, could you tell me:\n- The date you need it by\n- How many people you're serving\n- Any flavor, design, or dietary needs (allergies, vegan, gluten-free, etc.)\n\nCustom orders need at least [X days] notice, and we ask for a [50%] deposit to hold your date. Once I have the details, I'll send you a quote within [24 hours].\n\nWarmly,\n[Your name]\n[Bakery name]\n\n## 2. Order confirmation and pickup details\n\nHi [Name]! Your order is confirmed. Here are the details:\n\n- Order: [items]\n- Pickup: [day, date, time]\n- Location: [address]\n- Total: [$ amount] ([paid / due at pickup])\n\nPlease bring this message or your name when you come by. If anything changes, let us know at least [24 hours] ahead. \n\nThank you for supporting a small bakery. We can't wait for you to try it!\n\n[Your name]\n[Bakery name]\n\n## 3. Complaint or issue response\n\nHi [Name], thank you for telling us, and I'm so sorry your [order/item] wasn't what you expected. \n\nWe want to make this right. Would you prefer [a replacement / a refund / a credit toward your next order]? If you can share a quick photo and a note about what happened, it helps us fix it on our end.\n\nWe appreciate your honesty, and we hope to earn another chance to treat you.\n\nSincerely,\n[Your name]\n[Bakery name]\n\n---\n\nWant me to adapt these? I can match your bakery's voice (cozy, playful, upscale), and I can add templates for out-of-stock items, wholesale requests, or \"we're sold out\" replies. Tell me your bakery's name and what you sell, and I'll tailor them.",
"kitOut": "## Voice profile\n\n- **Tone:** Warm, direct, friendly. Plain talk, no frills.\n- **Words I use:** \"Yes, we can,\" \"So sorry,\" \"Come early,\" \"See you then,\" \"Thanks!\" Short facts: \"8 inch, serves 12, $48.\"\n- **Length:** 1 to 3 short sentences. Often fragments.\n- **How I start:** A greeting with a name (\"Hi Jen!\", \"Hey Tom,\") or the answer right away (\"Yes, we can...\", \"So sorry, ...\").\n- **How I end:** A short send-off: \"See you then!\", \"Thanks!\", \"See you at 7.\" Or a quick tip: \"Come early, they go fast.\"\n- **Never:** Long intros, formal phrases, or filler. No hedging.\n\n## Templates\n\n**1) Custom cake**\n\nHi [name]! Yes, we can do a custom cake. We need 3 days' notice, and prices start from $48. Tell me the flavor, size and day you want. Pick up after [time]. See you then!\n\n**2) Holidays**\n\nHi [name]! We're closed Christmas and New Year's Day. [Other holiday: open / hours]. Come early, they go fast. See you then!\n\n**3) Gluten-free**\n\nHi [name]! So sorry, we don't have gluten-free options. Our kitchen uses wheat all day. [Optional: Our [item] is back [day]. See you then!]"
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"Replies for other questions",
"Add 3 more reply templates for: [your next 3 questions]."
],
[
"Short and long",
"For each template, give a one-line version for texts too."
],
[
"Use it every day",
"Format the profile so I can paste it into custom instructions."
]
],
"out": {
"text": "## Voice profile\n\n- **Tone:** Warm, direct, friendly. Plain talk, no frills.\n- **Words I use:** \"Yes, we can,\" \"So sorry,\" \"Come early,\" \"See you then,\" \"Thanks!\" Short facts: \"8 inch, serves 12, $48.\"\n- **Length:** 1 to 3 short sentences. Often fragments.\n- **How I start:** A greeting with a name (\"Hi Jen!\", \"Hey Tom,\") or the answer right away (\"Yes, we can...\", \"So sorry, ...\").\n- **How I end:** A short send-off: \"See you then!\", \"Thanks!\", \"See you at 7.\" Or a quick tip: \"Come early, they go fast.\"\n- **Never:** Long intros, formal phrases, or filler. No hedging.\n\n## Templates\n\n**1) Custom cake**\n\nHi [name]! Yes, we can do a custom cake. We need 3 days' notice, and prices start from $48. Tell me the flavor, size and day you want. Pick up after [time]. See you then!\n\n**2) Holidays**\n\nHi [name]! We're closed Christmas and New Year's Day. [Other holiday: open / hours]. Come early, they go fast. See you then!\n\n**3) Gluten-free**\n\nHi [name]! So sorry, we don't have gluten-free options. Our kitchen uses wheat all day. [Optional: Our [item] is back [day]. See you then!]"
},
"sample": "Sample, made up for testing. Mira and her bakery are fictional.",
"pdf": "../summaries/kit-sounds-like-me.html"
},
{
"id": "memo-to-handbook",
"name": "Voice memo → handbook",
"icon": "memo",
"promise": "Turn “let me explain” into a checklist anyone can follow.",
"covers": [
[
"task",
"The task"
],
[
"who",
"Who’ll use it"
],
[
"memo",
"Your memo"
],
[
"must",
"Must not miss"
],
[
"where",
"Where it lives"
]
],
"fields": [
{
"key": "task",
"label": "The task",
"hint": "One job, start to finish.",
"ex": "opening the bakery",
"covers": "task",
"multi": false
},
{
"key": "who",
"label": "Who will follow it",
"hint": "",
"ex": "A new weekend helper who has never opened the bakery.",
"covers": "who",
"multi": false
},
{
"key": "memo",
"label": "Explain it out loud",
"hint": "Tap Talk and ramble. Messy is fine.",
"ex": "ok so opening. um first thing you get in at six, lights, then the ovens, both ovens to 220 they take like 20 minutes. while thats heating you pull the dough from the walk-in, the buns proof on the left rack not the right one the right one is for loaves. oh and check the walk-in temp its on the door should be under 4 if its not text me. then coffee machine, flush it first. cash float is in the safe, 150 in the drawer, count it. at like 6:45 buns go in, 18 minutes, rotate at 9. sign goes out at 7 not before. wipe the counter with the blue spray not the green, green is for floors. if Tom's delivery comes sign for it and check the flour count. thats basically it",
"covers": "memo",
"multi": true
},
{
"key": "must",
"label": "The one thing they must not miss",
"hint": "",
"ex": "If the walk-in is over 4, text me.",
"covers": "must",
"multi": false
},
{
"key": "where",
"label": "Where it will live",
"hint": "",
"ex": "printed and taped inside the back door",
"covers": "where",
"multi": false
}
],
"brief": [
[
"goal",
"Turn my rambling explanation of {task} into a checklist and a short how-to guide a new person can follow."
],
[
"who_its_for",
"{who}"
],
[
"context",
"My transcript:\n{memo}"
],
[
"format",
"1) A numbered checklist with times. 2) A short guide: why each step matters. 3) Questions I didn’t answer. It will be {where}."
],
[
"rules",
"Keep every number, time and warning I said. Don’t add steps I didn’t say; put guesses under Questions. Never leave out: {must}"
]
],
"kit": "memo-to-handbook",
"tools": [
[
"Your phone",
"Free",
"Record a voice memo. Many phones show a transcript; or speak into the chat app’s microphone."
],
[
"Claude, ChatGPT or Gemini",
"Free",
"Paste the transcript."
]
],
"stuck": [
[
"It added steps I never said",
"Say “Remove anything not in my transcript; list it as a question instead.”"
],
[
"The transcript is a mess",
"That’s fine. AI is good at messy. Just fix names it misheard."
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "20–30 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Answer the questions",
"d": "Reply with answers to its questions, then ask for the final version to print.",
"ok": "A new person could do it without calling you."
}
],
"where": null,
"proof": {
"kitScore": 4.3,
"plainScore": 4.0,
"winner": "tie",
"reason": "The template answer keeps every detail and asks the useful open questions (safe code, 220 units, short delivery), but it adds a padded 'why' section and drops Mira's name. The plain answer is cleaner and grouped by time, but it drops Mira's name too, and it asks only two questions, missing the safe code and the 220 units.",
"plainAsk": "Turn this into a checklist:",
"plainOut": "# Opening Checklist\n\n## 6:00 AM: Arrive\n- [ ] Turn on the lights\n- [ ] Turn on both ovens and set them to 220 (they take about 20 minutes)\n- [ ] Check the walk-in temperature on the door. It should be under 4. If it isn't, text me.\n- [ ] Pull the dough from the walk-in\n  - [ ] Proof the buns on the **left** rack\n  - [ ] The right rack is for loaves only\n- [ ] Flush the coffee machine, then start the coffee\n- [ ] Get the cash float from the safe\n  - [ ] Put 150 in the drawer\n  - [ ] Count it\n\n## 6:45 AM: Baking\n- [ ] Put the buns in the oven for 18 minutes\n- [ ] Rotate them at 9 minutes\n\n## 7:00 AM: Open up\n- [ ] Put the sign out (not before 7)\n\n## Anytime\n- [ ] Wipe the counter with the **blue** spray (green is for floors only)\n- [ ] If Tom's delivery arrives, sign for it and check the flour count\n\n## Notes\n- \"Rotate at 9\" is read as 9 minutes into the bake. Please confirm.\n- The memo doesn't say whether the 150 is counted before or after it goes in the drawer. I put it in the order given.",
"kitOut": "# Bakery Opening: Weekend Helper Guide\n\n## 1) Opening checklist\n\n- [ ] **6:00** Arrive. Turn on the lights.\n- [ ] **6:00** Turn on both ovens and set them to **220**. They take about 20 minutes.\n- [ ] While the ovens heat, take the dough out of the walk-in.\n- [ ] Put the **buns** on the **left** rack to proof. **Not the right rack.** The right rack is for loaves.\n- [ ] Check the walk-in temperature on the door. It should be **under 4**. If it isn't, **text the owner**.\n- [ ] Flush the coffee machine first, then make the coffee.\n- [ ] Get the cash float from the safe. Put **150** in the drawer and **count it**.\n- [ ] Wipe the counter with the **blue** spray. **Not the green.** Green is for floors.\n- [ ] **6:45** Put the buns in the oven. Bake **18 minutes**.\n- [ ] **Rotate at 9.**\n- [ ] **7:00** Put the sign out. **Not before 7.**\n- [ ] If Tom's delivery comes, sign for it and check the flour count.\n\n## 2) Short guide: why each step matters\n\n- **Lights, then ovens at 220 at 6:00.** The ovens need about 20 minutes to heat. Starting them first means they are ready for the buns at 6:45.\n- **Dough out of the walk-in while the ovens heat.** This uses the heating time.\n- **Buns on the left rack, loaves on the right.** The racks are split by product. Putting buns on the right rack mixes them up with the loaves.\n- **Walk-in under 4.** Above 4 is a problem, so you text the owner. Don't wait to see if it fixes itself.\n- **Flush the coffee machine first.** Do this before making any coffee.\n- **Count the 150 float.** Counting it confirms the drawer starts correct.\n- **Blue spray on the counter, green on floors.** The two sprays are for different surfaces. Use the right one.\n- **Buns in at 6:45 for 18 minutes, rotate at 9.** Stick to the times so the buns are baked on schedule.\n- **Sign out at 7, not before.** 7:00 is the opening time for the sign.\n- **Tom's delivery.** Signing for it and checking the flour count records what arrived.\n\n## 3) Questions I didn't answer\n\nThese were not in your transcript, so I did not add them as steps.\n\n1. Is 220 in Celsius or Fahrenheit?\n2. What is \"rotate at 9\"? Is it 9 minutes into the bake, or 9:00 am? (Buns go in at 6:45 and bake 18 minutes, so 9:00 am looks too late. I'm guessing it means 9 minutes.)\n3. Rotate what? The trays?\n4. What is the combination or key for the safe? Who gives it to a new helper?\n5. Is the 150 in dollars? What do you do if the count doesn't match?\n6. What phone number should the helper text about the walk-in? What should they do with the dough or food if it's over 4?\n7. How long does the buns' proofing take, and how do they know the buns are ready for the oven?\n8. Which dough goes in the walk-in? Is there a loaf dough that also needs handling?\n9. When do loaves go in the oven?\n10. What does \"flush\" the coffee machine involve? Is there a button or a cycle?\n11. When should the doors open to customers? Is it at 7 when the sign goes out?\n12. What is the expected flour count, and who do I tell if it's wrong?\n13. What time does Tom's delivery usually arrive, and what else comes with it?\n14. Where are the blue and green sprays kept?\n15. What happens after opening? Are there any closing tasks?"
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"Print it",
"Make the checklist fit one printed page, in big text."
],
[
"Make sure they get it",
"Add 5 quick questions to check the new person understood."
],
[
"Photos to take",
"Mark the steps where a photo would help, and say what to photograph."
]
],
"out": {
"text": "# Bakery Opening: Weekend Helper Guide\n\n## 1) Opening checklist\n\n- [ ] **6:00** Arrive. Turn on the lights.\n- [ ] **6:00** Turn on both ovens and set them to **220**. They take about 20 minutes.\n- [ ] While the ovens heat, take the dough out of the walk-in.\n- [ ] Put the **buns** on the **left** rack to proof. **Not the right rack.** The right rack is for loaves.\n- [ ] Check the walk-in temperature on the door. It should be **under 4**. If it isn't, **text the owner**.\n- [ ] Flush the coffee machine first, then make the coffee.\n- [ ] Get the cash float from the safe. Put **150** in the drawer and **count it**.\n- [ ] Wipe the counter with the **blue** spray. **Not the green.** Green is for floors.\n- [ ] **6:45** Put the buns in the oven. Bake **18 minutes**.\n- [ ] **Rotate at 9.**\n- [ ] **7:00** Put the sign out. **Not before 7.**\n- [ ] If Tom's delivery comes, sign for it and check the flour count.\n\n## 2) Short guide: why each step matters\n\n- **Lights, then ovens at 220 at 6:00.** The ovens need about 20 minutes to heat. Starting them first means they are ready for the buns at 6:45.\n- **Dough out of the walk-in while the ovens heat.** This uses the heating time.\n- **Buns on the left rack, loaves on the right.** The racks are split by product. Putting buns on the right rack mixes them up with the loaves.\n- **Walk-in under 4.** Above 4 is a problem, so you text the owner. Don't wait to see if it fixes itself.\n- **Flush the coffee machine first.** Do this before making any coffee.\n- **Count the 150 float.** Counting it confirms the drawer starts correct.\n- **Blue spray on the counter, green on floors.** The two sprays are for different surfaces. Use the right one.\n- **Buns in at 6:45 for 18 minutes, rotate at 9.** Stick to the times so the buns are baked on schedule.\n- **Sign out at 7, not before.** 7:00 is the opening time for the sign.\n- **Tom's delivery.** Signing for it and checking the flour count records what arrived.\n\n## 3) Questions I didn't answer\n\nThese were not in your transcript, so I did not add them as steps.\n\n1. Is 220 in Celsius or Fahrenheit?\n2. What is \"rotate at 9\"? Is it 9 minutes into the bake, or 9:00 am? (Buns go in at 6:45 and bake 18 minutes, so 9:00 am looks too late. I'm guessing it means 9 minutes.)\n3. Rotate what? The trays?\n4. What is the combination or key for the safe? Who gives it to a new helper?\n5. Is the 150 in dollars? What do you do if the count doesn't match?\n6. What phone number should the helper text about the walk-in? What should they do with the dough or food if it's over 4?\n7. How long does the buns' proofing take, and how do they know the buns are ready for the oven?\n8. Which dough goes in the walk-in? Is there a loaf dough that also needs handling?\n9. When do loaves go in the oven?\n10. What does \"flush\" the coffee machine involve? Is there a button or a cycle?\n11. When should the doors open to customers? Is it at 7 when the sign goes out?\n12. What is the expected flour count, and who do I tell if it's wrong?\n13. What time does Tom's delivery usually arrive, and what else comes with it?\n14. Where are the blue and green sprays kept?\n15. What happens after opening? Are there any closing tasks?"
},
"sample": "Sample, made up for testing. Mira and her bakery are fictional.",
"pdf": "../summaries/kit-memo-to-handbook.html"
},
{
"id": "automate-task",
"name": "Automate a task",
"icon": "auto",
"promise": "Get one boring task to run on its own.",
"covers": [
[
"tasks",
"Your weekly tasks"
],
[
"apps",
"Your apps"
],
[
"plan",
"Your plan"
],
[
"already",
"What apps already do"
],
[
"safe",
"Safe limits"
]
],
"fields": [
{
"key": "tasks",
"label": "What you do every week",
"hint": "Include how long each takes.",
"ex": "answering cake order requests from my website’s Google Form (about 10 a week, 15 minutes each: I copy the details into my order sheet and email back to confirm), ordering flour every Monday, posting on Instagram.",
"covers": "tasks",
"multi": true
},
{
"key": "apps",
"label": "The apps you use",
"hint": "",
"ex": "Gmail, Google Sheets, Google Forms",
"covers": "apps",
"multi": false
},
{
"key": "plan",
"label": "Your automation plan",
"hint": "Zapier Free works.",
"ex": "Zapier Free: one trigger and one action, 100 tasks a month",
"covers": "plan",
"multi": false
},
{
"key": "already",
"label": "What your apps already do",
"hint": "So it doesn’t build it twice.",
"ex": "Google Forms already saves answers to a sheet.",
"covers": "already",
"multi": false
},
{
"key": "safe",
"label": "What it may never do alone",
"hint": "",
"ex": "It may only read or write drafts (like a Gmail draft I check). Never send, pay or delete on its own.",
"covers": "safe",
"multi": false
}
],
"brief": [
[
"goal",
"Help me automate one boring task, starting small."
],
[
"context",
"My weekly tasks: {tasks} My apps: {apps}. I’m on {plan}."
],
[
"format",
"1) The best task to start with, and why. 2) “When this happens” → “do this”, in plain words. 3) The exact request to paste into Zapier Copilot. 4) How to test it."
],
[
"rules",
"{safe} Skip anything my apps already do by themselves: {already} If it needs more than 2 steps, give me the 2-step version."
]
],
"kit": "automate-task",
"tools": [
[
"Zapier Free",
"Free",
"Use this one. A Zap is “when this happens” + “do this”. Copilot is Zapier’s chat box: type what you want and it builds the Zap. 100 tasks (runs) a month, checks every 15 minutes."
],
[
"Zapier’s 14-day trial",
"Free 14 days",
"Starts on its own when you sign up, no card. Allows extra steps, which stop when it ends."
],
[
"Claude Cowork",
"Paid",
"Does it from plain words on a schedule. Start with tasks that only read and draft."
]
],
"stuck": [
[
"Connecting my account fails",
"Allow pop-ups for zapier.com, then try again."
],
[
"The test finds no data",
"Send one real example first (fill in the form once), then test again."
],
[
"It says I need more steps",
"Use the 2-step version from step 1. (A new account’s 14-day trial allows more, until it ends.)"
],
[
"Nothing happened",
"Wait 15 minutes. Then open Zap history (Zapier’s list of every run) and look for errors."
]
],
"privacy": "Start with automations that draft, not send. Check what you connect: only the accounts this task needs.",
"time": "45–60 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini (free is fine). Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Build it with Copilot",
"d": "Sign in to Zapier, paste the Copilot request from step 1, and follow its steps to connect your apps.",
"ok": "Zapier shows your trigger and your action."
},
{
"t": "Test with one real example",
"d": "Send one real test (fill in your form once, or send yourself the email).",
"ok": "Zapier’s test shows your data. Then click Publish."
},
{
"t": "Watch the first run",
"d": "Do the real thing once and wait. Free plans check every 15 minutes.",
"ok": "The draft, row or note appears on its own. Screenshot it: that’s your proof."
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 2.3,
"winner": "template",
"reason": "The template answer gives the specific Zapier Free plan the person needed (form response to Gmail draft, a paste-ready Copilot request, a real test) while the plain answer is a generic multi-step bakery automation guide that ignores the one-trigger, one-action free limit.",
"plainAsk": "How do I automate my bakery cake orders with AI?",
"plainOut": "# Automating bakery cake orders with AI\n\nCake orders usually follow the same loop: a customer asks, you reply with details and a price, they pay a deposit, you remember the date, and you bake. AI can take over most of the typing and tracking. Here is a practical way to set it up.\n\n## 1. Map your current process first\n\nWrite down what happens from the first message to pickup:\n\n1. Customer asks (Instagram DM, text, email, website form, phone)\n2. You collect details: date, size or servings, flavor, design, allergies, pickup or delivery\n3. You quote a price\n4. They pay a deposit\n5. You schedule the bake and decoration\n6. You send a reminder, then they pick up\n\nMark the steps where you repeat yourself. Those are the ones to automate.\n\n## 2. Put every request into one intake form\n\nMessy DMs are the biggest time sink. Send everyone to a single order form (Google Forms, Jotform, Tally, or Shopify, Square or Wix if you have a site). Ask for:\n\n- Name, phone, email\n- Event date and pickup or delivery\n- Servings or size\n- Flavor, filling and frosting (use dropdowns)\n- Design notes and a reference photo upload\n- Allergies or dietary needs\n- Message on the cake\n\nPut the link in your Instagram bio, Facebook page, Google Business profile and your auto-replies. Dropdowns keep orders consistent, and the form tells you which details are missing before you start.\n\n## 3. Use AI to answer and quote\n\n- **Auto-replies:** Set up an Instagram or Facebook auto-response (Meta Business Suite has this built in). It sends the form link and your lead time.\n- **Reply drafts:** Give an AI assistant (Claude or ChatGPT) your menu, pricing rules, lead times, delivery area and policies. Paste in a customer message and it drafts the reply. You review it and send.\n- **Quote calculator:** Write your pricing rules out, for example \"6-inch serves 8-10, $55 base, fondant +$20, custom topper +$15, delivery $X per mile\". AI can turn a form entry into a quote. Or build the same math in a spreadsheet.\n- **Photo reference:** AI can describe a customer's inspiration photo, which helps you judge how complex it is and how long it will take.\n\n## 4. Connect the pieces with an automation tool\n\nZapier, Make or Airtable Automations can link the form to the rest of your workflow with no code. A typical chain:\n\n1. A new form entry is added to an Airtable or Google Sheets order tracker\n2. An AI step reads the entry and drafts a quote and confirmation email\n3. A deposit link (Stripe, Square or PayPal invoice) is sent\n4. When the deposit is paid, the order is marked \"Confirmed\" and a calendar event is created on the event date\n5. A reminder goes out one week and one day before pickup\n6. A thank-you and review request goes out after pickup\n\n## 5. Protect your capacity\n\nLimit orders so you don't overbook:\n\n- Set a maximum number of cakes per day in your calendar or form tool, and block dates automatically when you reach it\n- Set a minimum lead time (for example 7 days for custom cakes)\n- Flag rush or large orders so they come to you for manual approval\n\n## 6. Automate the baking-side admin\n\n- **Production list:** Have the tracker produce a weekly view sorted by date, with flavors, sizes and allergies.\n- **Ingredient and shopping lists:** Give AI your recipes and the week's orders, and it can total the flour, butter, eggs and so on.\n- **Labels and tickets:** Generate a printable order ticket for each cake.\n\n## What to keep human\n\n- Final pricing on complex designs\n- Allergy confirmation (always double-check this yourself)\n- Anything emotional, such as weddings, memorials or complaints\n- Reviewing AI drafts before they go out, at least at first\n\n## A simple starter plan\n\n**Week 1:** Build the order form and put it everywhere. Create a tracker spreadsheet.\n**Week 2:** Write your pricing rules and FAQ. Use an AI assistant to draft replies. Turn on auto-replies.\n**Week 3:** Add deposit links and calendar events using Zapier or Make.\n**Week 4:** Add reminders, review requests and the weekly production list.\n\n## Tools to consider\n\n- Forms: Google Forms, Tally, Jotform\n- Tracker: Airtable, Google Sheets, Notion\n- Automation: Zapier, Make\n- Payments: Square, Stripe, PayPal\n- All-in-one bakery options: Square Online, Shopify, or bakery software such as Bakesmart or Cakesmart. Check current pricing.\n- AI: Claude or ChatGPT for drafting and quotes\n\n## Tips\n\n- Start small. A form plus a tracker already saves hours.\n- Always take a deposit to cut down no-shows.\n- Keep a written policy page (cancellations, allergens, pickup) and link to it in every confirmation.\n\nIf you tell me where most of your orders come from (Instagram, phone, website), how many cakes you do per week, and which tools you already use, I can suggest a specific setup. I can also help write your pricing rules, the AI reply prompt, or the order form questions.",
"kitOut": "## 1) Best task to start with\n\n**Confirming cake order requests.** It's your biggest time cost: about 10 a week at 15 minutes each, which is roughly 2.5 hours a week. It's the same steps every time. It also fits your free plan, because 10 orders a week is about 40 tasks a month, well under the 100 limit.\n\nI'd skip the other two for now:\n- **Flour:** it's only one task a week, and ordering means paying, which this setup can't do.\n- **Instagram:** it needs your creative input each time.\n\n## 2) \"When this happens\" → \"do this\"\n\n**When this happens:** a new answer arrives in your cake order Google Form. (Zapier watches the form's response sheet in Google Sheets, so the trigger is \"New Spreadsheet Row\" in Google Sheets.)\n\n**Do this:** create a **Gmail draft** to that customer. It confirms their order using the details they entered, and it waits in your Drafts folder for you to check and send.\n\nYou don't need a step that copies details into your order sheet. Google Forms already saves each answer to a sheet, so you can use that sheet as your order sheet. Zapier never sends the email. You read each draft, fix anything, and press Send yourself. That takes about 1 minute instead of 15.\n\n## 3) Paste this into Zapier Copilot\n\n> When a new row is added in my Google Sheet \"Cake Orders (Form responses 1)\", create a draft in Gmail. Do not send it. Address the draft to the email in the customer's email column. Use the subject \"Your cake order request: [cake type/date]\". The body should say: \"Hi [name], thanks for your order request! Here is what I have: [cake type], [flavor], [servings], [pickup/delivery date], [notes]. I'll confirm the price and availability shortly. Thank you! [My name]\". Use the matching columns from the sheet for each bracket.\n\nBefore you paste it, change the sheet name and the bracket labels to match your form's real column headings. Also swap in your own name and wording.\n\n## 4) How to test it\n\n1. In Zapier, turn the Zap on only after the test step below works.\n2. Submit your own cake form with your own email address and made-up details, such as \"Test Cake, vanilla, 12 servings\".\n3. Open the Zap's trigger step and click **Test trigger**. Zapier should find your test row. If it doesn't, wait a minute and try again.\n4. Click **Test action** on the Gmail step. Then open Gmail → **Drafts**. You should see a draft addressed to you with all the details filled in correctly.\n5. Check that nothing was sent. The message should still be a draft, and your Sent folder should be unchanged.\n6. If a detail is blank or in the wrong place, edit the draft template in the Zap so the field matches the right column. Then run the test again.\n7. Delete the test row and the test draft by hand, then turn the Zap on.\n8. For the first week, read every draft before you send it. Zapier Free may check for new rows only every 15 minutes, so a draft can show up a bit late. That's normal.\n\n**Later, if it works well:** you could add a second step that tags the row as \"confirmed\". On the Free plan, though, you only get one action, so stay with the draft for now.",
"note": "Our first version scored 4.0: it picked a step Google Forms already does. We fixed the prompt and tested again."
},
"lead": "Claude, ChatGPT or Gemini (free is fine)",
"group": "make",
"guide": [
[
"Extra safe",
"Make the automation email me a summary first, instead of changing anything."
],
[
"Never used Zapier",
"Explain each setup step like I’ve never opened Zapier."
],
[
"Stay free",
"Keep it to one trigger and one action, so it fits Zapier’s free plan."
]
],
"out": {
"text": "## 1) Best task to start with\n\n**Confirming cake order requests.** It's your biggest time cost: about 10 a week at 15 minutes each, which is roughly 2.5 hours a week. It's the same steps every time. It also fits your free plan, because 10 orders a week is about 40 tasks a month, well under the 100 limit.\n\nI'd skip the other two for now:\n- **Flour:** it's only one task a week, and ordering means paying, which this setup can't do.\n- **Instagram:** it needs your creative input each time.\n\n## 2) \"When this happens\" → \"do this\"\n\n**When this happens:** a new answer arrives in your cake order Google Form. (Zapier watches the form's response sheet in Google Sheets, so the trigger is \"New Spreadsheet Row\" in Google Sheets.)\n\n**Do this:** create a **Gmail draft** to that customer. It confirms their order using the details they entered, and it waits in your Drafts folder for you to check and send.\n\nYou don't need a step that copies details into your order sheet. Google Forms already saves each answer to a sheet, so you can use that sheet as your order sheet. Zapier never sends the email. You read each draft, fix anything, and press Send yourself. That takes about 1 minute instead of 15.\n\n## 3) Paste this into Zapier Copilot\n\n> When a new row is added in my Google Sheet \"Cake Orders (Form responses 1)\", create a draft in Gmail. Do not send it. Address the draft to the email in the customer's email column. Use the subject \"Your cake order request: [cake type/date]\". The body should say: \"Hi [name], thanks for your order request! Here is what I have: [cake type], [flavor], [servings], [pickup/delivery date], [notes]. I'll confirm the price and availability shortly. Thank you! [My name]\". Use the matching columns from the sheet for each bracket.\n\nBefore you paste it, change the sheet name and the bracket labels to match your form's real column headings. Also swap in your own name and wording.\n\n## 4) How to test it\n\n1. In Zapier, turn the Zap on only after the test step below works.\n2. Submit your own cake form with your own email address and made-up details, such as \"Test Cake, vanilla, 12 servings\".\n3. Open the Zap's trigger step and click **Test trigger**. Zapier should find your test row. If it doesn't, wait a minute and try again.\n4. Click **Test action** on the Gmail step. Then open Gmail → **Drafts**. You should see a draft addressed to you with all the details filled in correctly.\n5. Check that nothing was sent. The message should still be a draft, and your Sent folder should be unchanged.\n6. If a detail is blank or in the wrong place, edit the draft template in the Zap so the field matches the right column. Then run the test again.\n7. Delete the test row and the test draft by hand, then turn the Zap on.\n8. For the first week, read every draft before you send it. Zapier Free may check for new rows only every 15 minutes, so a draft can show up a bit late. That's normal.\n\n**Later, if it works well:** you could add a second step that tags the row as \"confirmed\". On the Free plan, though, you only get one action, so stay with the draft for now."
},
"sample": "Sample, made up for testing. Mira and her bakery are fictional.",
"pdf": "../summaries/kit-automate-task.html"
},
{
"id": "reply-emails",
"name": "Reply to emails",
"icon": "mail",
"promise": "Answer a tricky email in 5 minutes, in your voice.",
"covers": [
[
"from",
"Who it’s from"
],
[
"asked",
"What they asked"
],
[
"answer",
"Your answer"
],
[
"tone",
"Your tone"
],
[
"length",
"Length"
],
[
"avoid",
"Don’t say"
]
],
"fields": [
{
"key": "name",
"label": "Who it’s from",
"hint": "",
"ex": "Dana",
"covers": "from",
"multi": false
},
{
"key": "relation",
"label": "Who they are to you",
"hint": "",
"ex": "a client I like and want to keep",
"covers": "from",
"multi": false
},
{
"key": "email",
"label": "Paste their email",
"hint": "",
"ex": "Hi! Our launch got moved, so we need to push the photoshoot from this Thursday to next week. Also, since it’s a shorter day now, can you lower the price? Thanks, Dana",
"covers": "asked",
"multi": true
},
{
"key": "answer",
"label": "Your answer, in one line",
"hint": "Yes, no, or yes but.",
"ex": "Agree to move the shoot, but keep the price.",
"covers": "answer",
"multi": false
},
{
"key": "facts",
"label": "Facts they don’t know",
"hint": "Dates, prices, reasons.",
"ex": "I’m a freelance photographer. Prep is already done, so the price stays the same. I’m free next Tuesday or Wednesday.",
"covers": "answer",
"multi": true
},
{
"key": "tone",
"label": "A line in your usual tone",
"hint": "Copy it from an email you sent.",
"ex": "Hi Sam, happy to help! Quick note on timing…",
"covers": "tone",
"multi": false
},
{
"key": "length",
"label": "How long",
"hint": "",
"ex": "Under 100 words. Ready to send.",
"covers": "length",
"multi": false
},
{
"key": "avoid",
"label": "What not to say or offer",
"hint": "",
"ex": "Don’t apologize. Don’t offer a discount.",
"covers": "avoid",
"multi": false
}
],
"brief": [
[
"goal",
"Reply to {name}. {answer}"
],
[
"who_its_for",
"{name}, {relation}."
],
[
"context",
"{facts} Their email:\n{email}"
],
[
"example",
"My usual tone: “{tone}”"
],
[
"format",
"{length}"
],
[
"rules",
"{avoid}"
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief, same result."
],
[
"Gemini",
"Free",
"Same brief, same result."
]
],
"stuck": [
[
"It sounds like a robot",
"Paste 2 real emails you sent and say “Match these.”"
],
[
"It promised something I can’t do",
"Say “Remove anything I didn’t tell you.” Then check every fact."
]
],
"privacy": "Take out phone numbers, addresses and anything private before you paste.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Fix it in one line",
"d": "Not quite right? Send one line:",
"p": "Shorter, and more like my tone line. Keep every fact.",
"ok": "It sounds like you."
},
{
"t": "Send it yourself",
"d": "Copy the reply into your email. Read it once and send.",
"ok": "Every fact in it is true."
}
],
"where": null,
"proof": {
"kitScore": 5.0,
"plainScore": 2.8,
"winner": "template",
"reason": "The template answer agrees to move the shoot, offers Tuesday or Wednesday and holds the price as the person needed, while the plain answer offers to reduce the price, leaves placeholders and adds extra notes.",
"plainAsk": "Reply to this email:",
"plainOut": "Subject: Re: Photoshoot date and pricing\n\nHi Dana,\n\nThanks for the heads-up, and congrats on getting closer to launch. Moving the shoot to next week works for me. Which days are you free? I can do [day/time] or [day/time]. Once you pick one, I'll send a confirmation.\n\nOn price, I'm happy to adjust for a shorter day. My rate is based on the time booked, so I'll resend the quote for the new length. If you tell me the hours you have in mind, I'll send the updated number today. A shorter day may mean fewer setups or looks, so we can also confirm the shot list to make sure we cover your priorities in the time you have.\n\nLet me know the new date and the hours, and I'll take it from there.\n\nBest,\n[Your name]\n\n---\n\nNotes for you, not part of the email:\n- I didn't know your rates or whether you have a rescheduling policy, so I left the price open instead of promising a figure. Fill in a number if you'd like to reply in one step. For example, \"the half-day rate is $X.\"\n- If you want to hold your rate, replace the second paragraph with: \"I can't lower the price, because the work and prep are the same. I can fit a shorter shoot into the same fee, or keep a full day to give you more content.\"\n- If the new date means you'll turn down other work, you can add a short rescheduling note.",
"kitOut": "Subject: Re: Photoshoot timing\n\nHi Dana,\n\nHappy to move it! I'm free next Tuesday or Wednesday, so pick whichever suits your new launch date.\n\nOn the price, I'll keep it as quoted. Prep is already done, and the shoot itself will be the same full scope and quality you're expecting.\n\nLet me know which day works, and I'll lock it in.\n\nBest,\n[Your name]",
"note": "Tested with the same made-up email as the example above."
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Say no, nicely",
"If the answer is no, offer one thing I can do instead."
],
[
"Firm but warm",
"Be friendly, but don’t leave room to negotiate."
],
[
"Pick from two",
"Give me a short version and a warmer version."
]
],
"out": {
"text": "Subject: Re: Photoshoot timing\n\nHi Dana,\n\nHappy to move it! I'm free next Tuesday or Wednesday, so pick whichever suits your new launch date.\n\nOn the price, I'll keep it as quoted. Prep is already done, and the shoot itself will be the same full scope and quality you're expecting.\n\nLet me know which day works, and I'll lock it in.\n\nBest,\n[Your name]"
},
"sample": "Sample, made up for testing. Dana and the photoshoot are fictional.",
"pdf": null
},
{
"id": "summarize",
"name": "Summarize a document",
"icon": "doc",
"promise": "Pull what matters to you out of a long document.",
"covers": [
[
"need",
"What you need"
],
[
"you",
"About you"
],
[
"doc",
"The document"
],
[
"shape",
"Shape"
]
],
"fields": [
{
"key": "need",
"label": "What you need to know",
"hint": "Not “summarize”: what do you need from it?",
"ex": "what changes for me and what I have to do",
"covers": "need",
"multi": false
},
{
"key": "you",
"label": "About you",
"hint": "So it picks what matters to you.",
"ex": "part-time (24 hours a week), I live 12 miles away, I usually drive.",
"covers": "you",
"multi": false
},
{
"key": "doc",
"label": "Paste the document",
"hint": "The whole thing. Long is fine.",
"ex": "NEW HYBRID WORK POLICY (effective March 2, 2027)\nAll full-time staff will work in the office Tuesday, Wednesday and Thursday. Mondays and Fridays are optional remote days. Part-time staff (under 30 hours a week) must be in the office on at least two of the three core days, chosen with their manager by February 15, 2027. Desk booking moves to the Spaces app; bookings open 7 days ahead and unclaimed desks are released at 10:00 a.m. The parking stipend rises from $40 to $65 a month for staff who come in three or more days a week. Staff who live more than 50 miles away may apply for an exception through HR by February 1, 2027. Home-office equipment purchased under the old policy stays with the employee. The monthly internet allowance of $30 ends for full-time staff but continues for part-time staff. Managers will review attendance quarterly; the first review is in June 2027. Questions go to hr@example.com.",
"covers": "doc",
"multi": true
},
{
"key": "shape",
"label": "How you want it back",
"hint": "",
"ex": "5 bullets max, then “What I must do, by when”.",
"covers": "shape",
"multi": false
}
],
"brief": [
[
"goal",
"Tell me {need}."
],
[
"who_its_for",
"Me: {you}"
],
[
"context",
"{doc}"
],
[
"format",
"{shape}"
],
[
"rules",
"Quote dates and dollar amounts exactly. Say “not stated” if something isn’t in it."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It’s too long",
"Say “Half as long. Keep only what changes for me.”"
],
[
"It said something that isn’t there",
"Say “Quote the line that says that.” If it can’t, it isn’t there."
]
],
"privacy": "Take out names and account numbers first. For work documents, check your company allows it.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Check one fact",
"d": "Pick one date or number in the answer and find it in the original.",
"ok": "It matches word for word."
},
{
"t": "Ask what you missed",
"d": "Send:",
"p": "What in this document affects me that I didn’t ask about?",
"ok": "You learn one thing you didn’t think to ask."
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 3.5,
"winner": "template",
"reason": "The template answer is tailored to the part-time employee (2 days, parking only at 3+ days, internet allowance kept, Feb 15 action) with an action list, while the plain answer is a generic summary that leaves the reader to work out what applies.",
"plainAsk": "Summarize this:",
"plainOut": "**Summary: New hybrid work policy (effective March 2, 2027)**\n\n**Schedule**\n- Full-time staff: in the office Tuesday, Wednesday and Thursday. Monday and Friday are optional remote days.\n- Part-time staff (under 30 hours a week): in the office at least two of the three core days. They choose the days with their manager by **February 15, 2027**.\n\n**Desks and perks**\n- Desk booking moves to the Spaces app. Bookings open 7 days ahead, and unclaimed desks are released at 10:00 a.m.\n- The parking stipend rises from $40 to $65 a month for staff who come in three or more days a week.\n- The $30 monthly internet allowance ends for full-time staff. Part-time staff keep it.\n- Home-office equipment bought under the old policy stays with the employee.\n\n**Exceptions and review**\n- Staff who live more than 50 miles away can apply to HR for an exception by **February 1, 2027**.\n- Managers will review attendance quarterly. The first review is in June 2027.\n\n**Questions:** hr@example.com\n\n**Key dates:** Feb 1 (exception deadline), Feb 15 (part-time day selection), Mar 2 (policy starts), June 2027 (first attendance review).",
"kitOut": "**What changes for you**\n\n- **Office days:** You must be in the office at least two of the three core days (Tuesday, Wednesday, Thursday). You choose which two with your manager. The policy takes effect March 2, 2027. Mondays and Fridays are optional remote days.\n- **Desk booking:** Desks are booked in the Spaces app. Bookings open 7 days ahead, and unclaimed desks are released at 10:00 a.m. The policy doesn't say whether part-time staff get a fixed desk (not stated).\n- **Parking:** The stipend rises from $40 to $65 a month, but only for staff who come in three or more days a week. If you're in just your two minimum days, the policy doesn't say you'd get any stipend (not stated). You'd need to come in all three core days to qualify for $65.\n- **Internet allowance:** The $30 monthly allowance ends for full-time staff but continues for part-time staff, so you keep it. Home-office equipment bought under the old policy also stays with you.\n- **Not relevant to you, with one new check:** The distance exception is for staff who live more than 50 miles away, and you live 12 miles away. Managers will review attendance quarterly, and the first review is in June 2027.\n\n**What I must do, by when**\n\n- **By February 15, 2027:** Agree with your manager which two (or three) of Tuesday, Wednesday and Thursday you'll be in the office. If you want the $65 parking stipend, pick all three.\n- **Before March 2, 2027:** Get set up on the Spaces app so you can book desks from your first office day.\n- **By February 1, 2027:** Nothing. The exception deadline doesn't apply to you.\n- **Questions:** Email hr@example.com. Ask them what the policy leaves unstated: whether you get the parking stipend on two days, and whether part-time staff get fixed desks.",
"note": null
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Just the deadlines",
"Start with every date and deadline, in order."
],
[
"Explain it simply",
"Explain it like I’m new to this. Define any jargon in one line."
],
[
"Prove it",
"Under each bullet, quote the sentence it came from."
]
],
"out": {
"text": "**What changes for you**\n\n- **Office days:** You must be in the office at least two of the three core days (Tuesday, Wednesday, Thursday). You choose which two with your manager. The policy takes effect March 2, 2027. Mondays and Fridays are optional remote days.\n- **Desk booking:** Desks are booked in the Spaces app. Bookings open 7 days ahead, and unclaimed desks are released at 10:00 a.m. The policy doesn't say whether part-time staff get a fixed desk (not stated).\n- **Parking:** The stipend rises from $40 to $65 a month, but only for staff who come in three or more days a week. If you're in just your two minimum days, the policy doesn't say you'd get any stipend (not stated). You'd need to come in all three core days to qualify for $65.\n- **Internet allowance:** The $30 monthly allowance ends for full-time staff but continues for part-time staff, so you keep it. Home-office equipment bought under the old policy also stays with you.\n- **Not relevant to you, with one new check:** The distance exception is for staff who live more than 50 miles away, and you live 12 miles away. Managers will review attendance quarterly, and the first review is in June 2027.\n\n**What I must do, by when**\n\n- **By February 15, 2027:** Agree with your manager which two (or three) of Tuesday, Wednesday and Thursday you'll be in the office. If you want the $65 parking stipend, pick all three.\n- **Before March 2, 2027:** Get set up on the Spaces app so you can book desks from your first office day.\n- **By February 1, 2027:** Nothing. The exception deadline doesn't apply to you.\n- **Questions:** Email hr@example.com. Ask them what the policy leaves unstated: whether you get the parking stipend on two days, and whether part-time staff get fixed desks."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "meeting-actions",
"name": "Meeting notes into actions",
"icon": "list",
"promise": "Turn messy notes into who does what, by when.",
"covers": [
[
"goal",
"What it’s for"
],
[
"notes",
"Your notes"
],
[
"shape",
"Shape"
]
],
"fields": [
{
"key": "goal",
"label": "What you want back",
"hint": "",
"ex": "a to-do list we can share",
"covers": "goal",
"multi": false
},
{
"key": "notes",
"label": "Paste your notes",
"hint": "Messy is fine. Typos too.",
"ex": "mtg w/ Priya, Leo, Sam re: spring fundraiser\n- venue: Leo calling church hall + library, need answer before we print anything\n- flyers - Sam designs, print by mar 1?\n- budget cap 800\n- Priya emails last yr donors (list in drive)\n- need someone for food permits?? nobody took it\n- next mtg thurs",
"covers": "notes",
"multi": true
},
{
"key": "shape",
"label": "How you want it laid out",
"hint": "",
"ex": "A table: task, owner, due date. Then one line for the next meeting.",
"covers": "shape",
"multi": false
}
],
"brief": [
[
"goal",
"Turn my notes into {goal}."
],
[
"context",
"{notes}"
],
[
"format",
"{shape}"
],
[
"rules",
"Flag any task with no owner or no date. Don’t invent owners or dates."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It guessed an owner",
"Say “Remove every owner I didn’t write. Mark them missing.”"
],
[
"The table won’t paste nicely",
"Say “Give it as a plain list instead, one task per line.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Fill the gaps",
"d": "Decide the missing owners and dates, then send:",
"p": "Here are the missing owners and dates: [type them]. Update the table.",
"ok": "Every row has a name and a date."
},
{
"t": "Send it to the group",
"d": "Copy the table into your email or group chat.",
"ok": "Everyone knows their task."
}
],
"where": null,
"proof": {
"kitScore": 4.3,
"plainScore": 4.3,
"winner": "tie",
"reason": "The template answer has the task/owner/due table with flags but invents a separate unowned print task, while the plain answer matches the notes (Sam owns flyers, print Mar 1) but has no due column.",
"plainAsk": "Clean up these meeting notes:",
"plainOut": "# Spring Fundraiser Planning Meeting\n\n**Attendees:** Priya, Leo, Sam\n**Next meeting:** Thursday\n\n## Decisions\n- Budget cap: $800\n\n## Action items\n| Owner | Task | Notes |\n|---|---|---|\n| Leo | Call the church hall and the library about the venue | We need an answer before anything is printed |\n| Sam | Design the flyers | Target print date: March 1 (to be confirmed) |\n| Priya | Email last year's donors | The list is in the Drive |\n| **Unassigned** | Food permits | Nobody took this one. Please assign it at Thursday's meeting, or sooner. |\n\n## Open questions\n- Which venue will we use? Leo's answer decides this, and the flyers depend on it.\n- Is March 1 the right print date? It needs to be confirmed, and it depends on the venue.\n- Who will handle food permits?",
"kitOut": "# Spring Fundraiser: To-Do List\n\nMeeting with Priya, Leo, and Sam\n\n| Task | Owner | Due date |\n|---|---|---|\n| Call the church hall and the library about the venue. We need an answer before anything is printed. | Leo | **No date set.** It has to come before printing. |\n| Design the flyers | Sam | **No date set** |\n| Print the flyers | **No owner** (Sam is designing, but nobody said who prints) | Mar 1 (Sam's note had a question mark, so confirm it) |\n| Email last year's donors (list is in the Drive) | Priya | **No date set** |\n| Get the food permits | **No owner.** Nobody took it. | **No date set** |\n| Stay within the $800 budget cap | **Whole team.** This is a limit, not a task. | n/a |\n\n**Flags**\n- **No owner:** printing the flyers, and the food permits.\n- **No date:** the venue calls, flyer design, the donor email, and the food permits.\n- **Dependency:** the venue answer comes first. Flyers shouldn't be printed until Leo hears back, so the Mar 1 print date depends on it.\n\n**Next meeting:** Thursday (no time or place was noted).",
"note": null
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"A message for the team",
"Then write a short group-chat message with each person’s tasks."
],
[
"Only my tasks",
"Then list only the tasks for [your name], with dates."
],
[
"What we didn’t decide",
"Then list the decisions we still need to make."
]
],
"out": {
"text": "# Spring Fundraiser: To-Do List\n\nMeeting with Priya, Leo, and Sam\n\n| Task | Owner | Due date |\n|---|---|---|\n| Call the church hall and the library about the venue. We need an answer before anything is printed. | Leo | **No date set.** It has to come before printing. |\n| Design the flyers | Sam | **No date set** |\n| Print the flyers | **No owner** (Sam is designing, but nobody said who prints) | Mar 1 (Sam's note had a question mark, so confirm it) |\n| Email last year's donors (list is in the Drive) | Priya | **No date set** |\n| Get the food permits | **No owner.** Nobody took it. | **No date set** |\n| Stay within the $800 budget cap | **Whole team.** This is a limit, not a task. | n/a |\n\n**Flags**\n- **No owner:** printing the flyers, and the food permits.\n- **No date:** the venue calls, flyer design, the donor email, and the food permits.\n- **Dependency:** the venue answer comes first. Flyers shouldn't be printed until Leo hears back, so the Mar 1 print date depends on it.\n\n**Next meeting:** Thursday (no time or place was noted)."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "plan-week",
"name": "Plan your week",
"icon": "cal",
"promise": "Fit the work that matters into a real week.",
"covers": [
[
"goal",
"The goal"
],
[
"fixed",
"Fixed times"
],
[
"work",
"The work"
],
[
"energy",
"Your energy"
],
[
"shape",
"Shape"
],
[
"limits",
"Limits"
]
],
"fields": [
{
"key": "goal",
"label": "What the week must get done",
"hint": "",
"ex": "finish the grant report by Friday 5pm and don’t work evenings",
"covers": "goal",
"multi": false
},
{
"key": "fixed",
"label": "Your fixed times",
"hint": "Work hours, meetings, pickups.",
"ex": "Work 9–5 Mon–Fri. Fixed: team meeting Mon 10–11, dentist Wed 2–3, kid pickup 4:30 daily.",
"covers": "fixed",
"multi": true
},
{
"key": "work",
"label": "The work, and how long it takes",
"hint": "Guess the hours. Note what you’re waiting on.",
"ex": "Grant report needs about 8 hours: draft, numbers from Jo (she sends Tue), final review.",
"covers": "work",
"multi": true
},
{
"key": "energy",
"label": "When you focus best",
"hint": "",
"ex": "mornings",
"covers": "energy",
"multi": false
},
{
"key": "shape",
"label": "How you want the plan",
"hint": "",
"ex": "A day-by-day table: time block and task. Then 3 risks.",
"covers": "shape",
"multi": false
},
{
"key": "limits",
"label": "Your limits",
"hint": "",
"ex": "No work after 5. Put the hardest work in mornings.",
"covers": "limits",
"multi": false
}
],
"brief": [
[
"goal",
"Plan my week so I {goal}."
],
[
"context",
"{fixed} {work} I focus best in {energy}."
],
[
"format",
"{shape}"
],
[
"rules",
"{limits}"
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It packed every hour",
"Say “Leave one empty hour a day for surprises.”"
],
[
"It ignored my energy",
"Say “Move the hardest work to [mornings]. Easy tasks after lunch.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Put it in your calendar",
"d": "Add the blocks to your calendar so the plan is real.",
"ok": "Each block has a time and a name."
},
{
"t": "Replan midweek",
"d": "Wednesday went sideways? Send:",
"p": "Wednesday didn’t go to plan. Here’s what’s left: [type it]. Replan Thursday and Friday.",
"ok": "The rest of the week still fits."
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 2.5,
"winner": "template",
"reason": "The template answer delivers a concrete Mon-Fri plan with the fixed commitments, Jo's Tuesday numbers, a Friday finish and risks, while the plain answer only asks for information and gives no plan.",
"plainAsk": "Help me plan my week. I have a lot going on.",
"plainOut": "Happy to help. I can't see your calendar or to-do list, so I need a few things from you first. Answer whatever you can in a line or two, and a messy brain-dump is fine.\n\n1. **What's on your plate?** List everything: work tasks, appointments, errands, social plans, deadlines. Don't sort it yet.\n2. **What's fixed?** Meetings, classes, pickups and anything else with a set time or date.\n3. **What's the most important thing this week?** If only one or two things get done, which ones?\n4. **What are your limits?** Think work hours, energy levels (mornings or evenings?), sleep, and any days that are already packed.\n5. **What do you want to protect?** Exercise, rest, time with people, or a hobby.\n\n## What I'll do with your answers\n\n- Sort everything into **must do**, **should do** and **nice to do**.\n- Put the fixed commitments on the calendar first, then fit the rest around them.\n- Give your hardest tasks your best hours, and group small errands together.\n- Leave buffer time, because plans nearly always run over.\n- Hand you a day-by-day plan, plus a short list of things to drop or move if the week gets too full.\n\n## If you'd rather start now\n\nPaste your list in this format, and I'll build the plan right away:\n\n```\nFixed: Mon 10am dentist, Wed 2pm team meeting...\nTo do: finish report (due Fri), grocery run, call mom...\nWant to protect: gym 3x, Sunday evening off\n```\n\nWhat's on your plate?",
"kitOut": "# Week plan: grant report due Fri 5pm\n\n**Assumption:** pickup is at 4:30, so your real workday is 9:00 to 4:30. Nothing is scheduled after 5. The report takes about 8 hours, and I've left Friday mostly free as a buffer.\n\n| Day | Time block | Task |\n|---|---|---|\n| **Mon** | 9:00–10:00 | Hardest work first. Outline the report and write the sections that don't need Jo's numbers (the argument and narrative). |\n| | 10:00–11:00 | Team meeting |\n| | 11:00–12:30 | Keep drafting. Leave clearly marked placeholders where numbers go. |\n| | 1:00–4:30 | Other work. **Report time: 2.5 hrs** |\n| **Tue** | 9:00–11:00 | Finish the full draft. This is the hardest writing, so it gets the morning. |\n| | 11:00–12:00 | Message Jo to confirm the numbers are coming. Then do other work. |\n| | 1:00–2:00 | When Jo's numbers arrive, put them in the report. |\n| | 2:00–4:30 | Other work. **Report time: 3 hrs (running total 5.5)** |\n| **Wed** | 9:00–10:30 | Revise the draft around the real numbers. Fix any places where the story and the data don't match. |\n| | 10:30–2:00 | Other work |\n| | 2:00–3:00 | Dentist |\n| | 3:00–4:30 | Other work. **Report time: 1.5 hrs (running total 7)** |\n| **Thu** | 9:00–10:00 | Final review. Read it start to finish with fresh eyes, check the numbers and formatting, and list the fixes. |\n| | 10:00–4:30 | Other work. Make the fixes from your list if you need them. **Report time: 1 hr (total 8)** |\n| **Fri** | 9:00–10:00 | Last read-through and fixes. Submit by **noon**. |\n| | 10:00–4:30 | Other work. The afternoon is free buffer, so Friday 5pm isn't your only margin. |\n\nAll report work sits in the morning, apart from the Tuesday number insertion, which depends on when Jo's numbers arrive.\n\n## 3 risks\n\n1. **Jo's numbers come late or change.** The whole schedule leans on Tuesday. Ask her today for a firm time, even \"by noon Tue\". If they slip, the Wed 9:00 block still works, and Thu and Fri can absorb up to a day of delay. Tell Jo what format you need, so you don't have to reformat the numbers when they arrive.\n2. **The numbers change the story.** If the data is weaker or different than you expect, Wednesday's 1.5 hours may not be enough. Protect it by writing the Monday and Tuesday narrative flexibly. Also use the Thursday review and Friday morning as overflow, since they're already in the plan.\n3. **Mornings get eaten.** Mon 10–11 and the Wed dentist break up your best focus time, and unplanned asks can take over the rest. Block your calendar for the report slots now and mark them busy. If a morning slot is lost, move that work to the next morning rather than to the evening. Because of the 4:30 pickup, it's the afternoons, not the evenings, that you can sacrifice.",
"note": null
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Room to breathe",
"Leave a 30-minute empty block every afternoon."
],
[
"Easy to copy into my calendar",
"Give each block as one line: day, start, end, title."
],
[
"A plan B",
"Say what to drop first if a day goes wrong."
]
],
"out": {
"text": "# Week plan: grant report due Fri 5pm\n\n**Assumption:** pickup is at 4:30, so your real workday is 9:00 to 4:30. Nothing is scheduled after 5. The report takes about 8 hours, and I've left Friday mostly free as a buffer.\n\n| Day | Time block | Task |\n|---|---|---|\n| **Mon** | 9:00–10:00 | Hardest work first. Outline the report and write the sections that don't need Jo's numbers (the argument and narrative). |\n| | 10:00–11:00 | Team meeting |\n| | 11:00–12:30 | Keep drafting. Leave clearly marked placeholders where numbers go. |\n| | 1:00–4:30 | Other work. **Report time: 2.5 hrs** |\n| **Tue** | 9:00–11:00 | Finish the full draft. This is the hardest writing, so it gets the morning. |\n| | 11:00–12:00 | Message Jo to confirm the numbers are coming. Then do other work. |\n| | 1:00–2:00 | When Jo's numbers arrive, put them in the report. |\n| | 2:00–4:30 | Other work. **Report time: 3 hrs (running total 5.5)** |\n| **Wed** | 9:00–10:30 | Revise the draft around the real numbers. Fix any places where the story and the data don't match. |\n| | 10:30–2:00 | Other work |\n| | 2:00–3:00 | Dentist |\n| | 3:00–4:30 | Other work. **Report time: 1.5 hrs (running total 7)** |\n| **Thu** | 9:00–10:00 | Final review. Read it start to finish with fresh eyes, check the numbers and formatting, and list the fixes. |\n| | 10:00–4:30 | Other work. Make the fixes from your list if you need them. **Report time: 1 hr (total 8)** |\n| **Fri** | 9:00–10:00 | Last read-through and fixes. Submit by **noon**. |\n| | 10:00–4:30 | Other work. The afternoon is free buffer, so Friday 5pm isn't your only margin. |\n\nAll report work sits in the morning, apart from the Tuesday number insertion, which depends on when Jo's numbers arrive.\n\n## 3 risks\n\n1. **Jo's numbers come late or change.** The whole schedule leans on Tuesday. Ask her today for a firm time, even \"by noon Tue\". If they slip, the Wed 9:00 block still works, and Thu and Fri can absorb up to a day of delay. Tell Jo what format you need, so you don't have to reformat the numbers when they arrive.\n2. **The numbers change the story.** If the data is weaker or different than you expect, Wednesday's 1.5 hours may not be enough. Protect it by writing the Monday and Tuesday narrative flexibly. Also use the Thursday review and Friday morning as overflow, since they're already in the plan.\n3. **Mornings get eaten.** Mon 10–11 and the Wed dentist break up your best focus time, and unplanned asks can take over the rest. Block your calendar for the report slots now and mark them busy. If a morning slot is lost, move that work to the next morning rather than to the evening. Because of the 4:30 pickup, it's the afternoons, not the evenings, that you can sacrifice."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "social-post",
"name": "One post in your voice",
"icon": "chat",
"promise": "Write one post that sounds like you and uses your facts.",
"covers": [
[
"what",
"What it’s about"
],
[
"who",
"Who follows you"
],
[
"facts",
"The facts"
],
[
"voice",
"Your voice"
],
[
"format",
"Platform and length"
],
[
"avoid",
"Don’t say"
]
],
"fields": [
{
"key": "what",
"label": "What the post announces",
"hint": "",
"ex": "our new cardamom buns",
"covers": "what",
"multi": false
},
{
"key": "who",
"label": "Who follows you",
"hint": "",
"ex": "Locals who stop by on the way to work.",
"covers": "who",
"multi": false
},
{
"key": "facts",
"label": "The facts",
"hint": "What, when, price.",
"ex": "Saturdays only, from 8am, $4.50 each, made with real cardamom from a Swedish recipe my grandmother used. They usually sell out by 11.",
"covers": "facts",
"multi": true
},
{
"key": "past",
"label": "Paste one past post you liked",
"hint": "Its voice is the example AI copies.",
"ex": "Rye loaves are back. Crusty outside, soft inside, gone by noon. See you at 7.",
"covers": "voice",
"multi": true
},
{
"key": "format",
"label": "Where, and how long",
"hint": "",
"ex": "Instagram caption, under 40 words, no hashtags.",
"covers": "format",
"multi": false
},
{
"key": "avoid",
"label": "Words to never use",
"hint": "",
"ex": "No emojis. Don’t say “indulge”, “mouthwatering” or “treat yourself”.",
"covers": "avoid",
"multi": false
}
],
"brief": [
[
"goal",
"Announce {what}."
],
[
"who_its_for",
"{who}"
],
[
"context",
"{facts}"
],
[
"example",
"A past post: “{past}”"
],
[
"format",
"{format}"
],
[
"rules",
"{avoid}"
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It sounds like an ad",
"Paste 2 more of your real posts and say “Match these.”"
],
[
"It added emojis anyway",
"Say “Remove every emoji and hashtag.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Pick and tweak",
"d": "Change one word if you like, then post it yourself.",
"ok": "Every fact is true."
},
{
"t": "Want a month of them?",
"d": "Next, try A month of posts. It uses this same voice."
}
],
"where": null,
"proof": {
"kitScore": 5.0,
"plainScore": 2.3,
"winner": "template",
"reason": "The template answer is a ready-to-post caption of about 30 words with no emoji or hashtags that includes all the required details (Saturdays from 8am, $4.50, grandmother's Swedish recipe, gone by 11), while the plain answer uses emojis and hashtags, runs long.",
"plainAsk": "Write an Instagram post for my bakery’s new cardamom buns.",
"plainOut": "Here's an Instagram post you can use. I didn't have your bakery's name, prices or hours, so I left placeholders for them.\n\n---\n\n**Caption:**\n\nCardamom buns are here. 🤎\n\nSoft, buttery dough. Freshly ground cardamom. A sweet, spiced swirl in every bite. They're baked fresh each morning, and they smell as good as they taste.\n\nCome early, because they won't last long.\n\n📍 [Bakery name], [address]\n🕖 [Hours]\n💰 [Price] each, or [price] for a box of 4\n\nTag the friend you'd share one with (or don't, and keep both). 😉\n\n#cardamombuns #freshbaked #localbakery #bakerylove #pastrylover #[yourcity]eats #supportlocal #morningtreat\n\n---\n\n**Photo ideas:**\n- A close-up of a bun being pulled apart, so the swirl shows.\n- A tray of buns fresh out of the oven, with steam or morning light.\n- A hand holding one bun next to a coffee.\n\n**Shorter version (for Stories or a Reel):**\n\nNew at [Bakery name]: cardamom buns. Warm, spiced and baked fresh daily. Come get one before they sell out. 🤎\n\n---\n\nIf you give me your bakery's name, location, price, tone (cozy, playful or upscale) and whether the buns are seasonal, I can tailor this further.",
"kitOut": "Cardamom buns, Saturdays only, from 8am. $4.50 each, made with real cardamom from my grandmother's Swedish recipe. Grab one on your way to work. They're usually gone by 11.",
"note": null
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Options to pick from",
"Give me 3 versions: one short, one funny, one plain."
],
[
"A photo idea",
"Also suggest one photo I could take with my phone."
],
[
"Another platform",
"Then rewrite it for Facebook, a little longer and friendlier."
]
],
"out": {
"text": "Cardamom buns, Saturdays only, from 8am. $4.50 each, made with real cardamom from my grandmother's Swedish recipe. Grab one on your way to work. They're usually gone by 11."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "compare-decide",
"name": "Compare and decide",
"icon": "scale",
"promise": "Lay out your options and get one clear pick.",
"covers": [
[
"decision",
"The decision"
],
[
"options",
"The options"
],
[
"musts",
"Your must-haves"
]
],
"fields": [
{
"key": "decision",
"label": "What you’re choosing",
"hint": "",
"ex": "the best apartment for me",
"covers": "decision",
"multi": false
},
{
"key": "options",
"label": "Paste the options and their facts",
"hint": "Prices, times, what’s included.",
"ex": "Option A: 1-bed, $1,650/mo, 25 min commute by train, in-unit laundry, no parking, 12-month lease.\nOption B: 2-bed, $1,900/mo, 40 min commute by car, laundry in building, 1 parking spot, 12-month lease.\nOption C: studio, $1,350/mo, 10 min walk to work, no laundry (laundromat 2 blocks), no parking, 6-month lease.",
"covers": "options",
"multi": true
},
{
"key": "musts",
"label": "Your must-haves, most important first",
"hint": "The order is what makes the pick.",
"ex": "1) under $1,700 a month, 2) commute under 30 minutes, 3) laundry at home. I don’t own a car.",
"covers": "musts",
"multi": true
}
],
"brief": [
[
"goal",
"Pick {decision}."
],
[
"context",
"{options}"
],
[
"rules",
"My must-haves, in order: {musts}"
],
[
"format",
"A table comparing them on my must-haves, then one recommendation and why."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It won’t pick one",
"Say “You must pick one. Then say what would change your mind.”"
],
[
"It added facts I didn’t give",
"Say “Use only my facts. Mark anything else as unknown.”"
]
],
"privacy": "Keep account numbers and addresses out.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Check the table",
"d": "Make sure every number in the table matches what you pasted.",
"ok": "Nothing new appeared."
},
{
"t": "Sleep on it",
"d": "Still unsure? Send:",
"p": "What would have to be true for the second-best option to win?",
"ok": "You know what would change your mind."
}
],
"where": null,
"proof": {
"kitScore": 5.0,
"plainScore": 2.5,
"winner": "template",
"reason": "The template answer checks each apartment against the ranked must-haves and clearly recommends Option A without inventing facts, while the plain answer ignores the must-haves, makes up cost estimates, and gives mixed advice (any of the three).",
"plainAsk": "Which of these apartments should I pick?",
"plainOut": "**Short answer: Option A, unless you own a car you can't live without. Then it's B.**\n\nI don't know your budget, whether you have a car, or how long you plan to stay. I've assumed no car and a normal budget. The reasoning below shows where that changes the answer.\n\n## Real monthly cost\n\n| | A | B | C |\n|---|---|---|---|\n| Rent | $1,650 | $1,900 | $1,350 |\n| Laundry | $0 | about $0 to $30 (in building) | about $40 to $60 (laundromat, plus your time) |\n| Commute | train pass (roughly $100 to $200, depending on your city) | gas, parking at work, wear on the car (often $200 or more) | $0 |\n| **Rough total** | **about $1,750 to $1,850** | **about $2,100 or more** | **about $1,400 to $1,410** |\n\nThe commute figures are guesses. Plug in your real train fare and your real parking and gas costs.\n\n## How each one fits\n\n**A: 1-bed, $1,650, 25 min train, in-unit laundry.**\n- You get a separate bedroom, laundry at home, and a commute you can read or relax on.\n- The cost is about $300 a month more than C, and there's no parking.\n- It's the best balance if you don't drive much.\n\n**B: 2-bed, $1,900, 40 min drive, parking.**\n- It only makes sense if you need the second bedroom (roommate, partner, home office, kid) or you must have a car.\n- If you split it with a roommate, your share is about $950 and it becomes the cheapest option by far.\n- If you live alone, you pay the most, have the longest commute, and drive that commute every day.\n\n**C: studio, $1,350, 10 min walk, no laundry, 6-month lease.**\n- It's the cheapest, and it has the best commute. Losing 40 minutes of round-trip commuting each day adds up to about 3 hours a week, compared with A.\n- The downsides are a small space, hauling laundry, and a 6-month lease. The short lease is good if you're unsure about the city or job. It's bad if you hate moving, because the rent may go up at renewal.\n- Over a year, C saves roughly $4,000 or more compared with A.\n\n## How to decide\n\n- **Pick C** if you want to save money, you may move or change jobs within a year, and you can live in one room.\n- **Pick A** if you want a real bedroom and easy laundry, and you're fine paying about $300 a month more than C.\n- **Pick B** only if you need two bedrooms or a car, or you'll split the rent.\n\n## Before you sign, check\n1. Does A or B charge extra for utilities or fees? Do any of them include internet?\n2. What is the actual cost of the monthly train pass?\n3. Is the building for C quiet and safe at night when you walk home from the laundromat?\n4. What does C's rent become after the first 6 months?\n\nIf you tell me your budget, whether you have a car, and whether you'll have a roommate, I can narrow this to one pick.",
"kitOut": "| Must-have (in your order) | A: 1-bed | B: 2-bed | C: Studio |\n|---|---|---|---|\n| 1) Under $1,700/mo | Yes ($1,650) | No ($1,900) | Yes ($1,350) |\n| 2) Commute under 30 min | Yes (25 min train) | No (40 min by car, and you don't own one) | Yes (10 min walk) |\n| 3) Laundry at home | Yes (in-unit) | Partly (in building, not in your unit) | No (laundromat 2 blocks away) |\n| **Must-haves met** | **3 of 3** | **0 of 3** (laundry only partly) | **2 of 3** |\n\nOther differences: B's parking spot is no use to you without a car. C has a 6-month lease, which is flexible but means a possible rent increase or a move sooner. A and B have 12-month leases.\n\n**Recommendation: Option A.**\n\nIt is the only apartment that meets all three must-haves. It costs $1,650, which is $50 under your cap. The 25-minute train commute fits your limit, and the in-unit laundry covers your third requirement. Option B fails your top two must-haves and its main perk, parking, doesn't help you. Option C is cheaper and has the best commute, but it misses laundry, your third must-have.\n\nTwo things to check before you sign:\n- The 25 minutes should be door to door, including the walk to the station and the wait. If it really takes 30 minutes or more, it fails your commute rule.\n- Confirm the exact rent and any fees. A's $50 margin is small, so added fees could push you over $1,700.\n\nIf the commute turns out to be slower than listed, C is the fallback, since it is the best of the other two on your must-haves.",
"note": null
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Argue the other side",
"Then make the best case for the option you didn’t pick."
],
[
"What I’m missing",
"List 3 questions I should ask before I decide."
],
[
"If it’s close",
"If two options are close, say so, and tell me what would tip it."
]
],
"out": {
"text": "| Must-have (in your order) | A: 1-bed | B: 2-bed | C: Studio |\n|---|---|---|---|\n| 1) Under $1,700/mo | Yes ($1,650) | No ($1,900) | Yes ($1,350) |\n| 2) Commute under 30 min | Yes (25 min train) | No (40 min by car, and you don't own one) | Yes (10 min walk) |\n| 3) Laundry at home | Yes (in-unit) | Partly (in building, not in your unit) | No (laundromat 2 blocks away) |\n| **Must-haves met** | **3 of 3** | **0 of 3** (laundry only partly) | **2 of 3** |\n\nOther differences: B's parking spot is no use to you without a car. C has a 6-month lease, which is flexible but means a possible rent increase or a move sooner. A and B have 12-month leases.\n\n**Recommendation: Option A.**\n\nIt is the only apartment that meets all three must-haves. It costs $1,650, which is $50 under your cap. The 25-minute train commute fits your limit, and the in-unit laundry covers your third requirement. Option B fails your top two must-haves and its main perk, parking, doesn't help you. Option C is cheaper and has the best commute, but it misses laundry, your third must-have.\n\nTwo things to check before you sign:\n- The 25 minutes should be door to door, including the walk to the station and the wait. If it really takes 30 minutes or more, it fails your commute rule.\n- Confirm the exact rent and any fees. A's $50 margin is small, so added fees could push you over $1,700.\n\nIf the commute turns out to be slower than listed, C is the fallback, since it is the best of the other two on your must-haves."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "writing-feedback",
"name": "Feedback on your writing",
"icon": "pen",
"promise": "Get 3 fixes, not a rewrite.",
"covers": [
[
"goal",
"What it must do"
],
[
"reader",
"Who reads it"
],
[
"text",
"Your writing"
],
[
"facts",
"Facts you left out"
],
[
"shape",
"Shape"
]
],
"fields": [
{
"key": "goal",
"label": "What your writing must do",
"hint": "",
"ex": "Get an interview for a Program Coordinator job.",
"covers": "goal",
"multi": false
},
{
"key": "reader",
"label": "Who will read it",
"hint": "",
"ex": "A hiring manager at a nonprofit reading 100 cover letters.",
"covers": "reader",
"multi": false
},
{
"key": "text",
"label": "Paste your writing",
"hint": "",
"ex": "I am writing to apply for the Program Coordinator position. I am a hard worker and a team player who is passionate about helping people. I have worked at Riverside Food Bank for three years, where I did many things including volunteers and events. I think I would be a great fit for your organization and I hope to hear from you soon.",
"covers": "text",
"multi": true
},
{
"key": "facts",
"label": "Facts you left out",
"hint": "Numbers and results make writing stronger.",
"ex": "I scheduled 60 volunteers a month and ran 4 events that raised $18,000.",
"covers": "facts",
"multi": true
},
{
"key": "shape",
"label": "What you want back",
"hint": "",
"ex": "My top 3 fixes, most important first. Then rewrite only my weakest sentence.",
"covers": "shape",
"multi": false
}
],
"brief": [
[
"goal",
"{goal}"
],
[
"who_its_for",
"{reader}"
],
[
"context",
"{text}\n\nFacts I left out: {facts}"
],
[
"format",
"{shape}"
],
[
"rules",
"Keep my voice. Don’t rewrite the whole thing. Don’t invent facts."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It rewrote everything",
"Say “Undo that. Only list fixes. Rewrite one sentence at most.”"
],
[
"The comments are vague",
"Say “Point to the exact sentence for every comment.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Make the fixes yourself",
"d": "Change your writing one fix at a time. It stays yours.",
"ok": "It still sounds like you."
},
{
"t": "Check again",
"d": "Paste the new version and send:",
"p": "Here’s my new version. Is it better? One more fix, if any.",
"ok": "Only small fixes left."
}
],
"where": null,
"proof": {
"kitScore": 5.0,
"plainScore": 3.0,
"winner": "template",
"reason": "The template answer gives exactly three prioritized fixes using the writer's real numbers and rewrites only the weakest sentence without inventing anything, while the plain answer gives five fixes plus extras, misses the real figures, uses placeholder numbers, and rewrites the whole letter.",
"plainAsk": "Can you give me feedback on this?",
"plainOut": "Your draft is clear and polite, but it's generic. Nothing in it would tell a hiring manager why you, specifically, should get the interview. Here's what I'd change.\n\n## What works\n- It's short and easy to read.\n- The tone is professional.\n- You name the role and your three years at Riverside Food Bank. That's your strongest asset, and it's already in there.\n\n## What to fix\n\n**1. Cut the claims everyone makes.**\n\"Hard worker,\" \"team player,\" and \"passionate about helping people\" appear in almost every application, so they don't set you apart. Show these qualities through what you did instead of stating them.\n\n**2. Replace \"many things\" with specifics.**\n\"I did many things including volunteers and events\" is the weakest line. It's vague, and \"did... volunteers\" doesn't read correctly. A coordinator role is about organizing people and logistics, so say exactly what you did:\n- How many volunteers did you recruit, schedule, or manage?\n- What events did you run, and how big were they?\n- What changed because of your work? Think more people served, a smoother process, or money or food raised.\n\nEven rough numbers help: \"coordinated 40+ weekly volunteers\" or \"ran 12 food drives that collected 8,000 lbs.\"\n\n**3. Connect your experience to this job.**\nLook at the posting and pick two or three of its main requirements. Then show that you've done them. Right now the letter could be sent to any organization.\n\n**4. Say why this organization.**\n\"A great fit for your organization\" is a claim with no support. One sentence on what draws you to them, such as their mission, a program, or their community, makes you stand out.\n\n**5. Make the closing more confident.**\n\"I hope to hear from you soon\" is passive. Try: \"I'd welcome the chance to talk about how I can support your programs. I can be reached at [email/phone].\"\n\n## Other small notes\n- Add a greeting (\"Dear [Name],\" or \"Dear Hiring Team,\") and a sign-off.\n- Open with something stronger than \"I am writing to apply for...\" The recruiter already knows that. Start with your best credential.\n- Aim for 3 short paragraphs: why you're a fit (with evidence), why this organization, and a closing.\n\n## Example rewrite\n(Fill in the brackets with your real details. Don't use my numbers unless they're true.)\n\n> Dear [Hiring Manager's Name],\n>\n> For the past three years at Riverside Food Bank, I've [recruited and scheduled about X volunteers each week] and [planned/run X events], including [specific event], which [result: people served, pounds collected, funds raised]. I'd like to bring that experience to the Program Coordinator role at [Organization].\n>\n> I was drawn to [Organization] because [specific reason: a program, mission, or community focus]. Your posting emphasizes [requirement 1] and [requirement 2]. At Riverside, I [concrete example that shows each].\n>\n> I'd welcome the chance to talk about how I can support your programs. Thank you for your time and consideration.\n>\n> Sincerely,\n> [Name]\n\nIf you share the job posting and a few details about what you did at the food bank, I can help you write a tailored version.",
"kitOut": "## Your top 3 fixes, most important first\n\n**1. Put your numbers in. They are your strongest material, and the letter doesn't have them.**\n\"60 volunteers a month\" and \"4 events that raised $18,000\" are exactly what a hiring manager skimming 100 letters will remember. Right now the only evidence is \"I did many things.\" Move the numbers into the body, next to the job they prove: coordinating people and running events.\n\n**2. Replace the claims with proof.**\n\"Hard worker,\" \"team player,\" \"passionate about helping people,\" and \"great fit\" are what nearly every applicant writes, so none of them help you stand out. Don't say you're a team player. Show a moment where you coordinated 60 people. Cut each trait you can't back up with a fact.\n\n**3. Make the opening and the close specific.**\n\"I am writing to apply for the Program Coordinator position\" tells them what they already know. Start with your strongest fact instead. The close, \"I hope to hear from you soon,\" is passive. Ask for the interview and say what you'd bring, for example: \"I'd welcome a conversation about how I could bring the same organization to your programs.\" Also name the organization and one thing about its work. Your draft could go to any nonprofit. (I can't invent that detail for you, so add one real thing you admire about them.)\n\n## Your weakest sentence, rewritten\n\n**Original:**\n> I have worked at Riverside Food Bank for three years, where I did many things including volunteers and events.\n\n**Rewrite:**\n> For three years at Riverside Food Bank, I scheduled 60 volunteers a month and ran 4 events that raised $18,000.\n\nThis keeps your plain, direct voice. It uses only the facts you gave me, and it replaces \"many things\" with what you actually did.\n\nIf you want, send me the next draft and I'll check whether the \"hard worker\" and \"team player\" lines are gone.",
"note": null
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Be tough",
"Be blunt. Tell me what a busy reader would skip."
],
[
"Only grammar",
"Skip the 3 fixes. Only fix spelling and grammar, and change nothing else."
],
[
"Read it as them",
"Read it as [the reader] and tell me the one thing you’d remember."
]
],
"out": {
"text": "## Your top 3 fixes, most important first\n\n**1. Put your numbers in. They are your strongest material, and the letter doesn't have them.**\n\"60 volunteers a month\" and \"4 events that raised $18,000\" are exactly what a hiring manager skimming 100 letters will remember. Right now the only evidence is \"I did many things.\" Move the numbers into the body, next to the job they prove: coordinating people and running events.\n\n**2. Replace the claims with proof.**\n\"Hard worker,\" \"team player,\" \"passionate about helping people,\" and \"great fit\" are what nearly every applicant writes, so none of them help you stand out. Don't say you're a team player. Show a moment where you coordinated 60 people. Cut each trait you can't back up with a fact.\n\n**3. Make the opening and the close specific.**\n\"I am writing to apply for the Program Coordinator position\" tells them what they already know. Start with your strongest fact instead. The close, \"I hope to hear from you soon,\" is passive. Ask for the interview and say what you'd bring, for example: \"I'd welcome a conversation about how I could bring the same organization to your programs.\" Also name the organization and one thing about its work. Your draft could go to any nonprofit. (I can't invent that detail for you, so add one real thing you admire about them.)\n\n## Your weakest sentence, rewritten\n\n**Original:**\n> I have worked at Riverside Food Bank for three years, where I did many things including volunteers and events.\n\n**Rewrite:**\n> For three years at Riverside Food Bank, I scheduled 60 volunteers a month and ran 4 events that raised $18,000.\n\nThis keeps your plain, direct voice. It uses only the facts you gave me, and it replaces \"many things\" with what you actually did.\n\nIf you want, send me the next draft and I'll check whether the \"hard worker\" and \"team player\" lines are gone."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "research-brief",
"name": "Research with sources",
"icon": "search",
"promise": "Get a short answer with sources you can check.",
"covers": [
[
"question",
"Your question"
],
[
"decider",
"Who decides"
],
[
"known",
"What you know"
],
[
"fresh",
"How recent"
]
],
"fields": [
{
"key": "question",
"label": "Your question",
"hint": "One question. Specific beats broad.",
"ex": "Which online scheduling tools work for a 12-person cleaning company?",
"covers": "question",
"multi": false
},
{
"key": "decider",
"label": "Who decides, and what they care about",
"hint": "",
"ex": "The owner. Cares about price per month and a phone app for staff.",
"covers": "decider",
"multi": false
},
{
"key": "known",
"label": "What you already know or tried",
"hint": "So it doesn’t repeat it.",
"ex": "We tried Google Calendar. Too messy for shift swaps.",
"covers": "known",
"multi": false
},
{
"key": "months",
"label": "Sources from the last how many months",
"hint": "Just a number, like 12.",
"ex": "12",
"covers": "fresh",
"multi": false
}
],
"brief": [
[
"goal",
"{question}"
],
[
"who_its_for",
"{decider}"
],
[
"context",
"{known}"
],
[
"format",
"5 bullets, each with a source link and date. Then “what I couldn’t confirm”."
],
[
"rules",
"Only sources from the last {months} months. Say when sources disagree."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Turn on web search, then paste the brief."
],
[
"ChatGPT",
"Free",
"It searches when it needs to. Add “Search the web” to be sure."
],
[
"Perplexity",
"Free",
"Built for answers with sources."
]
],
"stuck": [
[
"It gave no links",
"Turn on web search (or use Perplexity) and send the brief again."
],
[
"I need a deeper report",
"Turn on Research in Claude (paid plans) or Deep Research in ChatGPT, Gemini or Perplexity, then send the brief again."
],
[
"A link is broken or old",
"Say “That link doesn’t work. Find the official page instead.”"
]
],
"privacy": "Don’t paste private business numbers. The question is enough.",
"time": "10 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Open two links",
"d": "Click 2 sources and check they say what the answer says.",
"ok": "Both match."
},
{
"t": "Check prices yourself",
"d": "Prices change often. Look at each tool’s own pricing page before you decide.",
"ok": "You saw today’s price."
}
],
"where": null,
"proof": {
"kitScore": 4.5,
"plainScore": 2.8,
"winner": "template",
"reason": "The template answer gives 5 bullets on shift swaps, staff phone apps and monthly cost for 12 people, with dated links behind each price and an honest list of what it couldn't confirm. The plain answer is a general job-management comparison with prices it can't pin to a source, no dates on its links, and nothing on shift swaps or a 'couldn't confirm' section.",
"plainAsk": "What scheduling app should my cleaning company use?",
"plainOut": "# Scheduling App for a Cleaning Company\n\n**Short answer:** for most residential cleaning companies, the top two choices are **ZenMaid** (built specifically for maid and house-cleaning services) and **Jobber** (all-in-one for home-service businesses). **Housecall Pro** is a solid third, especially if you want strong marketing tools. The right pick depends on your size and whether you do residential or commercial cleaning.\n\n## The main options\n\n| App | Best for | Strengths | Watch out for |\n|---|---|---|---|\n| **ZenMaid** | Residential/maid services, small to mid-size teams | Built for cleaning: recurring cleans, cleaner app, client booking forms, automated reminders | Fewer extras (quoting, CRM) than all-in-one tools |\n| **Jobber** | Growing teams that want everything in one place | Scheduling + quotes + invoicing + payments + crew mobile app; recurring jobs; polished client portal | Gets pricier as you add users and features |\n| **Housecall Pro** | Teams wanting marketing built in | Scheduling, dispatch, payments, reviews and marketing tools | Reviewers say inventory and reporting are weaker; higher price tiers |\n| **ServiceM8** | Very small or solo operators on a budget | Has a free tier | Less tailored to cleaning |\n\n## Pricing\nPublished prices **don't agree across review sites**, so treat these as rough ranges and check each vendor's own pricing page before you decide:\n- **Jobber:** one 2026 guide lists the Core plan at about $29/month.\n- **Housecall Pro:** different guides list the starting plan anywhere from $59 to $79/month for one user, with a 5-user tier around $169/month.\n- **ZenMaid:** listed as either about $19/month + $4 per seat or $39/month + $14 per seat (Pro), depending on the source.\n\nAll three offer free trials; use one with a real week of your jobs before committing.\n\n## How to choose\n- **Mostly recurring home cleans, 1–15 cleaners?** Start with **ZenMaid**. It's made for exactly this.\n- **Want quotes, invoicing, payments and scheduling in one app, or doing mixed residential/commercial work?** Go with **Jobber**.\n- **Marketing and reviews are a priority?** Look at **Housecall Pro**.\n- **Solo and keeping costs at zero?** Try **ServiceM8's** free tier.\n\n## Features to check before you pay\n- Recurring appointments (weekly, biweekly, monthly)\n- Mobile app for cleaners with checklists, job notes and clock-in\n- Online booking for clients\n- Automatic text/email reminders\n- Card payments and invoicing\n- Syncs with QuickBooks (if you use it)\n\nIf you tell me how many cleaners you have, residential vs. commercial, and your monthly budget, I can narrow it down to one.\n\n**Sources:**\n- [Jobber: Best scheduling software for cleaning businesses](https://www.getjobber.com/academy/cleaning/best-scheduling-software-cleaning-business/)\n- [Capterra: Jobber vs ZenMaid 2026](https://www.capterra.com/compare/127994-133875/Jobber-vs-ZenMaid-Software)\n- [Koalendar: Best scheduling app for cleaning business (2026 guide)](https://koalendar.com/blog/best-scheduling-app-for-cleaning-business)\n- [Quo: 7 best cleaning business software tools in 2026](https://www.quo.com/blog/cleaning-business-software/)\n- [Agiled: Best scheduling software for cleaning business, 13 picks for 2026](https://agiled.app/blog/best-scheduling-software-for-cleaning-business)\n- [Agiled: Best scheduling software for residential cleaning](https://agiled.app/blog/best-scheduling-software-for-residential-cleaning)\n- [Aspire: Best cleaning business scheduling apps](https://www.youraspire.com/blog/best-cleaning-business-scheduling-apps)\n- [Tech.co: Cleaning service software](https://tech.co/field-service-management/cleaning-service-software)",
"kitOut": "# Scheduling tools for a 12-person cleaning company\n\nAll four main options below have iOS and Android apps for staff and let staff swap or trade shifts. The big differences are **how they charge** and **which plan includes swaps**. At 12 people you're just past most free plans' 10-user limit. Monthly costs for 12 people are my own math from the listed prices. All prices are in US dollars.\n\n- **Connecteam: flat price, built for field and cleaning crews.** The free plan stops at 10 users, so 12 staff need a paid plan. Operations Hub Basic covers your first 30 users for **$29/mo billed yearly or $35/mo billed monthly**. Staff swap and claim shifts in the mobile app, and it also has a GPS time clock and chat. Sources disagree on the price only because of billing: one says $29, another says $35.\n  - [Connecteam pricing page](https://connecteam.com/pricing/) (no date on page, checked 29 Nov 2026)\n  - [Truein, scheduling software for cleaning businesses](https://truein.com/blogs/best-scheduling-software-for-cleaning-business) (2 Sep 2026)\n  - [When I Work, Connecteam vs Homebase (2026)](https://wheniwork.com/blog/connecteam-vs-homebase-2026-which-workforce-platform-fits-your-team) (17 Mar 2026)\n\n- **Homebase: priced per location, not per person.** The free plan covers 1 location and up to 10 employees, so you'd need Essentials. That's **$30/mo per location** on its pricing page and in When I Work's comparison, while Homebase's own blog says **$24/mo billed yearly**. That fits the \"Save 20%\" annual toggle, so it's most likely the same plan with yearly billing. Staff trade, cover and claim shifts from their phones, and a manager approves trades.\n  - [Homebase pricing page](https://www.joinhomebase.com/pricing) (no date on page, checked 29 Nov 2026)\n  - [Homebase blog, best shift scheduling software 2026](https://joinhomebase.com/blog/employee-shift-scheduling-software) (1 Jun 2026; written by Homebase)\n  - [When I Work, Connecteam vs Homebase (2026)](https://wheniwork.com/blog/connecteam-vs-homebase-2026-which-workforce-platform-fits-your-team) (17 Mar 2026)\n\n- **When I Work: per-person pricing, shift swapping included in the cheapest plan.** **$2.50 per user/month** for one location, which is **about $30/mo for 12 people**. $5/user applies to multiple locations or schedules. \"OpenShifts and shift swapping\" are in the Essentials plan, and there's a 14-day free trial. The pricing page isn't consistent: plan names (Essentials $2.50 / Pro $5 / Premium $8) don't match its FAQ (single vs multi-location). Ask them which price applies to you.\n  - [When I Work pricing page](https://wheniwork.com/pricing) (no date on page, checked 29 Nov 2026)\n  - [When I Work, Connecteam vs Homebase (2026)](https://wheniwork.com/blog/connecteam-vs-homebase-2026-which-workforce-platform-fits-your-team) (17 Mar 2026; written by When I Work)\n\n- **Sling: cheapest on paper, but swaps aren't free.** The free plan allows up to 30 users, but its pricing page lists \"Shift swaps\" only on paid plans. Premium is **$2.00/user/month billed monthly or $1.70 billed yearly**, which is about **$20–$24/mo for 12 people**. Homebase's June 2026 roundup also gives $1.70/user as the starting price, and one reviewer it quotes mentions missed shift alerts.\n  - [Sling pricing page](https://getsling.com/pricing/) (page only shows © 2023, checked 29 Nov 2026)\n  - [Homebase blog, best shift scheduling software 2026](https://joinhomebase.com/blog/employee-shift-scheduling-software) (1 Jun 2026)\n\n- **Cleaning-specific tools (ZenMaid, Jobber) do a different job.** They run client jobs: booking, dispatch, checklists, invoicing. ZenMaid starts at **$19/mo plus $4 per user**, so roughly $67/mo if all 12 staff are users. Jobber starts at **$29/mo billed yearly**. The guide doesn't say either one handles staff shift swaps. You'd likely pair one with a scheduler above only if you also need client booking and invoicing.\n  - [Truein, scheduling software for cleaning businesses](https://truein.com/blogs/best-scheduling-software-for-cleaning-business) (2 Sep 2026)\n\n**Where sources disagree:** Connecteam ($29 vs $35) and Homebase ($24 vs $30) look like yearly vs monthly billing. When I Work's pricing page contradicts itself on what $2.50 vs $5 covers. Most comparison articles are written by one of the vendors (Homebase, When I Work, Connecteam), so each one favors itself.\n\n## What I couldn't confirm\n- **Dates on the pricing pages.** Connecteam, Homebase and When I Work show no effective date, and Sling's page only shows © 2023. So I can't prove those prices are from the last 12 months. I saw them on 29 Nov 2026 and backed them with dated 2026 articles where I could.\n- **Whether Sling's free plan allows swaps.** A search summary of a 2026 review site said its free plan has good swap features, but I couldn't open that page. Sling's own page lists swaps only on paid plans.\n- **Connecteam's swap feature on the Basic plan.** The Homebase blog says Connecteam's app does swaps, but I didn't confirm which Connecteam tier includes it.\n- **Whether Homebase's Essentials plan includes swaps.** The pricing page lists \"trade, cover and claim open shifts\" under basic scheduling, but the plan-by-plan checkmarks weren't readable.\n- **Mobile app quality.** All four link to iOS and Android apps, but I didn't find a recent, independent comparison of how well the staff apps work. Capterra's comparison page blocked me.\n- **Taxes, add-on costs and contract terms.** None of these were confirmed.\n\n**Next step:** most offer a free trial. Run two of them (for example When I Work and Connecteam) for two weeks with your team and test a real shift swap."
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Compare prices",
"Add a table: tool, price per month for my team size, phone app yes or no."
],
[
"Official sources first",
"Prefer the companies’ own pages over review sites."
],
[
"More sources",
"Check at least 8 sources, and say which ones you couldn’t open."
]
],
"out": {
"text": "# Scheduling tools for a 12-person cleaning company\n\nAll four main options below have iOS and Android apps for staff and let staff swap or trade shifts. The big differences are **how they charge** and **which plan includes swaps**. At 12 people you're just past most free plans' 10-user limit. Monthly costs for 12 people are my own math from the listed prices. All prices are in US dollars.\n\n- **Connecteam: flat price, built for field and cleaning crews.** The free plan stops at 10 users, so 12 staff need a paid plan. Operations Hub Basic covers your first 30 users for **$29/mo billed yearly or $35/mo billed monthly**. Staff swap and claim shifts in the mobile app, and it also has a GPS time clock and chat. Sources disagree on the price only because of billing: one says $29, another says $35.\n  - [Connecteam pricing page](https://connecteam.com/pricing/) (no date on page, checked 29 Nov 2026)\n  - [Truein, scheduling software for cleaning businesses](https://truein.com/blogs/best-scheduling-software-for-cleaning-business) (2 Sep 2026)\n  - [When I Work, Connecteam vs Homebase (2026)](https://wheniwork.com/blog/connecteam-vs-homebase-2026-which-workforce-platform-fits-your-team) (17 Mar 2026)\n\n- **Homebase: priced per location, not per person.** The free plan covers 1 location and up to 10 employees, so you'd need Essentials. That's **$30/mo per location** on its pricing page and in When I Work's comparison, while Homebase's own blog says **$24/mo billed yearly**. That fits the \"Save 20%\" annual toggle, so it's most likely the same plan with yearly billing. Staff trade, cover and claim shifts from their phones, and a manager approves trades.\n  - [Homebase pricing page](https://www.joinhomebase.com/pricing) (no date on page, checked 29 Nov 2026)\n  - [Homebase blog, best shift scheduling software 2026](https://joinhomebase.com/blog/employee-shift-scheduling-software) (1 Jun 2026; written by Homebase)\n  - [When I Work, Connecteam vs Homebase (2026)](https://wheniwork.com/blog/connecteam-vs-homebase-2026-which-workforce-platform-fits-your-team) (17 Mar 2026)\n\n- **When I Work: per-person pricing, shift swapping included in the cheapest plan.** **$2.50 per user/month** for one location, which is **about $30/mo for 12 people**. $5/user applies to multiple locations or schedules. \"OpenShifts and shift swapping\" are in the Essentials plan, and there's a 14-day free trial. The pricing page isn't consistent: plan names (Essentials $2.50 / Pro $5 / Premium $8) don't match its FAQ (single vs multi-location). Ask them which price applies to you.\n  - [When I Work pricing page](https://wheniwork.com/pricing) (no date on page, checked 29 Nov 2026)\n  - [When I Work, Connecteam vs Homebase (2026)](https://wheniwork.com/blog/connecteam-vs-homebase-2026-which-workforce-platform-fits-your-team) (17 Mar 2026; written by When I Work)\n\n- **Sling: cheapest on paper, but swaps aren't free.** The free plan allows up to 30 users, but its pricing page lists \"Shift swaps\" only on paid plans. Premium is **$2.00/user/month billed monthly or $1.70 billed yearly**, which is about **$20–$24/mo for 12 people**. Homebase's June 2026 roundup also gives $1.70/user as the starting price, and one reviewer it quotes mentions missed shift alerts.\n  - [Sling pricing page](https://getsling.com/pricing/) (page only shows © 2023, checked 29 Nov 2026)\n  - [Homebase blog, best shift scheduling software 2026](https://joinhomebase.com/blog/employee-shift-scheduling-software) (1 Jun 2026)\n\n- **Cleaning-specific tools (ZenMaid, Jobber) do a different job.** They run client jobs: booking, dispatch, checklists, invoicing. ZenMaid starts at **$19/mo plus $4 per user**, so roughly $67/mo if all 12 staff are users. Jobber starts at **$29/mo billed yearly**. The guide doesn't say either one handles staff shift swaps. You'd likely pair one with a scheduler above only if you also need client booking and invoicing.\n  - [Truein, scheduling software for cleaning businesses](https://truein.com/blogs/best-scheduling-software-for-cleaning-business) (2 Sep 2026)\n\n**Where sources disagree:** Connecteam ($29 vs $35) and Homebase ($24 vs $30) look like yearly vs monthly billing. When I Work's pricing page contradicts itself on what $2.50 vs $5 covers. Most comparison articles are written by one of the vendors (Homebase, When I Work, Connecteam), so each one favors itself.\n\n## What I couldn't confirm\n- **Dates on the pricing pages.** Connecteam, Homebase and When I Work show no effective date, and Sling's page only shows © 2023. So I can't prove those prices are from the last 12 months. I saw them on 29 Nov 2026 and backed them with dated 2026 articles where I could.\n- **Whether Sling's free plan allows swaps.** A search summary of a 2026 review site said its free plan has good swap features, but I couldn't open that page. Sling's own page lists swaps only on paid plans.\n- **Connecteam's swap feature on the Basic plan.** The Homebase blog says Connecteam's app does swaps, but I didn't confirm which Connecteam tier includes it.\n- **Whether Homebase's Essentials plan includes swaps.** The pricing page lists \"trade, cover and claim open shifts\" under basic scheduling, but the plan-by-plan checkmarks weren't readable.\n- **Mobile app quality.** All four link to iOS and Android apps, but I didn't find a recent, independent comparison of how well the staff apps work. Capterra's comparison page blocked me.\n- **Taxes, add-on costs and contract terms.** None of these were confirmed.\n\n**Next step:** most offer a free trial. Run two of them (for example When I Work and Connecteam) for two weeks with your team and test a real shift swap."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "learn-topic",
"name": "Learn a topic fast",
"icon": "book",
"promise": "Learn enough to hold your own, in about 15 minutes.",
"covers": [
[
"topic",
"The topic"
],
[
"why",
"Why you need it"
],
[
"know",
"What you know"
]
],
"fields": [
{
"key": "topic",
"label": "What you want to learn",
"hint": "",
"ex": "cash-flow basics",
"covers": "topic",
"multi": false
},
{
"key": "why",
"label": "What you need to do with it",
"hint": "This is how it picks what matters.",
"ex": "talk to my accountant",
"covers": "why",
"multi": false
},
{
"key": "know",
"label": "What you already know",
"hint": "",
"ex": "I run a small Etsy shop. I know sales and costs, not much else.",
"covers": "know",
"multi": false
}
],
"brief": [
[
"goal",
"Teach me {topic} well enough to {why}."
],
[
"who_its_for",
"Me: {know}"
],
[
"format",
"5 key ideas in plain words, one everyday example each, then 3 quiz questions."
],
[
"rules",
"No jargon without a one-line definition. Tell me what to learn next."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It’s too basic",
"Say “I know that part. Skip to what most people get wrong.”"
],
[
"Too many new words",
"Say “Rewrite it for a 12-year-old.”"
]
],
"privacy": "Take out names, phone numbers and anything private before you paste.",
"time": "15 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Answer the quiz",
"d": "Type your answers to the 3 questions and send them.",
"ok": "It tells you what you got right."
},
{
"t": "Go one level deeper",
"d": "Send:",
"p": "Explain idea 3 again with a different example. Then quiz me on it.",
"ok": "You can explain it to a friend."
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 3.3,
"winner": "template",
"reason": "The template answer gives 5 Etsy-specific ideas, each with an everyday example (Etsy payouts, candle jars, a new printer), defines its jargon, and adds a 3-question quiz with answers, accountant questions and what to learn next. The plain answer is a generic bakery explainer with no quiz and no next steps.",
"plainAsk": "Explain cash flow to me.",
"plainOut": "# Cash Flow, Explained Simply\n\n**Cash flow is the money moving in and out of your bank account over a period of time.**\n\n- **Cash in:** money you actually receive (paychecks, customer payments, loan money)\n- **Cash out:** money you actually pay (rent, bills, supplies, wages, loan payments)\n- **Net cash flow = cash in − cash out**\n\nIf more comes in than goes out, cash flow is **positive**. If more goes out, it's **negative**.\n\n## A simple example\nSay you run a small bakery in March:\n\n| | Amount |\n|---|---|\n| Cash from customers | $10,000 |\n| Rent | −$2,500 |\n| Ingredients | −$3,000 |\n| Wages | −$3,500 |\n| **Net cash flow** | **+$1,000** |\n\nYou ended March with $1,000 more in the bank than you started with.\n\n## Cash flow is not profit\nThis is the part that trips people up.\n\n- **Profit** = what you *earned* minus what you *spent*, on paper.\n- **Cash flow** = when money *actually* moves.\n\nExample: you do a $5,000 catering job in March, but the client pays in May. Your March **profit** includes that $5,000, but your March **cash flow** doesn't, because the money isn't in your account yet. Meanwhile you still had to pay for ingredients and staff in March.\n\nThat's why a business can be **profitable and still run out of cash**. Lots of businesses fail this way: they can't pay this week's bills while they wait to be paid.\n\n## The three types (in business)\nA company's cash flow statement splits it three ways:\n1. **Operating:** day-to-day business (sales coming in, bills going out). This is the most important one.\n2. **Investing:** buying or selling big things like equipment, property or investments.\n3. **Financing:** borrowing, repaying loans, getting money from investors, paying owners.\n\n## It applies to you personally too\nYour paycheck is cash in; rent, groceries and subscriptions are cash out. If your card bill comes before payday, you have a *timing* problem even if your monthly income covers everything. That's a cash flow problem.\n\n## How to improve cash flow\n- **Get paid faster:** invoice right away, ask for deposits, offer small early-payment discounts.\n- **Pay slower (on time, not late):** use the full payment terms you're given.\n- **Keep a cash cushion** for slow months.\n- **Watch the timing:** list when money comes in and when bills are due, week by week.\n- **Cut or delay** costs that don't bring money back.\n\n## The one-line takeaway\nProfit tells you whether you're making money; **cash flow tells you whether you can pay your bills**. You need both, but running out of cash is what puts you out of business.\n\nWant me to walk through a cash flow forecast for your own situation or business?",
"kitOut": "# Cash-flow basics for an Etsy shop owner\n\n**Cash flow** is the money moving into and out of your bank account over a period of time, like a month.\n\n---\n\n## 1. Profit and cash are not the same thing\n**Profit** is what's left after you subtract costs from sales. **Cash** is the money you actually have in the bank right now. You can be profitable on paper and still be short on cash, because money comes in and goes out at different times.\n\n**Example:** You sell $2,000 of mugs in November and your costs are $1,200, so your profit is $800. But in November you also paid $1,500 upfront for clay and glaze for December's orders, and some of November's sales won't reach your bank until December. So on November 30 your bank balance can be lower than it was on November 1, even though you made money.\n\n## 2. Timing is everything: when money moves, not just how much\nMoney coming in is **cash inflow**. Money going out is **cash outflow**. What matters is the date each one hits your account.\n\n**Example:** A customer buys a necklace on the 1st, but Etsy pays the money out to your bank on its own schedule, minus fees. Your supplier wants payment the day you order. You pay first and get paid later. That gap is a cash-flow problem, even when sales are good.\n\n## 3. Inventory is cash sitting on a shelf\n**Inventory** is the materials and finished products you've paid for but haven't sold yet. Until it sells, that money is stuck. It can't pay bills.\n\n**Example:** You buy 200 candle jars in bulk to save 20%. That's a good price, but if only 50 sell this month, most of that money is sitting in boxes in your closet instead of in your bank.\n\n## 4. Look at cash in three buckets\nAccountants often split cash flow into three groups on a **cash flow statement** (a report showing where cash came from and where it went):\n- **Operating:** day-to-day selling and running the shop (sales, supplies, Etsy fees, shipping).\n- **Investing:** buying things that last a long time (a new kiln, a laptop, a sewing machine).\n- **Financing:** borrowing or paying back money, or putting your own money into the business or taking it out.\n\n**Example:** In March you made $600 from selling (operating), spent $900 on a new printer (investing), and put $400 of your own savings in to cover it (financing). Net change in cash: +$100. The printer explains why March felt tight.\n\n## 5. Plan ahead with a simple forecast and a buffer\nA **cash flow forecast** is your best guess of the cash coming in and going out over the next few weeks or months. A **cash buffer** (or **reserve**) is money you keep on hand for slow months or surprise bills. **Runway** is how many months you could keep paying your bills if sales stopped.\n\n**Example:** Your sales spike in November and December but drop in January. If you know your fixed costs are $300 a month, setting aside $900 from the holidays gives you three months of runway. Remember taxes too: income tax on your shop's profit is cash you'll owe later, so set some aside as you earn.\n\n---\n\n## Quiz\n\n**1.** Your shop shows $500 profit this month, but your bank balance went down. Name two reasons that could happen.\n\n**2.** You spend $1,000 on a new embroidery machine. Is that operating, investing or financing?\n\n**3.** Your monthly bills are $400 and you have $1,200 set aside. How many months of runway do you have?\n\n<details><summary>Answers</summary>\n\n1. Any two of: you bought inventory that hasn't sold yet; you're still waiting on payouts for some sales; you paid a big bill (like supplies or equipment) this month; you took money out for yourself.\n2. Investing, because it's equipment you'll use for years.\n3. Three months ($1,200 ÷ $400).\n</details>\n\n---\n\n## Questions to bring to your accountant\n- \"Can you walk me through my cash flow statement for last year?\"\n- \"How much should I set aside each month for taxes?\"\n- \"How big should my cash buffer be, given my slow months?\"\n\n## What to learn next\n1. **Reading the three main reports:** the **income statement** (also called profit and loss, or P&L: sales minus costs over a period), the **balance sheet** (what you own and owe on one day), and the cash flow statement. How they connect.\n2. **Gross margin:** the share of each sale left after the direct cost of making that item. It tells you which products actually earn their keep.\n3. **Making a 3-month cash forecast in a spreadsheet**, using your real Etsy payout history.\n4. **Self-employment taxes and quarterly estimated payments.** Ask your accountant how these apply to you."
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Quiz me properly",
"Ask me one question at a time and wait for my answer."
],
[
"Use my world",
"Use examples from [your job or hobby]."
],
[
"Something to keep",
"End with a one-page cheat sheet I can print."
]
],
"out": {
"text": "# Cash-flow basics for an Etsy shop owner\n\n**Cash flow** is the money moving into and out of your bank account over a period of time, like a month.\n\n---\n\n## 1. Profit and cash are not the same thing\n**Profit** is what's left after you subtract costs from sales. **Cash** is the money you actually have in the bank right now. You can be profitable on paper and still be short on cash, because money comes in and goes out at different times.\n\n**Example:** You sell $2,000 of mugs in November and your costs are $1,200, so your profit is $800. But in November you also paid $1,500 upfront for clay and glaze for December's orders, and some of November's sales won't reach your bank until December. So on November 30 your bank balance can be lower than it was on November 1, even though you made money.\n\n## 2. Timing is everything: when money moves, not just how much\nMoney coming in is **cash inflow**. Money going out is **cash outflow**. What matters is the date each one hits your account.\n\n**Example:** A customer buys a necklace on the 1st, but Etsy pays the money out to your bank on its own schedule, minus fees. Your supplier wants payment the day you order. You pay first and get paid later. That gap is a cash-flow problem, even when sales are good.\n\n## 3. Inventory is cash sitting on a shelf\n**Inventory** is the materials and finished products you've paid for but haven't sold yet. Until it sells, that money is stuck. It can't pay bills.\n\n**Example:** You buy 200 candle jars in bulk to save 20%. That's a good price, but if only 50 sell this month, most of that money is sitting in boxes in your closet instead of in your bank.\n\n## 4. Look at cash in three buckets\nAccountants often split cash flow into three groups on a **cash flow statement** (a report showing where cash came from and where it went):\n- **Operating:** day-to-day selling and running the shop (sales, supplies, Etsy fees, shipping).\n- **Investing:** buying things that last a long time (a new kiln, a laptop, a sewing machine).\n- **Financing:** borrowing or paying back money, or putting your own money into the business or taking it out.\n\n**Example:** In March you made $600 from selling (operating), spent $900 on a new printer (investing), and put $400 of your own savings in to cover it (financing). Net change in cash: +$100. The printer explains why March felt tight.\n\n## 5. Plan ahead with a simple forecast and a buffer\nA **cash flow forecast** is your best guess of the cash coming in and going out over the next few weeks or months. A **cash buffer** (or **reserve**) is money you keep on hand for slow months or surprise bills. **Runway** is how many months you could keep paying your bills if sales stopped.\n\n**Example:** Your sales spike in November and December but drop in January. If you know your fixed costs are $300 a month, setting aside $900 from the holidays gives you three months of runway. Remember taxes too: income tax on your shop's profit is cash you'll owe later, so set some aside as you earn.\n\n---\n\n## Quiz\n\n**1.** Your shop shows $500 profit this month, but your bank balance went down. Name two reasons that could happen.\n\n**2.** You spend $1,000 on a new embroidery machine. Is that operating, investing or financing?\n\n**3.** Your monthly bills are $400 and you have $1,200 set aside. How many months of runway do you have?\n\n<details><summary>Answers</summary>\n\n1. Any two of: you bought inventory that hasn't sold yet; you're still waiting on payouts for some sales; you paid a big bill (like supplies or equipment) this month; you took money out for yourself.\n2. Investing, because it's equipment you'll use for years.\n3. Three months ($1,200 ÷ $400).\n</details>\n\n---\n\n## Questions to bring to your accountant\n- \"Can you walk me through my cash flow statement for last year?\"\n- \"How much should I set aside each month for taxes?\"\n- \"How big should my cash buffer be, given my slow months?\"\n\n## What to learn next\n1. **Reading the three main reports:** the **income statement** (also called profit and loss, or P&L: sales minus costs over a period), the **balance sheet** (what you own and owe on one day), and the cash flow statement. How they connect.\n2. **Gross margin:** the share of each sale left after the direct cost of making that item. It tells you which products actually earn their keep.\n3. **Making a 3-month cash forecast in a spreadsheet**, using your real Etsy payout history.\n4. **Self-employment taxes and quarterly estimated payments.** Ask your accountant how these apply to you."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "clean-table",
"name": "Clean up a list",
"icon": "table",
"promise": "Turn a messy list into a clean table.",
"covers": [
[
"what",
"The list"
],
[
"list",
"Your data"
],
[
"cols",
"Columns and order"
]
],
"fields": [
{
"key": "what",
"label": "What the list is",
"hint": "",
"ex": "our volunteer sign-up list",
"covers": "what",
"multi": false
},
{
"key": "list",
"label": "Paste the list",
"hint": "From an email, a form, a sheet.",
"ex": "Ana Ruiz, ana@example.com, Sat am\nana ruiz | ana@example.com | Saturday morning\nBen Cho, 520-555-0143, sun\nCarla M, carla@example.com, ?",
"covers": "list",
"multi": true
},
{
"key": "cols",
"label": "The columns you want, and the order",
"hint": "",
"ex": "Columns: name, email, phone, shift. Sort by shift.",
"covers": "cols",
"multi": false
}
],
"brief": [
[
"goal",
"Clean up {what}."
],
[
"context",
"{list}"
],
[
"format",
"{cols}"
],
[
"rules",
"Don’t guess missing values. Mark them “missing”. Remove exact duplicates and list every change you made."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It filled in a blank",
"Say “Undo that. Mark it missing.”"
],
[
"It merged two different people",
"Say “Only merge rows with the same email. List every merge.”"
]
],
"privacy": "This list has people’s emails and phones. Use a made-up copy, or check you’re allowed to share it.",
"time": "5 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Read the change list",
"d": "Check every change it says it made. Undo any you don’t agree with.",
"ok": "Nothing was lost."
},
{
"t": "Put it in a sheet",
"d": "Copy the table from the answer and paste it into Google Sheets or Excel.",
"ok": "Each value is in its own column. If it all lands in one column, use Data → Split text to columns."
}
],
"where": null,
"proof": {
"kitScore": 5.0,
"plainScore": 3.5,
"winner": "template",
"reason": "The template answer sorts by shift, merges the Ana rows, writes \"missing\" in every gap, and lists every change. The plain answer leaves cells blank, uses \"Unknown\", renames the shift column and doesn't sort, it only offers to.",
"plainAsk": "Clean this up:",
"plainOut": "Here's the cleaned-up list. I merged the two Ana Ruiz rows (same person, same email) and made names, contacts and days consistent.\n\n| Name | Email | Phone | Availability |\n|---|---|---|---|\n| Ana Ruiz | ana@example.com | | Saturday morning |\n| Ben Cho | | 520-555-0143 | Sunday |\n| Carla M | carla@example.com | | Unknown |\n\n**What I changed**\n- **Duplicate removed:** \"Ana Ruiz, Sat am\" and \"ana ruiz | Saturday morning\" were the same entry, so there's now one row.\n- **Names:** capitalized consistently (\"ana ruiz\" became \"Ana Ruiz\").\n- **Contact info:** split into separate Email and Phone columns, since Ben gave a phone number and the others gave emails.\n- **Days:** written out in full (\"Sat am\" became \"Saturday morning\", \"sun\" became \"Sunday\").\n- **Carla's \"?\":** marked as Unknown.\n\n**Still missing**\n- Carla's last name (only \"M\") and her availability\n- Ben's email, and phone numbers for Ana and Carla, if you need them\n- Ben's time of day on Sunday (morning or afternoon?)\n\nWant it as CSV or sorted by day?",
"kitOut": "## Volunteer sign-up list (cleaned)\n\n| name | email | phone | shift |\n|---|---|---|---|\n| Ana Ruiz | ana@example.com | missing | Saturday morning |\n| Ben Cho | missing | 520-555-0143 | Sunday (time of day missing) |\n| Carla M | carla@example.com | missing | missing |\n\nSorted by shift: Saturday, then Sunday, then missing.\n\n## Every change I made\n\n1. **Merged Ana Ruiz's two rows into one.** Row 1 (\"Ana Ruiz, ana@example.com, Sat am\") and row 2 (\"ana ruiz | ana@example.com | Saturday morning\") have the same name, email and shift but different formatting, so they weren't exact character-for-character duplicates. I treated them as one sign-up. If Ana really signed up twice on purpose, put the second row back.\n2. **Fixed name capitalization:** \"ana ruiz\" → \"Ana Ruiz\" (only in the row that got merged).\n3. **Wrote shifts out in full:** \"Sat am\" → \"Saturday morning\", \"sun\" → \"Sunday\".\n4. **Ben Cho's shift:** the list only says \"sun\", so I wrote \"Sunday\" and marked the time of day as missing instead of guessing morning or afternoon.\n5. **Carla M's shift:** \"?\" → \"missing\".\n6. **Marked blank fields \"missing\":** Ana's phone, Ben's email, Carla's phone.\n7. **Split everything into four columns** (name, email, phone, shift). Row 2 used \"|\" separators and the others used commas.\n8. **Left \"Carla M\" as written.** I didn't guess her last name.\n\n## To follow up\n- Ana Ruiz: phone number\n- Ben Cho: email, and whether Sunday is morning or afternoon\n- Carla M: full last name, phone number, and which shift she wants"
},
"lead": "Claude, ChatGPT or Gemini",
"group": "jobs",
"guide": [
[
"Spreadsheet-ready",
"Give me the table only, with no extra text, so I can paste it into a spreadsheet."
],
[
"Spot problems",
"List rows that look wrong, like an email with no @."
],
[
"Same thing next week",
"Then write a short prompt I can reuse next week with a new list."
]
],
"out": {
"text": "## Volunteer sign-up list (cleaned)\n\n| name | email | phone | shift |\n|---|---|---|---|\n| Ana Ruiz | ana@example.com | missing | Saturday morning |\n| Ben Cho | missing | 520-555-0143 | Sunday (time of day missing) |\n| Carla M | carla@example.com | missing | missing |\n\nSorted by shift: Saturday, then Sunday, then missing.\n\n## Every change I made\n\n1. **Merged Ana Ruiz's two rows into one.** Row 1 (\"Ana Ruiz, ana@example.com, Sat am\") and row 2 (\"ana ruiz | ana@example.com | Saturday morning\") have the same name, email and shift but different formatting, so they weren't exact character-for-character duplicates. I treated them as one sign-up. If Ana really signed up twice on purpose, put the second row back.\n2. **Fixed name capitalization:** \"ana ruiz\" → \"Ana Ruiz\" (only in the row that got merged).\n3. **Wrote shifts out in full:** \"Sat am\" → \"Saturday morning\", \"sun\" → \"Sunday\".\n4. **Ben Cho's shift:** the list only says \"sun\", so I wrote \"Sunday\" and marked the time of day as missing instead of guessing morning or afternoon.\n5. **Carla M's shift:** \"?\" → \"missing\".\n6. **Marked blank fields \"missing\":** Ana's phone, Ben's email, Carla's phone.\n7. **Split everything into four columns** (name, email, phone, shift). Row 2 used \"|\" separators and the others used commas.\n8. **Left \"Carla M\" as written.** I didn't guess her last name.\n\n## To follow up\n- Ana Ruiz: phone number\n- Ben Cho: email, and whether Sunday is morning or afternoon\n- Carla M: full last name, phone number, and which shift she wants"
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "meal-plan",
"name": "A week of dinners",
"icon": "meal",
"promise": "Plan 5 dinners from what you have, plus one shopping list.",
"covers": [
[
"who",
"Who’s eating"
],
[
"have",
"What you have"
],
[
"time",
"Time and budget"
],
[
"avoid",
"Must avoid"
],
[
"shape",
"Shape"
]
],
"fields": [
{
"key": "people",
"label": "Who’s eating",
"hint": "Ages and picky eaters count.",
"ex": "2 adults and a 7-year-old who won’t eat anything spicy.",
"covers": "who",
"multi": false
},
{
"key": "have",
"label": "What’s in your fridge and cupboard",
"hint": "List it fast, or tap Talk if you see it.",
"ex": "chicken thighs, a bag of rice, eggs, frozen peas, half a cabbage, 2 cans of tomatoes, pasta, cheddar, onions, garlic",
"covers": "have",
"multi": true
},
{
"key": "time",
"label": "Time to cook on weeknights",
"hint": "",
"ex": "30 minutes",
"covers": "time",
"multi": false
},
{
"key": "budget",
"label": "Extra shopping budget",
"hint": "",
"ex": "$60",
"covers": "time",
"multi": false
},
{
"key": "avoid",
"label": "Foods to avoid",
"hint": "Allergies, dislikes.",
"ex": "No pork. Nothing spicy for the kid.",
"covers": "avoid",
"multi": false
},
{
"key": "shape",
"label": "How you want it",
"hint": "",
"ex": "A table: day, dinner, minutes, what it uses up. Then one shopping list grouped by aisle.",
"covers": "shape",
"multi": false
}
],
"brief": [
[
"goal",
"Plan 5 dinners (Monday to Friday) for this week."
],
[
"who_its_for",
"{people}"
],
[
"context",
"In my kitchen: {have}. Weeknights I have {time}. Extra shopping budget: {budget}."
],
[
"format",
"{shape}"
],
[
"rules",
"{avoid} Use what I have first. Only everyday grocery-store ingredients. Keep the shopping list short. Don’t guess prices."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It used things I don’t have",
"Say “Only use my list plus the shopping list. Nothing else.”"
],
[
"It’s too fancy",
"Say “Make them simpler: 6 ingredients or fewer.”"
]
],
"privacy": "Nothing private here. Mention allergies so it plans around them.",
"time": "10 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Swap what won’t work",
"d": "Don’t like one? Send:",
"p": "Swap Wednesday for something with eggs. Keep the rest.",
"ok": "Every dinner is one you’ll cook."
},
{
"t": "Take the list shopping",
"d": "Copy the shopping list into your phone’s notes.",
"ok": "You buy only what’s on it."
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 2.0,
"winner": "template",
"reason": "The template answer gives 5 mild, pork-free, 30-minute dinners built from the listed chicken thighs, rice, eggs, peas, cabbage, tomatoes, pasta and cheddar, plus a 9-item aisle list with no guessed prices. The plain answer plans 7 nights for a family of four, ignores what's on hand and the $60 budget, and adds salmon, ground beef and a 40-minute meal.",
"plainAsk": "Plan dinners for my family this week.",
"plainOut": "# This Week's Family Dinners\n\nHere's a 7-night plan built for a typical family of four: easy weeknight cooking, kid-friendly flavors, and leftovers used on purpose. Tell me your family size, any allergies or picky eaters, and your budget, and I'll adjust it.\n\n| Day | Dinner | Time | Notes |\n|---|---|---|---|\n| **Mon** | Sheet-pan chicken thighs with roasted potatoes and green beans | 40 min | One pan. Cook 2 extra thighs for Wednesday. |\n| **Tue** | Ground beef tacos with lettuce, cheese, salsa, rice | 25 min | Taco bar: everyone builds their own. |\n| **Wed** | Chicken fried rice (leftover chicken + extra rice from Tue) | 20 min | Add frozen peas and carrots plus 2 eggs. |\n| **Thu** | Spaghetti with meat sauce or marinara, side salad, garlic bread | 30 min | Make a double batch of sauce; freeze half. |\n| **Fri** | Homemade pizza night (store-bought dough or naan) | 25 min | Kids pick toppings. |\n| **Sat** | Slow-cooker or Instant Pot chili with cornbread | 15 min prep | Leftovers make Sunday's lunch. |\n| **Sun** | Baked salmon (or chicken) with rice and roasted broccoli | 30 min | Lighter meal to start the week. |\n\n## Shopping list\n\n**Meat and fish**\n- 3 lb chicken thighs\n- 2 lb ground beef (1 lb tacos, 1 lb pasta sauce)\n- 1 lb ground beef or turkey (chili)\n- 1–1.5 lb salmon fillets\n\n**Produce**\n- 2 lb potatoes\n- 1 lb green beans\n- 1 head lettuce + salad mix\n- 2 onions, 1 bell pepper, 1 head garlic\n- 2 heads broccoli\n- 1 lemon\n- Pizza toppings (mushrooms, peppers, etc.)\n\n**Pantry**\n- Rice (big bag)\n- 1 lb spaghetti\n- 2 jars marinara (or canned crushed tomatoes)\n- Taco shells or tortillas + taco seasoning\n- 2 cans beans + 1 can diced tomatoes + chili seasoning\n- Cornbread mix\n- Pizza dough or naan + pizza sauce\n- Soy sauce, olive oil\n\n**Dairy and frozen**\n- Shredded cheddar and mozzarella\n- Eggs\n- Frozen peas and carrots\n- Garlic bread\n- Sour cream (tacos, chili)\n\n## Time-savers\n- **Sunday prep (30 min):** chop onions and peppers, cook a big pot of rice, wash lettuce.\n- **Cook once, eat twice:** Monday's chicken goes into Wednesday's fried rice; Thursday's extra sauce goes into the freezer.\n- **Swap nights freely.** Nothing has to happen on a set day except Wednesday after Monday.\n\nWant me to make it vegetarian, cheaper, gluten-free, or sized for a different number of people?",
"kitOut": "# 5 weeknight dinners (Mon–Fri)\n\nAll mild, no pork, 30 minutes or less. Uses what you have first.\n\n| Day | Dinner | Minutes | What it uses up |\n|---|---|---|---|\n| **Mon** | **Chicken in tomato sauce over rice.** Cut half the chicken thighs into chunks, brown them with onion and garlic, add 1 can of tomatoes and simmer. Serve over rice. **Cook a double batch of rice** for Wednesday. | 30 | Half the chicken thighs, rice, 1 can tomatoes, onion, garlic |\n| **Tue** | **Cheesy tomato pasta with peas.** Simmer the second can of tomatoes with garlic, toss with pasta and peas, and stir in grated cheddar. | 20 | Pasta, 1 can tomatoes, frozen peas, cheddar, garlic |\n| **Wed** | **Egg fried rice with cabbage and peas.** Fry Monday's cold rice with onion, sliced cabbage and peas, push it aside, scramble in the eggs, and season with soy sauce. | 20 | Leftover rice, eggs, cabbage (about half of it), peas, onion |\n| **Thu** | **Chicken and cheese quesadillas, with a crunchy slaw.** Cook the rest of the chicken in small pieces with onion, then fill tortillas with chicken and cheddar and crisp them in a pan. Slaw: the rest of the cabbage plus grated carrot, with a little mayo and a squeeze of lemon. | 25 | Rest of the chicken thighs, rest of the cabbage, cheddar, onion |\n| **Fri** | **Cheddar and pea frittata with toast and apple slices.** Beat the eggs with cheddar, cook with onion and peas in an oven-safe pan, then finish under the broiler. | 20 | Eggs, cheddar, peas, onion |\n\n**Quick checks:**\n- **Chicken:** this plan needs about 1.5–2 lb of thighs over two nights. If you have less, add more to the list.\n- **Eggs:** Wednesday and Friday together need about 10–12 eggs. Buy a dozen if you're short.\n- **Bone-in thighs:** cut the meat off the bone (or buy boneless) to stay under 30 minutes.\n- **I've assumed you have** oil, salt, pepper and butter.\n\n---\n\n## Shopping list\n\n**Produce**\n- Carrots (small bag)\n- 1 lemon\n- Apples\n\n**Bread & tortillas**\n- Flour tortillas (1 pack)\n- Sliced bread\n\n**Dairy & eggs**\n- Eggs (1 dozen, if you're short)\n- Extra cheddar (1 block. You'll use it 4 nights)\n\n**Pantry**\n- Soy sauce (if you don't have it)\n- Mayonnaise (if you don't have it)\n\nThat's it: 9 items at most. I haven't priced anything, so check the total against your $60 at the store."
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"Lunch sorted too",
"Make 2 of the dinners big enough for lunch the next day."
],
[
"Faster weeknights",
"Add a 1-hour Sunday prep list that makes the weeknights faster."
],
[
"Kids help",
"Mark one easy step each night that a kid can do."
]
],
"out": {
"text": "# 5 weeknight dinners (Mon–Fri)\n\nAll mild, no pork, 30 minutes or less. Uses what you have first.\n\n| Day | Dinner | Minutes | What it uses up |\n|---|---|---|---|\n| **Mon** | **Chicken in tomato sauce over rice.** Cut half the chicken thighs into chunks, brown them with onion and garlic, add 1 can of tomatoes and simmer. Serve over rice. **Cook a double batch of rice** for Wednesday. | 30 | Half the chicken thighs, rice, 1 can tomatoes, onion, garlic |\n| **Tue** | **Cheesy tomato pasta with peas.** Simmer the second can of tomatoes with garlic, toss with pasta and peas, and stir in grated cheddar. | 20 | Pasta, 1 can tomatoes, frozen peas, cheddar, garlic |\n| **Wed** | **Egg fried rice with cabbage and peas.** Fry Monday's cold rice with onion, sliced cabbage and peas, push it aside, scramble in the eggs, and season with soy sauce. | 20 | Leftover rice, eggs, cabbage (about half of it), peas, onion |\n| **Thu** | **Chicken and cheese quesadillas, with a crunchy slaw.** Cook the rest of the chicken in small pieces with onion, then fill tortillas with chicken and cheddar and crisp them in a pan. Slaw: the rest of the cabbage plus grated carrot, with a little mayo and a squeeze of lemon. | 25 | Rest of the chicken thighs, rest of the cabbage, cheddar, onion |\n| **Fri** | **Cheddar and pea frittata with toast and apple slices.** Beat the eggs with cheddar, cook with onion and peas in an oven-safe pan, then finish under the broiler. | 20 | Eggs, cheddar, peas, onion |\n\n**Quick checks:**\n- **Chicken:** this plan needs about 1.5–2 lb of thighs over two nights. If you have less, add more to the list.\n- **Eggs:** Wednesday and Friday together need about 10–12 eggs. Buy a dozen if you're short.\n- **Bone-in thighs:** cut the meat off the bone (or buy boneless) to stay under 30 minutes.\n- **I've assumed you have** oil, salt, pepper and butter.\n\n---\n\n## Shopping list\n\n**Produce**\n- Carrots (small bag)\n- 1 lemon\n- Apples\n\n**Bread & tortillas**\n- Flour tortillas (1 pack)\n- Sliced bread\n\n**Dairy & eggs**\n- Eggs (1 dozen, if you're short)\n- Extra cheddar (1 block. You'll use it 4 nights)\n\n**Pantry**\n- Soy sauce (if you don't have it)\n- Mayonnaise (if you don't have it)\n\nThat's it: 9 items at most. I haven't priced anything, so check the total against your $60 at the store."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "trip-plan",
"name": "Plan a trip",
"icon": "trip",
"promise": "Get a day-by-day plan that fits your budget and pace.",
"covers": [
[
"where",
"Where and when"
],
[
"who",
"Who’s going"
],
[
"likes",
"What you like"
],
[
"money",
"Budget and stay"
],
[
"shape",
"Shape"
]
],
"fields": [
{
"key": "where",
"label": "Where you’re going",
"hint": "",
"ex": "Chicago",
"covers": "where",
"multi": false
},
{
"key": "when",
"label": "How long, and when",
"hint": "",
"ex": "3 days, Friday to Sunday in May",
"covers": "where",
"multi": false
},
{
"key": "who",
"label": "Who’s going",
"hint": "Mention anything that sets the pace.",
"ex": "Me and my mom (68). She can walk about an hour at a time.",
"covers": "who",
"multi": false
},
{
"key": "likes",
"label": "What you like, and what you don’t",
"hint": "",
"ex": "food, architecture, one museum, a park. Not nightlife.",
"covers": "likes",
"multi": true
},
{
"key": "budget",
"label": "Budget, not counting where you stay",
"hint": "",
"ex": "$600 total",
"covers": "money",
"multi": false
},
{
"key": "stay",
"label": "Where you’re staying, and how you’ll get around",
"hint": "",
"ex": "a hotel near the Loop, no car",
"covers": "money",
"multi": false
},
{
"key": "shape",
"label": "How you want the plan",
"hint": "",
"ex": "A table for each day: morning, afternoon, evening, with travel time between stops. Then a short packing list.",
"covers": "shape",
"multi": false
}
],
"brief": [
[
"goal",
"Plan {when} in {where}."
],
[
"who_its_for",
"{who}"
],
[
"context",
"We like: {likes} Budget: {budget}. We’re staying in {stay}."
],
[
"format",
"{shape}"
],
[
"rules",
"Keep the pace easy. Say when something needs tickets booked ahead. Don’t invent opening hours or prices: tell me to check them."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Turn on web search, then paste the brief."
],
[
"ChatGPT",
"Free",
"It searches when it needs to. Add “Search the web” to be sure."
],
[
"Perplexity",
"Free",
"Built for answers with sources."
]
],
"stuck": [
[
"It’s too packed",
"Say “Two stops a day at most, with a sit-down break.”"
],
[
"It made up a restaurant",
"Ask for a link to each place. No link, skip it."
]
],
"privacy": "Don’t paste booking numbers or passport details.",
"time": "10 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Check hours and tickets",
"d": "Open each place’s own website and check hours, prices and booking.",
"ok": "Everything you need to book is booked."
},
{
"t": "Save it offline",
"d": "Copy the plan into your phone’s notes so you have it without signal."
}
],
"where": null,
"proof": {
"kitScore": 4.3,
"plainScore": 2.8,
"winner": "template",
"reason": "The template answer paces Fri-Sun for a mom who walks about an hour, with one museum, a park, a seated architecture cruise, travel times between stops, a book-ahead list, and no invented hours or prices, though it doesn't total the $600. The plain answer is a generic itinerary with several museums, Second City and drinks (nightlife), holiday ticket prices, no travel times, and it asks how much she can walk.",
"plainAsk": "Plan a 3-day trip to Chicago for me and my mom.",
"plainOut": "# 3 Days in Chicago with Your Mom\n\nHere's a relaxed, classic itinerary: big sights, great food, and not too much walking in one stretch. I don't know your dates yet, so I've added a holiday-season version for anything in the next few weeks.\n\n**Where to stay:** the **Loop**, **River North** or the **Magnificent Mile** area. Everything below is a short walk, cab or train ride away.\n\n## Day 1: Downtown classics\n- **Morning:** **Millennium Park**: Cloud Gate (\"The Bean\"), Crown Fountain, Lurie Garden.\n- **Late morning:** **Art Institute of Chicago** next door. Pick a few highlights (Impressionists, *American Gothic*, *Nighthawks*) rather than trying to see it all.\n- **Lunch:** near the park or in the Loop.\n- **Afternoon:** **Chicago Architecture Center river cruise** (seasonal; usually runs spring to fall) or, off-season, a walk along the **Riverwalk**.\n- **Dinner:** **deep-dish pizza** (Lou Malnati's, Giordano's or Pequod's). Order ahead or expect a 30–45 minute bake time.\n\n## Day 2: Views, the lake and the museum campus\n- **Morning:** **Museum Campus**: Field Museum, Shedd Aquarium, or Adler Planetarium. Pick one or two.\n- **Afternoon:** stroll the **lakefront** for skyline views, then head to **Navy Pier** or relax back at the hotel.\n- **Sunset:** **Skydeck at Willis Tower** (glass ledge) or **360 Chicago** at the old Hancock building (great for a drink with a view).\n- **Dinner:** River North or the West Loop's **Randolph Street / Fulton Market** restaurants.\n\n## Day 3: Neighborhoods and shopping\n- **Morning:** **Lincoln Park**: the free **Lincoln Park Zoo** and conservatory.\n- **Lunch:** in Lincoln Park or Old Town.\n- **Afternoon:** **Magnificent Mile** shopping, or a show: a **Broadway in Chicago** matinee or an evening at **The Second City** comedy club.\n- **Farewell dinner:** a classic steakhouse or an Italian beef sandwich if you want something very Chicago.\n\n## If you're going in the holiday season (late Nov to early Jan)\n- **Christkindlmarket** at Daley Plaza: Nov 20 to Dec 24, 2026, free to enter. A Wrigleyville location runs to Dec 31.\n- **Lincoln Park ZooLights:** Nov 20, 2026 to Jan 3, 2027. Ticketed (advance tickets roughly $7–$12, flexible ~$20), with free Monday nights on Dec 7 and 14 that book up fast.\n- **City Christmas tree** in Millennium Park: through Jan 10, 2027, plus the **McCormick Tribune Ice Rink**.\n- Dress warmly: Chicago in December is cold and windy.\n\n## Tips for traveling with your mom\n- **Getting around:** the \"L\" trains are easy, but taxis or rideshare save walking on long days.\n- **Pace:** plan one big activity each morning and afternoon, with a hotel break if needed.\n- **Book ahead:** dinner reservations and timed museum or observation-deck tickets.\n- **Comfortable shoes:** downtown blocks are long.\n\n**To tailor this, tell me:**\n1. When are you going?\n2. What does your mom love: art, shopping, food, theater, history?\n3. How much walking is comfortable for her?\n4. Your rough budget for hotel and meals?\n\nCheck opening hours and prices on each attraction's official site before you go; they change by season.\n\n**Sources:**\n- [Choose Chicago: Top Chicago winter holiday traditions](https://www.choosechicago.com/articles/holidays/top-chicago-winter-holiday-traditions/)\n- [Choose Chicago: ZooLights](https://www.choosechicago.com/event/zoolights-presented-by-invesco-and-comed/2026-12-11/)\n- [NBC Chicago: When do the Chicago-area Christkindlmarkets open](https://www.nbcchicago.com/chicago-holiday-guide/when-do-the-chicago-area-christkindlmarkets-open-what-to-know/4017148/)\n- [The Better Vacation: Chicago Christmas](https://thebettervacation.com/chicago/chicago-christmas/)",
"kitOut": "# 3 easy days in Chicago (Friday–Sunday, May)\n\n**The pace:** one main thing in the morning, one in the afternoon, a rest at the hotel in between, and an early dinner. No walk is longer than about 20 minutes. For anything farther, take a cab, rideshare or bus. Travel times are rough estimates from a hotel near the Loop.\n\n**Book ahead:**\n- **Chicago Architecture Center River Cruise.** It sells out on spring weekends, so book on architecture.org.\n- **Art Institute of Chicago.** Buy timed tickets online.\n- **Lincoln Park Conservatory.** It needs a timed reservation, which opens about 30 days ahead.\n- Dinner reservations on Friday and Saturday night if you have a sit-down place in mind.\n\n**Check before you go:** I haven't listed opening hours or prices. Check each place's website, since May hours and ticket prices change. To stay within $600, add up the cruise, museum tickets and meals once you've checked current prices.\n\n---\n\n## Friday: architecture from the river\n\n| | Plan | Travel time |\n|---|---|---|\n| **Morning** | Breakfast at **Lou Mitchell's**, a classic diner near Union Station. Then the **Architecture Center River Cruise** (**book ahead**): 90 minutes, seated, with a docent explaining the skyline. Board near Michigan Ave & Wacker Dr. | Hotel → Lou Mitchell's: about 10 min by cab, or 20 min walk. Lou Mitchell's → cruise dock: about 10 min by cab |\n| **Afternoon** | Deep-dish pizza lunch at **Lou Malnati's** or **Giordano's**. Both have locations in River North and the Loop. Then rest at the hotel. | Dock → pizza: 5–15 min walk, depending on location. Back to hotel: about 10 min by cab |\n| **Evening** | A slow walk along the **Riverwalk** at sunset (benches all along it), then an early dinner nearby. | Hotel → Riverwalk: 5–15 min walk |\n\n## Saturday: one big museum and a park\n\n| | Plan | Travel time |\n|---|---|---|\n| **Morning** | **Art Institute of Chicago** (**book timed tickets ahead**). Pick 2–3 galleries, not the whole museum. Take a coffee break at the museum café, and ask at the desk about borrowing a wheelchair if your mom wants one for the long halls. | Hotel → Art Institute: 5–15 min walk |\n| **Afternoon** | Lunch, then right next door: **Millennium Park** (Cloud Gate, aka \"the Bean\", and Crown Fountain) and the **Lurie Garden**, which should be in spring bloom. Plenty of places to sit. Head back to the hotel for a rest. | Art Institute → Millennium Park: 5 min walk across the bridge. Park → hotel: 10–15 min walk or a short cab |\n| **Evening** | Dinner with a view of the city, or a classic **Chicago Italian beef** at **Portillo's** in River North for something casual. | 10–15 min by cab |\n\n## Sunday: plants, the lakefront, and an old Chicago landmark\n\n| | Plan | Travel time |\n|---|---|---|\n| **Morning** | **Lincoln Park Conservatory** (**reserve a timed entry ahead**): glass greenhouses full of palms and ferns, all on one level. Then a gentle stroll to **Lincoln Park Zoo** next door (check its hours), or just sit by the South Pond. | Hotel → Conservatory: about 20–25 min by cab, or about 30–40 min on the #151 bus |\n| **Afternoon** | Lunch in Lincoln Park, then back downtown to the **Chicago Cultural Center** to see its two stained-glass domes (check that it's open that day). If she's up for it, peek into **The Rookery** lobby (designed in part by Frank Lloyd Wright) on LaSalle St. | Lincoln Park → Cultural Center: about 20–25 min by cab. Cultural Center → Rookery: about 10 min by cab, or 15 min walk |\n| **Evening** | An early farewell dinner near the hotel, then **Garrett Popcorn** to take home (the Chicago mix: cheese and caramel). | Short walks in the Loop |\n\n---\n\n## Packing list\n\n- Comfortable, broken-in walking shoes (one pair each, plus a spare)\n- Layers: light sweater and a wind- and rain-proof jacket. May by the lake can feel 10–15°F cooler than inland\n- Small umbrella\n- Sunglasses, sunscreen, a hat\n- Refillable water bottle\n- Any daily medications, plus a copy of your mom's list\n- Phone charger and a small power bank (for tickets and maps)\n- Small folding seat cushion or travel stool (optional, for long waits)\n- Tickets and reservations saved on your phone, plus screenshots in case there's no signal"
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"Rainy days",
"Add a rainy-day swap for each outdoor plan."
],
[
"Spend less",
"Show where to save $100 without missing the best part."
],
[
"Less walking",
"Group stops that are close together, so we don’t zigzag."
]
],
"out": {
"text": "# 3 easy days in Chicago (Friday–Sunday, May)\n\n**The pace:** one main thing in the morning, one in the afternoon, a rest at the hotel in between, and an early dinner. No walk is longer than about 20 minutes. For anything farther, take a cab, rideshare or bus. Travel times are rough estimates from a hotel near the Loop.\n\n**Book ahead:**\n- **Chicago Architecture Center River Cruise.** It sells out on spring weekends, so book on architecture.org.\n- **Art Institute of Chicago.** Buy timed tickets online.\n- **Lincoln Park Conservatory.** It needs a timed reservation, which opens about 30 days ahead.\n- Dinner reservations on Friday and Saturday night if you have a sit-down place in mind.\n\n**Check before you go:** I haven't listed opening hours or prices. Check each place's website, since May hours and ticket prices change. To stay within $600, add up the cruise, museum tickets and meals once you've checked current prices.\n\n---\n\n## Friday: architecture from the river\n\n| | Plan | Travel time |\n|---|---|---|\n| **Morning** | Breakfast at **Lou Mitchell's**, a classic diner near Union Station. Then the **Architecture Center River Cruise** (**book ahead**): 90 minutes, seated, with a docent explaining the skyline. Board near Michigan Ave & Wacker Dr. | Hotel → Lou Mitchell's: about 10 min by cab, or 20 min walk. Lou Mitchell's → cruise dock: about 10 min by cab |\n| **Afternoon** | Deep-dish pizza lunch at **Lou Malnati's** or **Giordano's**. Both have locations in River North and the Loop. Then rest at the hotel. | Dock → pizza: 5–15 min walk, depending on location. Back to hotel: about 10 min by cab |\n| **Evening** | A slow walk along the **Riverwalk** at sunset (benches all along it), then an early dinner nearby. | Hotel → Riverwalk: 5–15 min walk |\n\n## Saturday: one big museum and a park\n\n| | Plan | Travel time |\n|---|---|---|\n| **Morning** | **Art Institute of Chicago** (**book timed tickets ahead**). Pick 2–3 galleries, not the whole museum. Take a coffee break at the museum café, and ask at the desk about borrowing a wheelchair if your mom wants one for the long halls. | Hotel → Art Institute: 5–15 min walk |\n| **Afternoon** | Lunch, then right next door: **Millennium Park** (Cloud Gate, aka \"the Bean\", and Crown Fountain) and the **Lurie Garden**, which should be in spring bloom. Plenty of places to sit. Head back to the hotel for a rest. | Art Institute → Millennium Park: 5 min walk across the bridge. Park → hotel: 10–15 min walk or a short cab |\n| **Evening** | Dinner with a view of the city, or a classic **Chicago Italian beef** at **Portillo's** in River North for something casual. | 10–15 min by cab |\n\n## Sunday: plants, the lakefront, and an old Chicago landmark\n\n| | Plan | Travel time |\n|---|---|---|\n| **Morning** | **Lincoln Park Conservatory** (**reserve a timed entry ahead**): glass greenhouses full of palms and ferns, all on one level. Then a gentle stroll to **Lincoln Park Zoo** next door (check its hours), or just sit by the South Pond. | Hotel → Conservatory: about 20–25 min by cab, or about 30–40 min on the #151 bus |\n| **Afternoon** | Lunch in Lincoln Park, then back downtown to the **Chicago Cultural Center** to see its two stained-glass domes (check that it's open that day). If she's up for it, peek into **The Rookery** lobby (designed in part by Frank Lloyd Wright) on LaSalle St. | Lincoln Park → Cultural Center: about 20–25 min by cab. Cultural Center → Rookery: about 10 min by cab, or 15 min walk |\n| **Evening** | An early farewell dinner near the hotel, then **Garrett Popcorn** to take home (the Chicago mix: cheese and caramel). | Short walks in the Loop |\n\n---\n\n## Packing list\n\n- Comfortable, broken-in walking shoes (one pair each, plus a spare)\n- Layers: light sweater and a wind- and rain-proof jacket. May by the lake can feel 10–15°F cooler than inland\n- Small umbrella\n- Sunglasses, sunscreen, a hat\n- Refillable water bottle\n- Any daily medications, plus a copy of your mom's list\n- Phone charger and a small power bank (for tickets and maps)\n- Small folding seat cushion or travel stool (optional, for long waits)\n- Tickets and reservations saved on your phone, plus screenshots in case there's no signal"
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "job-apply",
"name": "Apply for a job",
"icon": "job",
"promise": "Get a cover letter and résumé lines that match the job.",
"covers": [
[
"job",
"The job"
],
[
"you",
"Your real wins"
],
[
"why",
"Why you want it"
],
[
"tone",
"Tone and length"
]
],
"fields": [
{
"key": "job",
"label": "The job and where",
"hint": "",
"ex": "Program Coordinator at Green Table, a nonprofit that runs community kitchens",
"covers": "job",
"multi": false
},
{
"key": "posting",
"label": "Paste the job posting",
"hint": "The whole thing. AI matches its words.",
"ex": "We’re looking for a Program Coordinator to run our volunteer program across 3 community kitchens. You’ll recruit and schedule volunteers, plan monthly events, track results, and work with local partners. 2+ years in volunteer or event coordination. Strong organizer, clear writer, comfortable with spreadsheets.",
"covers": "job",
"multi": true
},
{
"key": "wins",
"label": "What you’ve done, with numbers",
"hint": "Numbers beat adjectives.",
"ex": "3 years at Riverside Food Bank: scheduled 60 volunteers a month, ran 4 events that raised $18,000, trained 12 new volunteer leads, kept the schedule in Google Sheets.",
"covers": "you",
"multi": true
},
{
"key": "why",
"label": "Why you want this job",
"hint": "One true sentence.",
"ex": "My grandmother ran a church kitchen, and feeding people is the work I like most.",
"covers": "why",
"multi": false
},
{
"key": "tone",
"label": "How you want to sound",
"hint": "",
"ex": "warm, plain and confident, not stiff",
"covers": "tone",
"multi": false
},
{
"key": "length",
"label": "What you need back",
"hint": "",
"ex": "A cover letter under 250 words. Then 4 résumé bullets.",
"covers": "tone",
"multi": false
}
],
"brief": [
[
"goal",
"Write a cover letter and résumé bullets for {job}."
],
[
"who_its_for",
"The hiring manager. The job posting:\n{posting}"
],
[
"context",
"My experience: {wins} Why I want it: {why}"
],
[
"example",
"Tone: {tone}"
],
[
"format",
"{length}"
],
[
"rules",
"Use only my real facts and numbers. Use the posting’s words where they’re true for me. No clichés like “team player” or “passionate”."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It made me sound fake",
"Say “Plainer. Shorter sentences. Use my own words from above.”"
],
[
"It added skills I don’t have",
"Say “Remove anything I didn’t tell you.”"
]
],
"privacy": "Leave out your address, phone and references. Add them yourself at the end.",
"time": "15 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Read it out loud",
"d": "Change anything you wouldn’t say in an interview.",
"ok": "Every sentence is true and sounds like you."
},
{
"t": "Prep for the call",
"d": "Send:",
"p": "Give me the 5 questions they’ll most likely ask, and my best true answer to each.",
"ok": "You have an answer for each question."
}
],
"where": null,
"proof": {
"kitScore": 4.8,
"plainScore": 1.8,
"winner": "template",
"reason": "The template answer gives a warm letter of about 160 words built only on the real facts (60 volunteers/month, 4 events raising $18,000, 12 leads, Google Sheets, 3 years at Riverside) plus 4 bullets, though the fourth bullet is filler. The plain answer is a bracketed template with invented example numbers and no résumé bullets.",
"plainAsk": "Write me a cover letter for a program coordinator job.",
"plainOut": "Here's a cover letter you can adapt. I've used placeholders in [brackets] because I don't know your background or the employer yet. If you share the job posting and your resume, I can tailor it closely.\n\n---\n\n[Your Name]\n[City, State] | [Phone] | [Email] | [LinkedIn, optional]\n\n[Date]\n\n[Hiring Manager's Name]\n[Organization Name]\n[Address]\n\nDear [Hiring Manager's Name / Hiring Committee],\n\nI'm excited to apply for the Program Coordinator position at [Organization Name]. With [X years] of experience [coordinating programs / managing projects / supporting teams] in [field, e.g. nonprofit, education, healthcare], I know how to keep moving parts organized so a program runs smoothly and serves the people it's meant to serve. [Organization]'s work on [specific mission, program or value] is a big reason I'm drawn to this role.\n\nIn my current role as [Job Title] at [Company], I [key accomplishment, e.g. \"coordinated a 12-week youth mentoring program for 80 participants, managing schedules, volunteers and partner communication\"]. I also [second accomplishment, e.g. \"built a tracking system that cut reporting time by 30%\" or \"planned 15+ community events with attendance up 40% year over year\"]. These experiences taught me to juggle deadlines, stay calm when plans change, and keep everyone informed.\n\nI bring strengths that fit what a program coordinator needs:\n- **Organization and logistics:** scheduling, budgets, supplies and event planning\n- **Communication:** working with staff, participants, volunteers, funders and partners\n- **Data and reporting:** tracking outcomes and preparing reports for [grants / leadership / stakeholders]\n- **Tools:** [e.g. Excel/Google Sheets, Salesforce, Asana, Canva, a CRM]\n\nI'd welcome the chance to help [Organization Name] [specific goal from the job posting, e.g. \"expand its after-school programs\" or \"strengthen participant outcomes\"]. Thank you for your time and consideration. I look forward to talking about how I can contribute.\n\nSincerely,\n[Your Name]\n\n---\n\n**To make it stronger:**\n1. Swap in **real numbers** (participants, events, budget size, results). They stand out more than anything else.\n2. Mirror **2–3 keywords** from the job posting (e.g. \"stakeholder engagement,\" \"grant reporting\").\n3. Name something **specific** about the organization so it doesn't read as a form letter.\n4. Keep it to **one page**.\n\nSend me the job description and a few lines about your experience, and I'll write a finished version for you.",
"kitOut": "## Cover letter\n\nDear Hiring Manager,\n\nMy grandmother ran a church kitchen, and feeding people is the work I like most, too. That's why the Program Coordinator role at Green Table stood out to me.\n\nFor the past three years at Riverside Food Bank, I've kept a busy volunteer program running. I scheduled 60 volunteers a month and kept the whole schedule in Google Sheets. I planned and ran four events that raised $18,000. I also trained 12 new volunteer leads.\n\nYour posting asks for someone with 2+ years in volunteer and event coordination who is a strong organizer and comfortable with spreadsheets. That describes the last three years of my working life. I'd like to bring that experience to three community kitchens, and to the people who come to them for a meal.\n\nI'd welcome the chance to talk about how I can help run Green Table's volunteer program. Thank you for your time.\n\nWarmly,\n[Your name]\n[Phone] · [Email]\n\n*(About 160 words.)*\n\n---\n\n## Résumé bullets: Riverside Food Bank (3 years)\n\n- Scheduled 60 volunteers a month, managing the full volunteer schedule in Google Sheets.\n- Planned and ran 4 events that raised $18,000.\n- Trained 12 new volunteer leads.\n- Brought 3 years of volunteer and event coordination to a community food bank.\n\n---\n\n**Note:** the posting also mentions tracking results and working with local partners. I left both out because I don't have your facts for them. If you've done either (for example, reporting volunteer hours, or working with a church or grocery store), add a line and I can fit it in."
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"A strong first line",
"Give me 3 options for the first sentence of the letter."
],
[
"For an online form",
"Also give me a 3-sentence version for an application form."
],
[
"Find the gaps",
"Tell me which requirements in the posting I don’t show yet."
]
],
"out": {
"text": "## Cover letter\n\nDear Hiring Manager,\n\nMy grandmother ran a church kitchen, and feeding people is the work I like most, too. That's why the Program Coordinator role at Green Table stood out to me.\n\nFor the past three years at Riverside Food Bank, I've kept a busy volunteer program running. I scheduled 60 volunteers a month and kept the whole schedule in Google Sheets. I planned and ran four events that raised $18,000. I also trained 12 new volunteer leads.\n\nYour posting asks for someone with 2+ years in volunteer and event coordination who is a strong organizer and comfortable with spreadsheets. That describes the last three years of my working life. I'd like to bring that experience to three community kitchens, and to the people who come to them for a meal.\n\nI'd welcome the chance to talk about how I can help run Green Table's volunteer program. Thank you for your time.\n\nWarmly,\n[Your name]\n[Phone] · [Email]\n\n*(About 160 words.)*\n\n---\n\n## Résumé bullets: Riverside Food Bank (3 years)\n\n- Scheduled 60 volunteers a month, managing the full volunteer schedule in Google Sheets.\n- Planned and ran 4 events that raised $18,000.\n- Trained 12 new volunteer leads.\n- Brought 3 years of volunteer and event coordination to a community food bank.\n\n---\n\n**Note:** the posting also mentions tracking results and working with local partners. I left both out because I don't have your facts for them. If you've done either (for example, reporting volunteer hours, or working with a church or grocery store), add a line and I can fit it in."
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
},
{
"id": "event-plan",
"name": "Plan an event",
"icon": "party",
"promise": "Get a party or event plan with a countdown, a schedule and a shopping list.",
"covers": [
[
"what",
"What, when, where"
],
[
"guests",
"Guests"
],
[
"money",
"Budget and help"
],
[
"must",
"Must-knows"
]
],
"fields": [
{
"key": "what",
"label": "What you’re planning",
"hint": "",
"ex": "my dad’s 70th birthday lunch",
"covers": "what",
"multi": false
},
{
"key": "when",
"label": "When",
"hint": "",
"ex": "Saturday, June 14, 12–3pm",
"covers": "what",
"multi": false
},
{
"key": "where",
"label": "Where",
"hint": "",
"ex": "our backyard, with the garage as a rain plan",
"covers": "what",
"multi": false
},
{
"key": "guests",
"label": "Who’s coming",
"hint": "",
"ex": "30 people, ages 5 to 90",
"covers": "guests",
"multi": false
},
{
"key": "budget",
"label": "Budget",
"hint": "",
"ex": "$500",
"covers": "money",
"multi": false
},
{
"key": "help",
"label": "Who helps with what",
"hint": "",
"ex": "My sister does the food. My brother does the music. I do everything else.",
"covers": "money",
"multi": true
},
{
"key": "must",
"label": "What everyone should know",
"hint": "Likes, dislikes, needs.",
"ex": "Dad hates surprises and speeches longer than 2 minutes. Two guests use wheelchairs.",
"covers": "must",
"multi": true
}
],
"brief": [
[
"goal",
"Plan {what}: {when}. Where: {where}."
],
[
"who_its_for",
"{guests}"
],
[
"context",
"Budget: {budget}. Who helps: {help}"
],
[
"format",
"1) A countdown to-do list by week, with who does what. 2) A schedule for the day. 3) A shopping list with rough costs."
],
[
"rules",
"{must} Stay under budget and mark costs as estimates."
]
],
"kit": null,
"tools": [
[
"Claude",
"Free",
"Paste the brief into a new chat."
],
[
"ChatGPT",
"Free",
"Same brief works."
],
[
"Gemini",
"Free",
"Same brief works."
]
],
"stuck": [
[
"It’s over budget",
"Say “Cut it to [budget]. Show what you removed.”"
],
[
"It forgot someone’s needs",
"Say “Check the plan against every line in my must-knows.”"
]
],
"privacy": "Don’t paste guests’ phone numbers or addresses.",
"time": "10 min",
"cost": "Free",
"steps": [
{
"t": "Paste your brief",
"d": "Open Claude, ChatGPT or Gemini. Paste the whole brief as your first message and send.",
"ok": "You get the whole thing back in one answer."
},
{
"t": "Share the to-dos",
"d": "Send each helper their part of the countdown.",
"ok": "Everyone knows their job."
},
{
"t": "Write the invitation",
"d": "Send:",
"p": "Write a short invitation for the family group chat: what, when, where, and what to bring.",
"ok": "The invitation is ready to send."
}
],
"where": null,
"proof": {
"kitScore": 4.5,
"plainScore": 2.3,
"winner": "template",
"reason": "The template answer uses June 14, 12-3pm, 30 guests and the $500 budget, and gives a weekly countdown split between sister, brother and planner, a day schedule, a costed shopping list, wheelchair steps, 2-minute toasts and the garage rain plan. The plain answer is a generic party template that ignores those facts, even suggests a surprise party, and has no costed list.",
"plainAsk": "Help me plan my dad's 70th birthday party.",
"plainOut": "# Planning Your Dad's 70th Birthday Party\n\nA 70th is a big one, so let's make it feel like *him*. Here's a plan you can start using now. A few quick answers would let me tailor it (see the questions at the end).\n\n## 1. Decide the basics (6–8 weeks out)\n- **Style:** pick what suits him best:\n  - Relaxed backyard BBQ or open house\n  - Sit-down dinner at a favorite restaurant (private room)\n  - Rented hall or community space for a bigger crowd\n  - Surprise party (only if he'd actually enjoy that)\n- **Guest count:** close family only (10–20), or friends, old coworkers and relatives too (40+)?\n- **Budget:** set a number first. It decides the venue and food more than anything.\n- **Date and time:** a weekend afternoon or early evening works well for older guests who'd rather not drive late at night.\n\n## 2. Book and invite (4–6 weeks out)\n- Book the venue or restaurant, or confirm the home setup (tables, chairs, tent if outdoors).\n- Send invitations: paper for older relatives, plus text or email (Evite, Paperless Post, or a group text). Ask for an RSVP 2 weeks before.\n- Track out-of-town guests and help them find a place to stay.\n\n## 3. Food and drink\n- **Home party:** catered trays (BBQ, Italian, taco bar) or potluck-style with family chipping in.\n- **Restaurant:** set menu or 2–3 entrée choices to keep it simple.\n- **Cake:** order 1–2 weeks ahead. His favorite flavor, plus a \"70\" topper or a photo cake.\n- Have nonalcoholic options and some softer foods for older guests.\n\n## 4. Make it personal (the part people remember)\n- **Photo display:** a board or slideshow of him through the decades (1950s/60s childhood to now). Ask relatives to send old photos early.\n- **\"70 reasons we love you\":** collect short notes from guests and put them in a jar or book.\n- **Memory video:** short clips from family and friends who can't attend.\n- **His era's music:** a playlist of hits from his teens and twenties.\n- **Toasts:** line up 2–4 people (a sibling, an old friend, a grandkid) to keep them short and sweet.\n- **A theme if it fits him:** his favorite sports team, fishing, cars, his hometown, his career.\n\n## 5. Final week checklist\n- [ ] Confirm head count with venue or caterer\n- [ ] Pick up decorations (balloons, \"70\" banner, table photos)\n- [ ] Print photos or test the slideshow\n- [ ] Assign helpers: setup, greeting, food, cleanup, photos\n- [ ] Plan seating so older guests have comfortable chairs near the action and away from speakers\n- [ ] Check accessibility: parking, steps, restrooms\n\n## 6. Day-of timeline (example, 3–4 hours)\n| Time | What happens |\n|---|---|\n| 0:00 | Guests arrive, drinks and appetizers, photo display |\n| 0:45 | Dinner or food served |\n| 1:45 | Toasts and the memory video |\n| 2:15 | Cake and \"Happy Birthday\" |\n| 2:30 | Mingling, music, group photo |\n| 3:30 | Wrap up, send guests home with leftovers |\n\n## Quick questions to tailor this\n1. Roughly how many guests, and what's your budget?\n2. Surprise or not?\n3. At home, at a restaurant, or a rented space?\n4. What does your dad love (hobbies, food, music, teams)?\n5. When is it, and where (city)?\n\nTell me those and I'll write a specific plan, a shopping list, or an invitation.",
"kitOut": "# Dad's 70th Birthday Lunch\n**Saturday, June 14 · 12–3 pm · Backyard (garage is the rain plan) · 30 guests, ages 5–90 · Budget $500**\n\nTwo ground rules for the whole plan:\n- **No surprises.** Walk Dad through this plan, the guest list and the schedule ahead of time. Nothing on the day should be news to him.\n- **Toasts stay short.** Two toasters at most, 2 minutes each. Tell them the limit when you ask them, and have someone hold a phone timer.\n\n---\n\n## 1) Countdown to-do list\n\n**Who:** **You** = you · **Sister** = food · **Brother** = music\n\n### 6 weeks out (by May 3)\n| Task | Who |\n|---|---|\n| Go over the date, guest list and plan with Dad and get his OK | You |\n| Send invites (text or email). Ask for RSVPs by June 1 and whether anyone has food allergies or mobility needs | You |\n| Set the budget split: about $230 food, the rest on everything else (see shopping list) | You + Sister |\n| Draft the menu for 30, ages 5–90 (soft foods, nothing hard to chew, a kid option) | Sister |\n| Start a playlist of Dad's favorites, mostly from his era | Brother |\n\n### 4 weeks out (by May 17)\n| Task | Who |\n|---|---|\n| Line up tables and chairs: borrow first (neighbors, church, family), rent the rest | You |\n| Line up shade: borrowed pop-up canopies, or rent one | You |\n| Ask two people to give a toast (2 minutes each) and tell Dad who | You |\n| **Wheelchair check:** walk the route from the street to the yard, the yard, the garage and the bathroom. Look for steps, gravel, soft grass, door widths | You |\n| Find a speaker that's loud enough for the yard and works in the garage | Brother |\n\n### 2 weeks out (by May 31)\n| Task | Who |\n|---|---|\n| Fix wheelchair gaps: borrow or rent a portable ramp for any steps, lay plywood or rubber mats over soft grass, clear a 3-ft path | You |\n| Order the cake | Sister |\n| Lock in the menu and quantities from the RSVP count | Sister |\n| Finish the playlist (about 3 hours, quiet enough to talk over) | Brother |\n\n### 1 week out (by June 7)\n| Task | Who |\n|---|---|\n| Final headcount to Sister. Text guests the address, parking and the rain plan | You |\n| Check the forecast. Clear and sweep the garage so it's ready either way | You |\n| Buy non-perishables: plates, cups, napkins, drinks, decorations, kids' activities | You |\n| Shop for food that keeps | Sister |\n| Test the speaker in the yard and the garage | Brother |\n| Show Dad the day's schedule one more time | You |\n\n### Day before (Friday, June 13)\n| Task | Who |\n|---|---|\n| Set up tables, chairs, shade and the wheelchair path. Hold two spots at the end of a table with no chair, for the wheelchair guests | You |\n| Make a final call on yard or garage, based on the forecast | You |\n| Prep food, pick up the cake | Sister |\n| Charge the speaker, download the playlist offline | Brother |\n\n---\n\n## 2) Schedule for the day\n\n| Time | What happens | Who |\n|---|---|---|\n| 9:00 am | Last setup: ice, drinks, tablecloths, shade, path check | You |\n| 10:00 am | Food setup starts | Sister |\n| 11:00 am | Speaker set up, music check | Brother |\n| 11:30 am | Dad arrives early or is already home. He sees it all before anyone else does | You |\n| 12:00 pm | Guests arrive. Drinks and snacks out, music on low | Everyone |\n| 12:45 pm | Lunch served. Older guests and wheelchair guests are offered plates first, brought to them | Sister + You |\n| 1:45 pm | Two toasts, 2 minutes each, timed. Music off for this part | You (host) |\n| 2:00 pm | Cake and \"Happy Birthday\" | Sister |\n| 2:15 pm | Free time: lawn games and chalk for kids, photos with Dad, music back on | Brother |\n| 2:45 pm | Leftover plates to go | Sister |\n| 3:00 pm | Wrap up. Ask two or three people to stay 30 minutes to help clean up | You |\n\n**Rain plan:** same schedule, in the garage. Leave the garage door open for air, put the food table at the back, and keep the path from the driveway clear for wheelchairs.\n\n---\n\n## 3) Shopping list (rough costs, all estimates)\n\n| Item | Est. cost | Notes |\n|---|---|---|\n| Food for 30 (mains, sides, kid option, snacks) | ~$230 | Sister's call. Cheapest at a warehouse store |\n| Birthday cake (serves 30) | ~$50 | Grocery-store bakery |\n| Drinks: water, lemonade, iced tea, sodas | ~$45 | Lots of water if it's hot |\n| Ice (several bags) | ~$15 | |\n| Plates, cups, napkins, cutlery, tablecloths | ~$35 | Sturdy plates are easier for older hands |\n| Table and chair rental (if you can't borrow enough) | ~$60 | Borrow first: this is the easiest place to save |\n| Canopy rental (if you can't borrow) | ~$0–40 | |\n| Ramp rental or plywood/mats for the path | ~$0–30 | Free if you can borrow |\n| Kids' activities: sidewalk chalk, bubbles, a lawn game | ~$20 | |\n| Simple decorations: a banner, a few balloons, a \"70\" sign | ~$20 | |\n| Sunscreen, bug spray, trash bags | ~$15 | |\n| **Estimated total** | **~$490–$560** | |\n\n**To stay under $500:** borrow tables, chairs, the canopy and the ramp. That brings it to about $430, leaving roughly $70 as a buffer. If you have to rent everything, cut the food to about $200 or skip the decorations.\n\n*All costs are estimates. Check local prices before you buy.*"
},
"lead": "Claude, ChatGPT or Gemini",
"group": "make",
"guide": [
[
"A short toast",
"Write a 1-minute toast I could give, warm and a little funny."
],
[
"Less stress on the day",
"Add a list of jobs I can hand to guests who offer to help."
],
[
"Kids",
"Add 2 easy things for the kids to do."
]
],
"out": {
"text": "# Dad's 70th Birthday Lunch\n**Saturday, June 14 · 12–3 pm · Backyard (garage is the rain plan) · 30 guests, ages 5–90 · Budget $500**\n\nTwo ground rules for the whole plan:\n- **No surprises.** Walk Dad through this plan, the guest list and the schedule ahead of time. Nothing on the day should be news to him.\n- **Toasts stay short.** Two toasters at most, 2 minutes each. Tell them the limit when you ask them, and have someone hold a phone timer.\n\n---\n\n## 1) Countdown to-do list\n\n**Who:** **You** = you · **Sister** = food · **Brother** = music\n\n### 6 weeks out (by May 3)\n| Task | Who |\n|---|---|\n| Go over the date, guest list and plan with Dad and get his OK | You |\n| Send invites (text or email). Ask for RSVPs by June 1 and whether anyone has food allergies or mobility needs | You |\n| Set the budget split: about $230 food, the rest on everything else (see shopping list) | You + Sister |\n| Draft the menu for 30, ages 5–90 (soft foods, nothing hard to chew, a kid option) | Sister |\n| Start a playlist of Dad's favorites, mostly from his era | Brother |\n\n### 4 weeks out (by May 17)\n| Task | Who |\n|---|---|\n| Line up tables and chairs: borrow first (neighbors, church, family), rent the rest | You |\n| Line up shade: borrowed pop-up canopies, or rent one | You |\n| Ask two people to give a toast (2 minutes each) and tell Dad who | You |\n| **Wheelchair check:** walk the route from the street to the yard, the yard, the garage and the bathroom. Look for steps, gravel, soft grass, door widths | You |\n| Find a speaker that's loud enough for the yard and works in the garage | Brother |\n\n### 2 weeks out (by May 31)\n| Task | Who |\n|---|---|\n| Fix wheelchair gaps: borrow or rent a portable ramp for any steps, lay plywood or rubber mats over soft grass, clear a 3-ft path | You |\n| Order the cake | Sister |\n| Lock in the menu and quantities from the RSVP count | Sister |\n| Finish the playlist (about 3 hours, quiet enough to talk over) | Brother |\n\n### 1 week out (by June 7)\n| Task | Who |\n|---|---|\n| Final headcount to Sister. Text guests the address, parking and the rain plan | You |\n| Check the forecast. Clear and sweep the garage so it's ready either way | You |\n| Buy non-perishables: plates, cups, napkins, drinks, decorations, kids' activities | You |\n| Shop for food that keeps | Sister |\n| Test the speaker in the yard and the garage | Brother |\n| Show Dad the day's schedule one more time | You |\n\n### Day before (Friday, June 13)\n| Task | Who |\n|---|---|\n| Set up tables, chairs, shade and the wheelchair path. Hold two spots at the end of a table with no chair, for the wheelchair guests | You |\n| Make a final call on yard or garage, based on the forecast | You |\n| Prep food, pick up the cake | Sister |\n| Charge the speaker, download the playlist offline | Brother |\n\n---\n\n## 2) Schedule for the day\n\n| Time | What happens | Who |\n|---|---|---|\n| 9:00 am | Last setup: ice, drinks, tablecloths, shade, path check | You |\n| 10:00 am | Food setup starts | Sister |\n| 11:00 am | Speaker set up, music check | Brother |\n| 11:30 am | Dad arrives early or is already home. He sees it all before anyone else does | You |\n| 12:00 pm | Guests arrive. Drinks and snacks out, music on low | Everyone |\n| 12:45 pm | Lunch served. Older guests and wheelchair guests are offered plates first, brought to them | Sister + You |\n| 1:45 pm | Two toasts, 2 minutes each, timed. Music off for this part | You (host) |\n| 2:00 pm | Cake and \"Happy Birthday\" | Sister |\n| 2:15 pm | Free time: lawn games and chalk for kids, photos with Dad, music back on | Brother |\n| 2:45 pm | Leftover plates to go | Sister |\n| 3:00 pm | Wrap up. Ask two or three people to stay 30 minutes to help clean up | You |\n\n**Rain plan:** same schedule, in the garage. Leave the garage door open for air, put the food table at the back, and keep the path from the driveway clear for wheelchairs.\n\n---\n\n## 3) Shopping list (rough costs, all estimates)\n\n| Item | Est. cost | Notes |\n|---|---|---|\n| Food for 30 (mains, sides, kid option, snacks) | ~$230 | Sister's call. Cheapest at a warehouse store |\n| Birthday cake (serves 30) | ~$50 | Grocery-store bakery |\n| Drinks: water, lemonade, iced tea, sodas | ~$45 | Lots of water if it's hot |\n| Ice (several bags) | ~$15 | |\n| Plates, cups, napkins, cutlery, tablecloths | ~$35 | Sturdy plates are easier for older hands |\n| Table and chair rental (if you can't borrow enough) | ~$60 | Borrow first: this is the easiest place to save |\n| Canopy rental (if you can't borrow) | ~$0–40 | |\n| Ramp rental or plywood/mats for the path | ~$0–30 | Free if you can borrow |\n| Kids' activities: sidewalk chalk, bubbles, a lawn game | ~$20 | |\n| Simple decorations: a banner, a few balloons, a \"70\" sign | ~$20 | |\n| Sunscreen, bug spray, trash bags | ~$15 | |\n| **Estimated total** | **~$490–$560** | |\n\n**To stay under $500:** borrow tables, chairs, the canopy and the ramp. That brings it to about $430, leaving roughly $70 as a buffer. If you have to rent everything, cut the food to about $200 or skip the decorations.\n\n*All costs are estimates. Check local prices before you buy.*"
},
"sample": "Sample, made up for testing. The people and details are fictional.",
"pdf": null
}
]
};
