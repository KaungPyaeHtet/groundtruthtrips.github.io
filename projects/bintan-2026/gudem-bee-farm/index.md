---
title: "Gudem Bee Farm: Honey Passport"
description: "A phone guide for visitors to a stingless bee farm in Bintan: scan the QR sign at each hive, and the bee tells its own story in English, Bahasa Indonesia or Chinese."
image: cover.jpg
trip: bintan-2026
---

<p><a class="button button--primary" href="https://gudem-bee-farm.vercel.app/" target="_blank" rel="noopener noreferrer">Open the Honey Passport &#8599;</a></p>

*Opening the guide from here is a demo: stamps and the badge come only from the
QR signs at the farm.*

## The Honey Passport

Our team created a storytelling web app about the seven stingless bee species at
Gudem Bee Farm, to help visitors learn about them and appreciate them.

## The need

The project focused on accessible, self-guided education at Gudem Bee Farm.
Limited staff, language barriers, no way of counting visitors, and no
storytelling along the route made it hard to explain the farm's seven bee
species to every visitor. This was an opportunity to share the bees' stories
interactively through a multilingual web app and QR codes at each beehive, and
to make the farm less dependent on human guides.

The people most affected were the farm's staff and its visitors. Staff, many of
whom speak limited English, found it hard to guide several groups at once and to
explain the bee species consistently. Visitors such as walk-in tourists, foreign
guests, families and school groups without a tour guide could miss important
information about the bees or get lost along the route. With a multilingual,
self-guided web app, visitors can learn about the seven species at their own
pace, while staff have less work and can offer a more consistent experience. The
farm also benefits by preserving its knowledge and sharing it with future
visitors.

From our field visit and discussions with the farm staff, we learned that the
main challenge was not a lack of information, but the limited capacity to share
it consistently. The farm relies heavily on its English-speaking owner, Mr
Meldi, or on external tour guides, so walk-in visitors may not get enough
explanation. Visitor routes also vary by package and request, and the map at the
entrance is not backed by enough direction signs. When large groups arrive, they
have to be split across several places because the staff cannot guide everyone
at once.

The staff saw bee education and storytelling as especially important. They were
interested in QR codes, audio guides and a self-guided digital experience that
could explain the seven species along the route. They also asked for a simple
way to count visitors, while reminding us of the farm's unreliable Wi-Fi and
limited staff. We concluded that the solution had to be multilingual, easy to
update, low-maintenance, and able to support every visitor on their own.

## The project

We set out to build an interactive bee education platform in three languages:
English, Bahasa Indonesia and Chinese. Visitors scan QR codes at the entrance,
at each beehive and at the exit, and each bee species tells its own story. We
paired this with a visitor statistics dashboard, so that the farm can follow
how many people visit and how they use the guide.

To keep the scope realistic for the trip, we focused on the key challenges of
limited staff and language barriers. Our solution centres on digital
storytelling, multilingual support, visitor counting and easy content updates.

## How the team worked

We worked closely with the farm and with the PBC students throughout the
project. Before the trip, the PBC students briefed us on what to expect at the
farm and how it runs. On our first visit, we met the farm team to see the
situation first-hand and to check whether our initial idea was feasible. After
building a prototype, we returned for a second visit to gather feedback and
improve it.

The farm's feedback led to three key changes. First, visitors now tell the
guide whether they came alone or in a group, and how many people the group has,
so that young children without a phone to scan the entrance QR code are still
counted. Second, the owner can view visitor numbers by month and by year. Third,
we built a simple content editor (a content management system, or CMS), so
that staff can update the guide and even add new bee species without touching
any code.

Within the team, the NUS students led the technical development, testing and
updates, and recorded the English and Mandarin voices of the bees. The PBC
students led communication and translation with the farm, checked the accuracy
and the Bahasa Indonesia wording in all three languages, and recorded all the
Bahasa Indonesia voices.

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

### For the farm team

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

By the end of the trip, we had completed the platform and printed 9 QR signs for
the farm to put up. The sign at the entrance opens a welcome from the owner, Mr
Meldi. Each beehive has its own sign, so visitors can learn about every bee
species, and each scan adds a stamp to their digital passport. At the exit,
visitors can save a digital badge as a souvenir and answer two short questions
about their visit.

As a next step, the farm can let real visitors try the guide and improve it
based on their feedback. From here on, the lecturer, the PBC students and the
farm owner will work together to maintain and improve it.

## What the team learned

When we first arrived, we thought we were mainly there to help the farm. We soon
realised it was a two-way learning experience. We learned a lot from the farm
team, such as how they care for their bees naturally: they never force a colony
to stay, but let nature decide. We also learned that the taste of their honey
changes with the seasons. Talking to the owner a second time revealed details we
had missed. For example, young children have no phone to scan a QR code, which
would have made the visitor numbers too low.

Language was the biggest challenge in working across cultures, and we relied on
translation to understand each other clearly. Fortunately, the PBC students and
lecturers helped translate and explain the context, which kept the project
moving forward.

<!--
  For the team: add "team:" in the front matter above, e.g. team: ["Name A", "Name B"].
-->
