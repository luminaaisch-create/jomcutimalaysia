JOM CUTI WEBSITE — HOW TO EDIT THIS SITE
==========================================

Everything you need to change is in ONE file:

    js/content.js

Open it with any text editor (Notepad, TextEdit, VS Code, etc.)
and follow the comments inside. You can change:

  ✓ Text — headlines, descriptions, prices, everything you read
  ✓ Photos — add real photos for each destination
  ✓ Advertisement — turn a promo banner on/off, or edit its text
  ✓ Contact info — your WhatsApp number and email

You do NOT need to touch index.html, css/style.css, or js/main.js
for any of the above. Those are the "engine" — content.js is the
"steering wheel."


ADDING PHOTOS
--------------
1. Put your destination photos in: images/destinations/
2. Put an advertisement photo (if any) in: images/ads/
3. See the README.txt inside each of those folders for exact
   file names to use.

If a photo is missing, that spot just shows a colored icon
instead — the site never looks broken while you're still
collecting photos.


ADDING AN ADVERTISEMENT
-------------------------
Open js/content.js, find the "advertisement" section near the
top, and edit:

  - enabled: true or false (true = shown, false = hidden)
  - headline / text — your promo message
  - buttonText / buttonLink — what the button says and where
    it goes when clicked
  - image — the file name of your ad photo (optional)


PREVIEWING YOUR CHANGES
-------------------------
Just open index.html in your web browser (double-click it) to
see your site. Refresh the page after saving any changes.


PUBLISHING (GOING LIVE)
-------------------------
Keep ALL these files and folders together exactly as they are:

    index.html
    css/
    js/
    images/

Then upload the whole folder to Netlify, Vercel, or any web
host that supports static sites. Don't rename or move any of
the files — the site links them together by these exact names.


NEED TO ADD OR REMOVE A DESTINATION?
--------------------------------------
In js/content.js, find the "destinations" list. Copy one whole
{ ... } block, paste it as a new entry, and edit its details.
The website automatically builds the destination cards, the map
buttons, and the booking form dropdown from this same list — so
you only ever add it in one place.
