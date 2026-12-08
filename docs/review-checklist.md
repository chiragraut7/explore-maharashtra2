# Guide review checklist

A guide may show **"Reviewed by Chirag Gajanan Raut"** only after you have actually done the steps below for that guide. A review that didn't happen is worse for AdSense, and for readers, than no review label at all.

Allow about 20–30 minutes per guide.

1. **Read the whole guide** on the site as a visitor would. Note anything vague, repeated, or that reads like a brochure ("a must-visit paradise").
2. **Check each fact against a source.** Location, district, height, history, dates and distances. Open the guide's listed sources, or find one (government, ASI, MTDC, Forest Department, Wikipedia as a starting point). Fix or delete anything you can't confirm.
3. **Check practical details.** Routes, nearest station or bus stand, timings and fees. Anything you couldn't confirm stays labelled as unconfirmed.
4. **Cut generic text.** Delete sentences that would fit any place ("perfect for nature lovers"). Shorter and specific is better.
5. **Add one thing only you can add.** A local tip, a better route, a common mistake, a comparison with a nearby place. If you visited, fill in the field-notes worksheet instead ([field-notes-worksheet.md](field-notes-worksheet.md)).
6. **Record the review:**

   ```
   node scripts/mark-reviewed.cjs forts/sinhagad-fort
   ```

   This adds "Reviewed by … on <today>" to the guide's byline and research note. It also removes only the words "or a completed human editorial review" from that guide's note. The "ChatGPT assistance" and "not a firsthand visit report" wording stays until there are real field notes.

You can also tell Claude which guides you reviewed and on what date, and the edits will be made for you.

Start with the 11 guides that already have sources: Sinhagad, Raigad, Pratapgad, Shivneri, Alibaug, Harihareshwar, Mahabaleshwar, Matheran, Kaas Plateau, Trimbakeshwar, Tamasha.

## Thin guides hidden from search (needs expansion)

These 14 guides were under ~460 words. They still appear on the site, but they carry `"needsExpansion": true`, which adds `noindex` and keeps them out of the sitemap. Once a guide has been expanded with checked, specific information (not padding), delete that line from its file:

Warli art (culture/16), Palkhi (culture/12), Lavani (culture/08), Bail Pola (culture/00), Bhimashankar Temple (religious/10), Shirdi (religious/01), Balaji Temple Nerul (religious/39), Bordi Beach (beaches/07), Arnala Beach (beaches/06), Igatpuri (hills/07), Phansad (nature/12), Anjaneri Fort (forts/24), Rajgad Fort (forts/02), Ajinkyatara Fort (forts/21).

Shirdi, Rajgad, Palkhi and Warli are high-interest topics, so they are worth expanding first.
