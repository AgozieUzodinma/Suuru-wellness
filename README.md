# Suuru Wellness demo website

Five static pages, one stylesheet (`styles.css`), one script (`site.js`). There is no build step: open `index.html` or upload the files to any host.

- **Every file sits in one folder, with no subfolders.** Upload them all together and the photos and fonts will load.
- **Colours and spacing** are the variables at the top of `styles.css`.
- **Header, demo label and footer** are repeated in each page. When porting to a framework, move them into one shared layout.
- **The enquiry form and WhatsApp buttons** are placeholders handled in `site.js`. Nothing is sent or saved. Links such as `contact.html?for=food#enquiry` preselect the service.
- **Placeholders to replace:** founder story, practitioner profiles and qualifications, testimonial, prices, session lengths and group sizes, opening hours, address, map, phone, email, and the four FAQ answers marked as placeholders.
- **Opening hours** appear on Home and Contact. In each bar, `--a` is the opening hour and `--b` the closing hour on a 24-hour clock, between 8 and 20.
- **Wording:** the copy makes no medical claims and promises no results. It says the studio doesn't diagnose or treat illness. Have a qualified person check health, privacy and emergency wording before a real business uses it.
- **Before going live**, change `og:image` in each page to a full web address, because social sites ignore relative ones. Also remove the `noindex` line, which keeps this demo out of search results.
- **Photos** are free stock from Pexels and don't show Suuru staff, clients or rooms, so keep the notes that say so: `portrait.jpg` 7353060, `talking.jpg` 5699424, `listening.jpg` 5699422, `food.jpg` 4261996, `movement.jpg` 8436427, `breath.jpg` 6974786, `room-chair.jpg` 30561044, `plant-room.jpg` 16269026, `consultation.jpg` 7579831 (cropped)
- Instrument Serif and Inter are included under the SIL Open Font License (`FONT-LICENSE.txt`). `inter-naira.woff2` holds only the ₦ sign.

Demo concept by Em & A Studios. Suuru Wellness is fictional.
