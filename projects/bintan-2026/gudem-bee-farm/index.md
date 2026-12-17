---
title: "Gudem Bee Farm: Honey Passport"
description: "A phone guide for visitors to a stingless bee farm in Bintan: scan the QR sign at each hive, and the bee tells its own story in English, Bahasa Indonesia or Chinese."
image: /assets/images/bintan/photos/gudem-bees.jpg
trip: bintan-2026
---

<p><a class="button button--primary" href="https://gudem-bee-farm.vercel.app/" target="_blank" rel="noopener noreferrer">Open the Honey Passport &#8599;</a></p>

*Opening the guide from here is a demo: stamps and the badge come only from the
QR signs at the farm.*

## The Honey Passport

Our team created a storytelling web app about Gudem Bee Farm’s seven bee species
to help visitors learn about and appreciate them.

## The need

The project focused on providing accessible and self-guided education at the
Gudem Bee Farm. Limited manpower resources, language barriers, the lack of a
visitor tracker, and the lack of storytelling along the route made it difficult
to explain the farm's seven bee species to every visitor. This created an
opportunity to use a multilingual web application and physical QR codes, which
are located at each of the beehives, to share bee stories interactively while
reducing the farm's reliance on human guides.

The main stakeholders affected were Gudem Bee Farm's staff and visitors,
especially those with limited English proficiency, who found it difficult to
guide multiple groups at the same time and explain the bee species
consistently. Visitors, including walk-in tourists, foreign visitors, families
and school groups without tour guides, could miss important information about
the bees or become confused about the route. By addressing this issue with a
multilingual self-guided web application, visitors can learn about the seven bee
species at their own pace, while staff reduce their workload and provide a more
consistent educational experience. The farm also benefits by preserving and
sharing its knowledge with future visitors.

Through our field visit and discussion with the Gudem Bee Farm staff, we learned
that the main challenge was not a lack of information, but limited capacity to
share it consistently. The farm relies heavily on the English-speaking owner,
Mr Meldi, or external tour guides, while walk-in visitors may not receive
adequate explanations. We also learned that visitor routes vary by package and
request, and the existing entrance map is not supported by sufficient
directional signs. When large groups arrive, they must be divided across several
locations because staff cannot guide everyone at once.

The Gudem Bee Farm staff identified bee education and storytelling as especially
important. They were interested in QR codes, audio guides, and a self-guided
digital experience that could explain the seven bee species along the route.
They also highlighted the need for simple visitor tracking tools, but noted that
unreliable Wi-Fi bandwidth and limited manpower should be considered. Therefore,
we learned that the solution should be multilingual, easy to update,
low-maintenance and able to support every visitor independently.

## The project

We set out to build an interactive bee education platform that works in three
different languages (English, Mandarin and Bahasa Indonesia). Visitors scan QR
codes at each location on the farm (entrance, beehives and end). Each bee
species then tells its own story. We paired this with a visitor statistics
dashboard and tracking system. This helps Gudem Bee Farm understand visitor
traffic and engagement.

To keep our scope practical for the trip, we focused on key challenges like
limited manpower and language barriers. Our solution centers on digital
storytelling, multilingual support, visitor tracking, and easy content updates.

## How the team worked

We worked closely with Gudem Bee Farm stakeholders and PBC students throughout
the project. Before our trip, the PBC students briefed us on what to expect at
the farm. They also explained how operations run. During our first visit, we
met the stakeholders to observe the situation firsthand. We also checked if our
initial idea was feasible. After building the prototype, we returned for a
second visit to gather feedback and improve the solution.

The owners' input shaped a few key changes. First, we added options for
tourists to indicate their group size, such as "just me" or "group." This
ensures young children without phones to scan the entrance QR code are still
counted. Second, we let owners view visitor traffic by month and year. Third, we
built an easy Content Management System (CMS). This lets staff add new bee
species without touching any code.

Within the team, NUS students led the technical development, site checks, and
updates. They also recorded the English and Mandarin voiceovers for the bees.
PBC students supported communication and translation with the stakeholders.
They checked accuracy and Bahasa Indonesia phrasing across our three languages.
Finally, they recorded all the Bahasa Indonesia voiceovers.

## What the team made

**9 QR signs around the farm**: START at the entrance, one at each of the 7
hives, and FINISH at the exit. Scanning opens the guide in the visitor's
language.

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="language.webp" alt="The language screen with Mr Meldi, the farm owner, and buttons for English, Bahasa Indonesia and Chinese" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Pick a language once</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="story.webp" alt="Itama's story page: the bee introduces itself in a speech bubble with a Listen button, above a close-up photo" loading="lazy" style="width:100%;border-radius:12px"><figcaption>The bee tells its story</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="visitor-tip.webp" alt="Canifrons' visitor tip page with a red High aggression label, asking visitors to watch quietly from a safe distance" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Safety labels and tips</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="chinese.webp" alt="Terminata's story page in Chinese, with the bee's name kept untranslated" loading="lazy" style="width:100%;border-radius:12px"><figcaption>English, Indonesian, Chinese</figcaption></figure>
</div>

**Bee stories.** At each hive, the bee introduces itself in six short pages:
its name and size, a fun fact to spot on the real bee, its nest, how it
behaves, its honey, and where it lives in Southeast Asia. Every page has a recorded
voice in all three languages, so visitors can listen instead of read.

**Bee safety in pictures.** Each bee shows a low, medium or high aggression
label with a small animation. Biting bees add a calm visitor tip and a bee
suit card.

**Passport and badge.** Each scanned hive adds a stamp. At the exit, every
visitor gets a rank and can save a badge picture. Finding all seven makes you
a *Honey Expert*.

**Farm map, honey shop and help.** A drawn map of the farm, the products the
farm sells with real prices, and a button to call the farm.

**Works offline.** After the first screen, the guide saves itself on the
phone (about 3 MB with the voices in one language).

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:1.5rem 0">
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="passport.webp" alt="The Honey Passport with 3 of 7 stamps collected and the bees not yet found greyed out" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Collect 7 stamps</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="map.webp" alt="A drawn map of the farm with picture markers for the toilet, shop, gazebos and nursery" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Farm map</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="shop.webp" alt="The honey shop with photos and prices of Itama honey in two sizes" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Honey shop</figcaption></figure>
  <figure style="flex:1 1 130px;max-width:220px;margin:0"><img src="finish.webp" alt="The Finish page with the Honey Expert badge and two one-tap feedback questions" loading="lazy" style="width:100%;border-radius:12px"><figcaption>Badge and feedback</figcaption></figure>
</div>

**For the farm team:**

**Visitor numbers.** One question at the entrance ("Just me, or a group?")
gives an honest count of visitors. Staff see it by day, month or year, together
with languages, ratings and Indonesian or foreign visitors. The numbers are
anonymous, kept long term, and backed up every month.

**Switches.** Staff can hide a bee the farm no longer keeps, or a product
that is sold out, in one tap.

**Content editor.** Prices, products, stories, photos and voices can be
changed from a phone without code. Every change is checked automatically
before it goes live, and can be undone.

**Printable QR posters.** The guide makes all 9 signs itself, ready to
print on A5.

## Where it stands

By the end of the trip, we completed the platform and printed 9 QR codes for
the farm to install. One code goes at the entrance, where the owner, Mr Meldi,
introduces the bee farm. Each beehive also has its own QR code so visitors can
learn about each bee species. Every scan earns visitors a digital stamp. At the
exit, they can download their completed digital badge card as a souvenir and
fill out a short survey.

For the next step, the farm can let real visitors try the platform and refine
it based on their feedback. Moving forward, the lecturer, PBC students, and the
bee farm owner will work together to maintain and improve the site.

## What the team learned

When we first arrived, we thought we were mainly there to help the local
owners. We soon realized it was a two way learning experience. We learned a lot
from them, such as how they care for the bees naturally. They do not force the
bees to stay and instead let nature decide. We also learned that the taste of
their honey changes depending on the season. Talking to the owner again also
revealed small details we had missed. For example, young children do not have
phones to scan QR codes, which can lead to inaccurate visitor numbers.

Language was the biggest challenge when working across cultures. We relied on
translation to understand the locals clearly. Fortunately, the PBC students and
lecturers helped translate and share context so our team could keep the
project moving forward.

<!--
  For the team: add "team:" in the front matter above, e.g. team: ["Name A", "Name B"].
-->
