import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.2:1',
  releaseNotes: {
    en_US:
      'Fixes Seerr not starting while connected to current Radarr or Sonarr, and Connect Radarr and Sonarr failing with them. Requires Radarr 6.4.4.10685:6 or later and Sonarr 4.0.20.3014:7 or later.',
    es_ES:
      'Corrige que Seerr no arranque mientras está conectado a las versiones actuales de Radarr o Sonarr, y que «Conectar Radarr y Sonarr» falle con ellas. Requiere Radarr 6.4.4.10685:6 o posterior y Sonarr 4.0.20.3014:7 o posterior.',
    de_DE:
      'Behebt, dass Seerr nicht startet, solange es mit aktuellen Versionen von Radarr oder Sonarr verbunden ist, und dass „Radarr und Sonarr verbinden“ mit ihnen fehlschlägt. Erfordert Radarr 6.4.4.10685:6 oder neuer und Sonarr 4.0.20.3014:7 oder neuer.',
    pl_PL:
      'Naprawia błąd, przez który Seerr nie uruchamiał się, gdy był połączony z aktualnymi wersjami Radarr lub Sonarr, oraz niepowodzenie akcji „Połącz Radarr i Sonarr” z tymi wersjami. Wymaga Radarr 6.4.4.10685:6 lub nowszego oraz Sonarr 4.0.20.3014:7 lub nowszego.',
    fr_FR:
      'Corrige Seerr qui ne démarrait pas lorsqu’il était connecté aux versions actuelles de Radarr ou Sonarr, ainsi que l’action « Connecter Radarr et Sonarr » qui échouait avec ces versions. Nécessite Radarr 6.4.4.10685:6 ou une version ultérieure et Sonarr 4.0.20.3014:7 ou une version ultérieure.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
