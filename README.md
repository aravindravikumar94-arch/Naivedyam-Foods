# Naivedyam-Foods
Industrial Kitchen | Food Trucks | Restaurants

## Publish on GitHub Pages

This is a static site. No dependencies to install, build step, server, tokens or secrets are needed.

1. Extract the archive. Upload its contents including index.html, assets/ and vendor/ to [main at the repository root](https://github.com/aravindravikumar94-arch/Naivedyam-Foods/upload/main). Do not upload the ZIP or an enclosing folder. Commit the changes.
2. In [Settings → Pages](https://github.com/aravindravikumar94-arch/Naivedyam-Foods/settings/pages), select **Deploy from a branch**, **main**, **/ (root)** and save.
3. Check the Pages deployment in Actions. After success open https://aravindravikumar94-arch.github.io/Naivedyam-Foods/ and test the menu PDF and a WhatsApp draft. New commits to main update the site.

## Maintenance

Serve locally with `python3 -m http.server 8080` and open http://localhost:8080/. The site uses relative paths for project hosting. Update the 404 link if you rename the repository.

- index.html contains the sections, public contacts and navigation.
- style.css contains responsive styles. app.js manages dish prices, images, truck stations, service forms and WhatsApp recipients. WhatsApp opens a draft. The visitor must press Send. There is no database.
- body.js adds a Three.js depth effect to the front image where WebGL2 is supported. The three truck views are AI visualisations. The gallery offers retouched and original photographs.
- assets/ holds the media, menu PDF and font licences. vendor/ contains Three.js modules and licence.
