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
    // Add your gameplay video and real screenshots here. No public repo needed.
  ],
};
