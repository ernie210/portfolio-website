/**
 * Add media here after copying it into assets/projects/<project>/.
 * Paths below are relative to site/ (not to this JavaScript file).
 *
 * Image example:
 * { type: 'image', src: 'assets/projects/cv-path/robot.webp',
 *   alt: 'JetRacer on the test track', caption: 'Testing obstacle detection.' }
 *
 * Video example (MP4 with H.264 video is a practical choice):
 * { type: 'video', src: 'assets/projects/rpg/gameplay.mp4',
 *   poster: 'assets/projects/rpg/gameplay-cover.webp',
 *   caption: 'Combat and exploration gameplay.',
 *   tracks: [{ src: 'assets/projects/rpg/captions.vtt', label: 'English', srclang: 'en' }] }
 *
 * Use captions for spoken video. Omit tracks for a silent gameplay recording.
 * The video has controls and never autoplays. Empty arrays show no media player.
 */
window.portfolioMedia = {
  llnl: [
    { type: 'video', src: 'assets/projects/llnl/lattice-inspection.mp4', poster: 'assets/projects/llnl/lattice-inspection.webp', caption: 'Moving through TIFF scan slices of the lattice with highlighted defect detections.' },
    { type: 'image', src: 'assets/projects/llnl/lattice.webp', alt: 'Registered lattice with colored junction and strut findings and a classification legend.', caption: 'Inspection output: registered lattice and classified defect findings.' },
    { type: 'image', src: 'assets/projects/llnl/team.webp', alt: 'Three team members presenting the Agentic Atoms lattice inspection poster at LLNL.', caption: 'Team Agentic Atoms presenting our work at the Data Science Challenge.' },
    { type: 'image', src: 'assets/projects/llnl/poster.webp', alt: 'Automating Lattice Inspection: Agentic Analysis of X-Ray CT Data research poster.', caption: 'Our research poster: workflow, geometric checks, results, and validation.' },
    { type: 'image', src: 'assets/projects/llnl/workspace.webp', alt: 'A laptop displaying Python inspection code beside the interactive lattice visualization.', caption: 'The development workspace and interactive 3D inspection view.' },
  ],
  'cv-path': [
    { type: 'video', src: 'assets/projects/cv-path/jetracer-demo-1.mp4', poster: 'assets/projects/cv-path/jetracer-demo-1.webp', caption: 'JetRacer demonstration: a close-up view of the robot navigating the marked course.' },
    { type: 'video', src: 'assets/projects/cv-path/jetracer-demo-2.mp4', poster: 'assets/projects/cv-path/jetracer-demo-2.webp', caption: 'JetRacer demonstration: a wider view of the course and the robot in motion.' },
    { type: 'image', src: 'assets/projects/cv-path/presentation.webp', alt: 'Student researchers beside a Smart Robotics poster with a small autonomous robot.', caption: 'Presenting our computer vision and autonomous robotics research.' },
    // Add more robot photos or video entries here as they become available.
  ],
  sure: [
    { type: 'image', src: 'assets/projects/sure/poster-overview.webp', alt: 'GPU Parallelization research poster showing objectives, methodology, and benchmark charts.', caption: 'Team overview poster: GPU parallelization and performance evaluation.' },
    { type: 'image', src: 'assets/projects/sure/poster-sparsity.webp', alt: 'Matrix Sparsity Impact on Execution Speed of Arithmetic Operations poster by Ernesto Gutierrez and Aaron Navarro.', caption: 'Matrix sparsity research, with Aaron Navarro.' },
  ],
  rpg: [
    { type: 'image', src: 'assets/projects/rpg/main-menu.png', alt: 'Reconstruction main menu with New World, Load World, Settings, and Exit Game options.', caption: 'Main menu and selection highlight. The Load World option is still in development.' },
    { type: 'image', src: 'assets/projects/rpg/settings-keybinds.png', alt: 'Settings and keybindings screen with movement, jump, and attack bindings and keyboard navigation instructions.', caption: 'Settings screen: select an action and capture a new keyboard or mouse binding, then save it between sessions.' },
    { type: 'image', src: 'assets/projects/rpg/game-screen.png', alt: 'Player character in a generated pixel-art world with a health bar and New World label.', caption: 'Game screen: world rendering, player character, and the health HUD.' },
    { type: 'video', src: 'assets/projects/rpg/exploration-combat.mp4', poster: 'assets/projects/rpg/exploration-combat.webp', caption: 'Exploration and real-time combat, with enemy encounters and a live health display.' },
    { type: 'video', src: 'assets/projects/rpg/combat-collecting.mp4', poster: 'assets/projects/rpg/combat-collecting.webp', caption: 'Sword combat and coin collection while navigating enemies and obstacles.' },
    { type: 'video', src: 'assets/projects/rpg/sword-animation.mp4', poster: 'assets/projects/rpg/sword-animation.webp', caption: 'A close-up of the player character’s sword attack animation.' },
    { type: 'image', src: 'assets/projects/rpg/village-exploration.webp', alt: 'Sword-wielding player beside a village fountain, with health and coin counters.', caption: 'Village exploration and the health and coin interface.' },
    { type: 'image', src: 'assets/projects/rpg/villager-interaction.webp', alt: 'Player approaches a villager and a Press E to talk prompt appears.', caption: 'Proximity-based interaction prompts let the player talk to villagers.' },
    { type: 'image', src: 'assets/projects/rpg/villager-dialogue.webp', alt: 'A dialogue box identifies the Villager and reads Hello traveler.', caption: 'The dialogue interface identifies the speaker and displays their conversation.' },
  ],
};
