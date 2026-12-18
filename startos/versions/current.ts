import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.2:2',
  releaseNotes: {
    en_US:
      'Adds Set Primary URL, which chooses the address Seerr puts in the links in its notifications and emails, and the one Open UI opens. Once you’ve run it, Seerr’s Application URL setting follows the chosen address.',
    es_ES:
      'Añade Establecer URL principal, que elige la dirección que Seerr pone en los enlaces de sus avisos y correos, y la que abre Abrir UI. Una vez ejecutada, el ajuste URL de la aplicación de Seerr sigue la dirección elegida.',
    de_DE:
      'Neu ist „Primäre URL festlegen“: Damit wählst du die Adresse, die Seerr in den Links seiner Benachrichtigungen und E-Mails verwendet und die „UI öffnen“ aufruft. Sobald du „Primäre URL festlegen“ ausgeführt hast, folgt Seerrs Einstellung „Anwendung URL“ der gewählten Adresse.',
    pl_PL:
      'Dodaje akcję „Ustaw główny URL”, która wybiera adres używany przez Seerr w linkach w powiadomieniach i e-mailach oraz otwierany przez „Otwórz UI”. Po jej uruchomieniu ustawienie „URL aplikacji” w Seerr podąża za wybranym adresem.',
    fr_FR:
      'Ajoute « Définir l’URL principale », qui choisit l’adresse que Seerr met dans les liens de ses notifications et e-mails, et celle qu’ouvre « Ouvrir UI ». Une fois l’action exécutée, le réglage « URL de l’application » de Seerr suit l’adresse choisie.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
