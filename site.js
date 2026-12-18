(() => {
  const config = window.SUNSET_CONFIG || {};
  const isConfigured = value => typeof value === 'string' && value.trim() !== '' && !/^\[.+\]$/.test(value.trim());
  const httpsUrl = value => {
    if (!isConfigured(value)) return null;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : null;
    } catch { return null; }
  };

  const githubUrl = value => {
    const url = httpsUrl(value);
    return url && new URL(url).hostname === 'github.com' ? url : null;
  };
  const webBetaUrl = httpsUrl(config.webBetaUrl);
  const repositoryCandidate = githubUrl(config.githubRepositoryUrl);
  const repositoryUrl = repositoryCandidate && new URL(repositoryCandidate).pathname.split('/').filter(Boolean).length >= 2
    ? repositoryCandidate : null;
  const releasesCandidate = githubUrl(config.macReleasesUrl);
  const releasesPath = releasesCandidate ? new URL(releasesCandidate).pathname.split('/').filter(Boolean) : [];
  const releasesUrl = releasesPath[2] === 'releases' ? releasesCandidate : null;
  const latestCandidate = githubUrl(config.latestReleaseUrl);
  const latestPath = latestCandidate ? new URL(latestCandidate).pathname.split('/').filter(Boolean) : [];
  const latestUrl = latestPath[2] === 'releases' ? latestCandidate : null;
  const downloadCandidate = githubUrl(config.macDownloadUrl);
  const downloadPath = downloadCandidate ? new URL(downloadCandidate).pathname.split('/').filter(Boolean) : [];
  const downloadUrl = downloadPath[2] === 'releases' && downloadPath[3] === 'download' ? downloadCandidate : null;
  const packageFormat = isConfigured(config.macPackageFormat) ? config.macPackageFormat.trim() : null;
  const compatibility = isConfigured(config.macCompatibility) ? config.macCompatibility.trim() : null;
  const signing = isConfigured(config.macSigningStatus) ? config.macSigningStatus.trim() : null;
  const notarization = isConfigured(config.macNotarizationStatus) ? config.macNotarizationStatus.trim() : null;

  // Keep the Mac download disabled until a real release, file, and artifact details are confirmed.
  const macDownloadReady = Boolean(releasesUrl && downloadUrl && packageFormat && compatibility);
  const destinations = {
    webBeta: webBetaUrl,
    mac: macDownloadReady ? downloadUrl : null,
    repo: repositoryUrl,
    releases: releasesUrl,
    latest: latestUrl
  };

  document.querySelectorAll('[data-link]').forEach(link => {
    const destination = destinations[link.dataset.link];
    if (destination) {
      link.href = destination;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.removeAttribute('aria-disabled');
      link.classList.remove('button-unavailable', 'link-unavailable');
      if (link.dataset.link === 'webBeta') link.textContent = 'Open Web Beta ↗';
      if (link.dataset.link === 'mac') link.textContent = 'Download for Mac ↗';
    } else {
      link.removeAttribute('href');
      link.removeAttribute('target');
      link.removeAttribute('rel');
      link.setAttribute('aria-disabled', 'true');
      link.classList.add('button-unavailable', 'link-unavailable');
    }
  });

  const webStatus = document.querySelector('[data-web-status]');
  if (webStatus && webBetaUrl) webStatus.textContent = 'Web v7 is live. Opens in your browser; this is separate from an App Store release.';
  const macStatus = document.querySelector('[data-mac-status]');
  if (macStatus && macDownloadReady) macStatus.textContent = `Release and download verified. ${packageFormat} · ${compatibility}`;
  else if (macStatus && releasesUrl) macStatus.textContent = 'GitHub Releases link is configured. Download stays unavailable until a release file, format, and macOS compatibility are confirmed.';

  const releaseDetails = [];
  if (packageFormat) releaseDetails.push(`Format: ${packageFormat}.`);
  if (compatibility) releaseDetails.push(`macOS compatibility: ${compatibility}.`);
  releaseDetails.push(signing ? `Code signing: ${signing}.` : 'Code signing: not confirmed.');
  releaseDetails.push(notarization ? `Notarization: ${notarization}.` : 'Notarization: not confirmed.');
  document.querySelectorAll('[data-release-status]').forEach(el => {
    el.textContent = releaseDetails.join(' ');
  });

  document.querySelectorAll('.github-link[data-link]').forEach(link => {
    if (!destinations[link.dataset.link]) link.setAttribute('aria-label', `${link.querySelector('b').textContent}: link not configured`);
  });
})();
