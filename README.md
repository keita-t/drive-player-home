# DrivePlayer legal information

Public legal documents for dPlayer (DrivePlayer), published on GitHub Pages.

- [Privacy Policy (English)](https://keita-t.github.io/drive-player-legal/privacy-policy/)
- [Terms of Service (English)](https://keita-t.github.io/drive-player-legal/terms-of-service/)
- [プライバシーポリシー（日本語）](https://keita-t.github.io/drive-player-legal/ja/privacy-policy/)
- [利用規約（日本語）](https://keita-t.github.io/drive-player-legal/ja/terms-of-service/)

## Maintenance

The site publishes static HTML from the root of the main branch. The document bodies mirror the English and Japanese texts under `legal/privacy-policy/` and `legal/terms-of-service/` in the Android app project. When those texts change, update the corresponding HTML pages here with the same wording.

## Microsoft publisher domain

The Microsoft publisher domain verification file is maintained in [`.well-known/microsoft-identity-association.json`](.well-known/microsoft-identity-association.json) and is available on the [project site](https://keita-t.github.io/drive-player-legal/.well-known/microsoft-identity-association.json).

Microsoft Entra requires the file at `https://keita-t.github.io/.well-known/microsoft-identity-association.json` when verifying `keita-t.github.io`. Serving that URL requires a [user-level GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). See [Microsoft's publisher domain configuration instructions](https://learn.microsoft.com/en-us/entra/identity-platform/howto-configure-publisher-domain).
