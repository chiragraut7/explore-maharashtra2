# Field notes worksheet

AdSense rejected the site for "low value content". The guides are generic summaries that anyone could write. The fastest way to add real value is to record what you actually saw, paid and learned when you visited.

Fill in a block below **only for places you have actually visited**. Short, specific, honest notes beat long generic ones. "The last 300 steps were slippery after rain; we took 1 h 40 min up" is worth more than a paragraph of praise.

## How it appears on the site

Each completed block becomes a **From our visit** section right after the guide's overview. The byline also shows "Visited March 2026". Nothing appears unless `visitedOn` is a real month (YYYY-MM).

```json
"fieldNotes": {
  "visitedOn": "2026-03",
  "summary": "One or two sentences: who went, how you got there, how long you stayed.",
  "observations": ["Specific thing you noticed", "Crowds / parking / food / water / signal", "..."],
  "tips": ["What you would do differently next time"],
  "costs": ["Parking: Rs 50 (March 2026)", "Entry: free", "Shared jeep from base: Rs 60 per person"]
}
```

Send me your answers in plain text in the chat and I will convert them to this format. You can also add the block yourself to the guide's file in `public/data/<category>/NN.json`.

## Questions to answer per place

1. When did you go (month and year)? Who with, and how did you travel there?
2. How long did the visit, climb or walk take?
3. What surprised you, or what was different from what other websites say?
4. Crowds, parking, toilets, food and water, mobile signal, safety?
5. What did you pay (entry, parking, transport, food)? Include the month.
6. What would you tell a friend to do differently?
7. Did you take photos you own? (List them; we can add them to the guide.)

## Priority guides

Start with these 20. They already have sources, or they are the most-searched places in their category. Skip any you have not visited, and add others you have.

| # | Guide | File | Visited? (YYYY-MM) |
|---|---|---|---|
| 1 | Sinhagad Fort | forts/sinhagad-fort | |
| 2 | Raigad Fort | forts/raigad-fort | |
| 3 | Pratapgad Fort | forts/pratapgad-fort | |
| 4 | Shivneri Fort | forts/shivneri-fort | |
| 5 | Rajmachi Fort | forts/rajmachi-fort | |
| 6 | Lohagad Fort | forts/lohagad-fort | |
| 7 | Alibaug Beach | beaches/alibaug-beach | |
| 8 | Harihareshwar Beach | beaches/harihareshwar-beach | |
| 9 | Kashid Beach | beaches/kashid-beach | |
| 10 | Ganpatipule Beach | beaches/ganpatipule-beach | |
| 11 | Tarkarli Beach | beaches/tarkarli-beach | |
| 12 | Mahabaleshwar | hills/mahabaleshwar | |
| 13 | Matheran | hills/matheran | |
| 14 | Lonavala | hills/lonavala | |
| 15 | Kaas Plateau | nature/kaas-plateau | |
| 16 | Lonar Lake | nature/lonar-lake | |
| 17 | Trimbakeshwar | religious/trimbakeshwar-jyotirlinga-temple | |
| 18 | Shirdi Sai Baba Temple | religious/shirdi-sai-baba-temple | |
| 19 | Siddhivinayak Temple, Mumbai | religious/siddhivinayak-temple | |
| 20 | Tamasha Folk Theatre | culture/tamasha-folk-theatre | |

After a guide has field notes, its "Prepared with ChatGPT assistance… not a firsthand visit report" note (step 3) can be rewritten truthfully.
