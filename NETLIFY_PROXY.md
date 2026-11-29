# VClean Netlify proxy deployment

Netlify must deploy this repository's updated `netlify.toml`. It serves an
empty `netlify-proxy` directory and rewrites **all** paths to the published
Lovable site with status **200**, preserving the address-bar domain. HTML,
assets, and quote POST requests must all use the same published version.

## Activate

1. If this Netlify project is connected to this repository, deploy the latest
   commit from its production branch using Netlify's **Deploys → Trigger deploy**.
2. If it is not connected, connect this repository and branch in Netlify's
   build settings first. A manual upload of the app's old `dist` directory
   will not apply this repository configuration.
3. Remove any conflicting framework, build-command, publish-directory or
   base-directory overrides. The repository configuration uses
   `mkdir -p netlify-proxy` and publishes `netlify-proxy`; no app build or
   Netlify server function is needed.
4. Keep `vcleansolutions.co.uk` assigned to the existing Netlify project.
   No DNS change or Cloud private-key copy is required.

## Verify after deployment

- Open `https://vcleansolutions.co.uk/` and confirm images and navigation load.
- Submit the account-free quote form with clearly labelled test details.
- Confirm “Your enquiry is saved” and its `VC-…` reference, while the address
  remains `vcleansolutions.co.uk`.
- Find that same reference in the administrator dashboard and Google Sheet.
- Verify the quote request goes to the custom domain's `/_serverFn/…` path,
  not a separately built Netlify function or a cross-origin browser request.
- Keep CSRF and administrator authorization enabled. If the proxy returns an
  error, inspect the response and hosting logs rather than disabling security.

## Current verification

Before deployment, the custom-domain site loaded but quote submission failed
because its separate Netlify runtime had no private Cloud connection settings.
The published Lovable destination successfully saved test enquiry **VC-1004**
to Cloud and Google Sheets on 2026-11-29. This clearly labelled test remains
in both destinations. Live custom-domain submission is not yet verified:
Netlify deployment access was unavailable in this session.