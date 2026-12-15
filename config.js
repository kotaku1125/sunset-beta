/* Replace with confirmed HTTPS URLs before deployment. */
window.SUNSET_CONFIG = {
  webBetaUrl: "[WEB_BETA_URL]",
  githubRepositoryUrl: "[GITHUB_REPOSITORY_URL]",
  macReleasesUrl: "[MAC_GITHUB_RELEASES_URL]",
  latestReleaseUrl: "[LATEST_RELEASE_URL]",
  macDownloadUrl: "[MAC_DOWNLOAD_URL]",
  macPackageFormat: "ZIP",
  macCompatibility: "macOS 27.2.1 or later (arm64)",
  macSigningStatus: "Ad hoc signed; no Developer ID signature",
  macNotarizationStatus: "Not notarized"
};
