export type ChangeType = "New" | "Improved" | "Engineering"

export interface ChangelogItem {
  type: ChangeType
  title: string
  description: string
}

export interface Release {
  version: string
  date: string
  isLatest?: boolean
  headline: string
  summary: string
  changes: ChangelogItem[]
}

export const releases: Release[] = [
  {
    version: "v1.3.0",
    date: "October 28, 2026",
    isLatest: true,
    headline: "Interactive 2D Profile Inspection & Auth Refinements",
    summary:
      "Precision touch scrubbing on the 2D elevation chart, clearer SRTM orbital diagnostics, and a streamlined dark carbon sign-in flow.",
    changes: [
      {
        type: "New",
        title: "Interactive 2D Elevation Crosshair",
        description:
          "Touch and drag horizontally across the 2D elevation profile chart to inspect exact terrain altitude, Fresnel zone clearance, and intermediate distance at any point along your link.",
      },
      {
        type: "Improved",
        title: "Streamlined Google Sign-In Modal",
        description:
          "Redesigned authentication prompt featuring B2B dark carbon surfaces and clear daily free calculation quota indicators.",
      },
      {
        type: "Improved",
        title: "SRTM Coverage Limit Diagnostics",
        description:
          "Enhanced technical guidance when placing pins outside NASA SRTM orbital latitude boundaries (`+60° N` / `-56° S`).",
      },
      {
        type: "Engineering",
        title: "Multi-Environment Build Variants & CI/CD",
        description:
          "Configured isolated Android Product Flavors and refactored the automated deployment pipeline for stricter pre-release validation.",
      },
    ],
  },
  {
    version: "v1.2.0",
    date: "September 30, 2026",
    headline: "Smart RF Limits & Pro Telemetry",
    summary:
      "Realistic hardware distance boundaries and a redesigned Link Budget breakdown with ITU-R color coding.",
    changes: [
      {
        type: "New",
        title: "Smart RF Distance Boundaries",
        description:
          "Enforced realistic RF distance limits tailored per technology profile (`15 km` for Drones, `30 km` for WISP, and `50 km` for LoRa).",
      },
      {
        type: "Improved",
        title: "Pro Telemetry Link Budget Breakdown",
        description:
          "Redesigned Link Budget breakdown modal with crisp monospace typography and semantic ITU-R color coding for signal gains and losses.",
      },
      {
        type: "New",
        title: "Smart Hardware Alerts",
        description:
          "Instant technical guidance and feedback whenever a traced radio link exceeds hardware or profile capabilities.",
      },
    ],
  },
  {
    version: "v1.1.0",
    date: "August 29, 2026",
    headline: "Faster Workflows & Global IoT Support",
    summary:
      "1-tap frequency band selection, 915 MHz US ISM band support, and synchronized workspace preferences.",
    changes: [
      {
        type: "New",
        title: "1-Tap Frequency Grid",
        description:
          "Replaced legacy dropdowns with instant selection cards for `LoRa`, `Drones`, `WISP`, or `Custom` RF bands.",
      },
      {
        type: "New",
        title: "Global IoT 915 MHz Support",
        description:
          "Added dedicated `915 MHz` US ISM band support for international LoRa and IoT link planning.",
      },
      {
        type: "Improved",
        title: "Smarter Map Validation",
        description:
          "Added exact technical feedback on placed pinpoints and Above Ground Level (`AGL`) antenna heights to prevent configuration errors.",
      },
      {
        type: "Improved",
        title: "Unified Workspace Preferences",
        description:
          "Settings now auto-sync seamlessly with your active Map workspace.",
      },
      {
        type: "Improved",
        title: "Enterprise B2B Polish",
        description:
          "Faster Google authentication flow paired with a refined professional interface.",
      },
    ],
  },
  {
    version: "v1.0.0",
    date: "July 27, 2026",
    headline: "Official Launch of LinkSight",
    summary:
      "Initial production release on Google Play featuring the core topographic calculation engine and technical report management.",
    changes: [
      {
        type: "New",
        title: "Topographic RF Calculation Module",
        description:
          "Real-time point-to-point Line of Sight (LoS) and Fresnel zone clearance simulation powered by NASA SRTM elevation data.",
      },
      {
        type: "New",
        title: "Technical Report Management",
        description:
          "Generate, manage, and export PDF link viability reports directly from your Android device.",
      },
      {
        type: "New",
        title: "Interactive Map Workspace",
        description:
          "Place Transmitter (`TX`) and Receiver (`RX`) markers over terrain and satellite basemaps with customizable antenna parameters.",
      },
    ],
  },
]
