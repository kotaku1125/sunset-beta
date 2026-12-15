# sunset. Beta 1

A small sunset and return-planning companion for iPhone browsers and Mac. The iPhone edition is distributed as a Web Beta that can be added to the Home Screen from Safari. The Mac edition is distributed from GitHub Releases.

## Try the Web Beta

After GitHub Pages is enabled, open `https://<owner>.github.io/<repository>/app/` on iPhone in Safari. Tap **Share → Add to Home Screen**. This is not an App Store release. The web app needs HTTPS for geolocation and browser notifications.

## Mac Beta 1

Release asset: `SUNSET-Mac-Beta-1.zip` (also staged in `downloads/` for the first release).

- Version/build: 1.0 (1)
- Minimum macOS: 27.2.1
- Architecture: arm64
- Code signature: ad hoc linker signature; no Developer ID signature
- Notarization: not notarized

The app is a beta. It may be blocked or warn at first launch because it has no Developer ID signature and has not been notarized. No Gatekeeper bypass instruction is provided here. A future public distribution should use Developer ID signing and notarization.

## Configure links

Edit `config.js` after the repository exists. Replace `[WEB_BETA_URL]`, `[GITHUB_REPOSITORY_URL]`, `[MAC_GITHUB_RELEASES_URL]`, `[LATEST_RELEASE_URL]`, and `[MAC_DOWNLOAD_URL]` with confirmed HTTPS destinations. Set the remaining Mac detail values to the verified release facts already recorded above. The site keeps links disabled when URLs remain placeholders.

## GitHub Pages

1. Push this directory's contents to the repository's default branch.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select the default branch and `/(root)`, and save.
4. Once Pages publishes, set `webBetaUrl` in `config.js` to the site's `/app/` URL and push the update.
5. Verify the site and app on iPhone Safari, tablet, and desktop.

The landing page is plain HTML/CSS/JavaScript and needs no build step. For local preview, run `python3 -m http.server 8000` from this directory.

## Updating

For website changes, edit the corresponding files, commit, and push to the Pages branch. For a new Mac beta, build and verify the app, create a GitHub Release with a new version tag, attach the ZIP, and update release URLs and facts in `config.js`.
