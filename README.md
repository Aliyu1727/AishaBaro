# 100 Days of Purposeful Leadership

A single-page landing page for Aisha Hussain Baro (Alpha), Vice President of ADUSTECH SUG.

## Open the page

Open `index.html` in a modern browser. Tailwind's browser CDN and Google Fonts are loaded online, so an internet connection is needed for those two resources. The page's own responsive layout and form interactions are in plain CSS and JavaScript.

## Customize the page

- **Colors and layout:** Edit the palette near the top of `style.css`. The Tailwind color names are also listed in the small configuration block in `index.html`.
- **Initiatives, gallery tiles and priorities:** Edit the clearly labelled arrays near the top of `js/main.js`.
- **Portrait:** The hero uses `assets/images/Aisha.jpeg`. Replace that file or change the image path and alt text in `index.html` to use another portrait.
- **Gallery photos:** The five gallery tiles already use the matching files in `assets/images/` (for example, `Engagement_with_university_leaders.jpeg`). Their paths and captions are listed together in the `galleryItems` array in `js/main.js`; change a `photo` path there to replace an image.
- **Social links:** Replace the `#` links in the footer in `index.html` with the official profile URLs.
- **Text and form options:** Edit the headings and labels in `index.html`. The feedback categories and study levels are ordinary HTML options.

## Feedback form and privacy

The form checks required fields in the browser, tracks text length, only displays contact information when follow-up is requested, and does not include a matriculation number field. It submits to Netlify Forms under the name `student-feedback`; submissions appear in the Netlify dashboard for the site.

The HTML includes the Netlify form-detection attribute and a spam honeypot. Deploy this updated site to Netlify so its build can detect the form before submissions will be collected. If form detection is disabled for the site, enable it in Netlify's site settings first. The JavaScript sends URL-encoded form fields to the same site. Do not add private credentials to browser JavaScript. Update the privacy notice to describe how feedback is stored and who can access it.

## Project files

```text
index.html       Page sections and editable copy
style.css        Responsive styling and university color palette
js/main.js       Initiative, gallery and priority content; interactions and form behavior
assets/images/   Add the real portrait and event photos here
```

There is no build step or package installation. Tailwind utility classes are available through the CDN; the separate stylesheet contains the page's named component styles so a beginner can find and adjust them easily.
