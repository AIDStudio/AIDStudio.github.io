# AID Games Engine — GitHub Pages website

## Publish on GitHub Pages
1. Create a GitHub repository for the website.
2. Upload the contents of this folder to the repository root (not the enclosing ZIP).
3. Put the release APK at exactly `apk/AIDEngine.apk`.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

The download buttons point to the relative path `apk/AIDEngine.apk`. No code changes are needed when replacing the APK, as long as the filename stays the same.

## Files
- `index.html` — website content
- `styles.css` — responsive dark theme
- `script.js` — HU/EN language switch
- `assets/icon.png` — application icon extracted from the AID Games Engine project
- `apk/` — put `AIDEngine.apk` here

## Important
The APK is not included in this website package. Add your own tested release build as `apk/AIDEngine.apk` before publishing. The site does not display a hard-coded app version, so it will not become stale when you release a new APK.

Mobile layout remains in its phone composition on small touch devices even when the browser is zoomed out. Pinch zoom is intentionally not disabled for accessibility.
