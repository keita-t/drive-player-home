# DrivePlayer legal information

Public legal documents for dPlayer (DrivePlayer), published on GitHub Pages.

- [Privacy Policy (English)](https://keita-t.github.io/drive-player-legal/privacy-policy/)
- [Terms of Service (English)](https://keita-t.github.io/drive-player-legal/terms-of-service/)
- [プライバシーポリシー（日本語）](https://keita-t.github.io/drive-player-legal/ja/privacy-policy/)
- [利用規約（日本語）](https://keita-t.github.io/drive-player-legal/ja/terms-of-service/)

## Maintenance

The site publishes static HTML from the root of the main branch. The document bodies mirror the English and Japanese texts under `legal/privacy-policy/` and `legal/terms-of-service/` in the Android app project. When those texts change, update the corresponding HTML pages here with the same wording.

## Microsoft publisher domain

The Microsoft publisher domain verification file is maintained in [`.well-known/microsoft-identity-association.json`](.well-known/microsoft-identity-association.json).
Microsoft requires it at the domain root, so the [root Pages repository](https://github.com/keita-t/keita-t.github.io) publishes this file at [the verification URL](https://keita-t.github.io/.well-known/microsoft-identity-association.json).

After editing the association file, run the [Publish Microsoft domain verification workflow](https://github.com/keita-t/keita-t.github.io/actions/workflows/publish-verification.yml) in the root Pages repository to deploy the updated file.
