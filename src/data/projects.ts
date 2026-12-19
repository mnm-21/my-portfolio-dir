/**
 * Project data and types.
 */
export interface ProjectLink {
  label: string;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  kind?: "primary" | "secondary";
}

export interface Project {
  id: string;
  cardNumber: number;
  title: string;
  shortTitle: string;
  category: string;
  tags: string[];
  summary: string;
  media: {
    type: "image" | "video" | "abstract";
    src?: string;
    alt: string;
  };
  links: ProjectLink[];
  detail: {
    overview: string[];
    sections: Array<{
      title: string;
      paragraphs?: string[];
      bullets?: string[];
    }>;
    future?: string[];
    stack: string[];
    publication?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: "humanoid-robotics-manufacturing",
    cardNumber: 13,
    title: "Humanoid Robotics for Manufacturing",
    shortTitle: "Humanoid Robotics for Manufacturing",
    category: "Humanoid Robotics",
    tags: ["Unitree G1", "Manufacturing", "Agentic Robotics", "MuJoCo Warp", "Manipulation"],
    summary: "A Nissan-sponsored CMU MRSD capstone developing an agentic robotics pipeline for humanoid parts kitting without teleoperation data. The complete simulated task runs without video training, using the team's autonomy pipeline.",
    media: {
      type: "video",
      src: "/assets/video/humanoid_manufacturing.mp4",
      alt: "Unitree G1 transferring a part between racks in simulation",
    },
    links: [
      { label: "Details", href: "/projects/humanoid-robotics-manufacturing", kind: "primary" },
      { label: "R2R YouTube", href: "https://www.youtube.com/@R2RCMU", external: true },
    ],
    detail: {
      overview: [
        "This Nissan-sponsored Carnegie Mellon MRSD capstone explores how humanoid robots can learn and perform manufacturing tasks. The team is developing parts kitting workflows on a Unitree G1, including transferring parts between racks in a factory-inspired environment.",
        "The goal is to perform the task without collecting teleoperation data. In simulation, the complete workflow has been performed without video training, using agentic robotics and the team's autonomy pipeline. The video shows the Unitree G1 transferring a part between racks in simulation.",
      ],
      sections: [
        { title: "Agentic Robotics Pipeline", paragraphs: ["The pipeline uses agentic robotics to generate and reuse task-specific robot skills, connecting perception, navigation, manipulation, and task verification into an end-to-end parts kitting workflow. The simulated task does not use teleoperation data or video training."] },
        { title: "Simulation and Hardware", paragraphs: ["Rack transfers are being evaluated in MuJoCo Warp simulation, while the physical Unitree G1 is being tested in a setup that replicates the Nissan factory. The system brings together whole-body control, perception, navigation, manipulation, and verification for the kitting workflow."] },
      ],
      stack: ["Unitree G1", "NVIDIA SONIC", "MuJoCo Warp", "Agentic Robotics", "Perception", "Navigation", "Manipulation"],
    },
  },
  {
    id: "proprioceptive-peg-insertion",
    cardNumber: 12,
    title: "Blind Proprioceptive Peg Insertion",
    shortTitle: "Proprioceptive Peg Insertion",
    category: "Robot Autonomy",
    tags: ["Proprioception", "Manipulation", "PPO", "MuJoCo", "Franka Panda", "Sim-to-Real"],
    summary: "A CMU Robot Autonomy team project investigating blind peg insertion with a Franka Panda. Contact-based localization and a residual reinforcement learning policy use joint sensing to find and insert a peg without a camera or wrist force-torque sensor.",
    media: {
      type: "video",
      src: "https://www.youtube.com/watch?v=goadGOkuW4I",
      alt: "Proprioceptive peg insertion project demonstration",
    },
    links: [
      { label: "Details", href: "/projects/proprioceptive-peg-insertion", kind: "primary" },
      { label: "GitHub", href: "https://github.com/rborah-cmu/team-kilo-blind-insertion", external: true },
      { label: "Demo Video", href: "https://www.youtube.com/watch?v=goadGOkuW4I", external: true },
    ],
    detail: {
      overview: [
        "Autonomous assembly often relies on cameras, external sensors, and precisely positioned fixtures. This project asks a Franka Panda to locate a randomly placed fixture within a known workspace and insert a peg with 0.4 mm nominal diameter clearance using joint sensing and contact feedback.",
        "Team Kilo combines contact-based localization with a reinforcement learning insertion policy, trained in MuJoCo and successfully deployed on the real robot.",
      ],
      sections: [
        { title: "Snake-Based Localization", paragraphs: ["The robot sweeps the workspace in a snake pattern until the peg contacts the fixture. It then probes the fixture's faces, fits its position and orientation from contact points and estimated forces, and searches for the hole. This provides an estimated starting point for insertion without external sensing."] },
        { title: "Residual Reinforcement Learning", paragraphs: ["A PPO policy receives a history of proprioceptive observations and outputs bounded Cartesian corrections to a scripted spiral insertion controller. During training, an asymmetric critic receives additional simulator state, while the deployed actor uses only its available observation history."] },
        { title: "Simulation Results", paragraphs: ["On 50 paired unseen simulation starts, both the scripted baseline and the learned residual completed 50 insertions. Mean insertion time fell from 16.40 to 14.09 seconds, a 14.1% improvement. The result demonstrates faster simulated insertion; it does not establish improved force behavior or real-world reliability."] },
        { title: "Real-Robot Deployment", paragraphs: ["The team exported the trained actor and deployed it through a FrankaPy pipeline with calibration, contact sensing, and impedance control. The learned policy successfully inserted the peg on the real Franka robot."] },
      ],
      stack: ["Franka Panda", "MuJoCo", "PPO", "PyTorch", "FrankaPy", "Python"],
    },
  },
  {
    id: "f1tenth-autonomous-driving",
    cardNumber: 11,
    title: "F1TENTH Autonomous Driving: Planning and Control",
    shortTitle: "F1TENTH Autonomous Driving",
    category: "Autonomous Robotics",
    tags: ["F1TENTH", "ROS 2", "LiDAR", "Pure Pursuit", "RRT", "Motion Planning"],
    summary: "Autonomous navigation for an F1TENTH race car using waypoint tracking, LiDAR-based obstacle avoidance, and sampling-based motion planning, developed in simulation and demonstrated on hardware as part of CMU Robot Mobility.",
    media: {
      type: "image",
      src: "/assets/img/f1tenth_real.jpg",
      alt: "Physical F1TENTH car with LiDAR and onboard computer",
    },
    links: [
      { label: "Details", href: "/projects/f1tenth-autonomous-driving", kind: "primary" },
      { label: "Waypoint Following", href: "https://youtu.be/WsA8X2y0ipg", external: true },
      { label: "Obstacle Avoidance", href: "https://youtu.be/aoe1_atC17c", external: true },
      { label: "Simulation", href: "https://youtu.be/H3QJArm_xdg", external: true },
    ],
    detail: {
      overview: [
        "This CMU Robot Mobility project explores autonomous navigation on an F1TENTH car, from reactive LiDAR obstacle avoidance to waypoint tracking and sampling-based local planning. Individual simulation work was complemented by team demonstrations on the physical car.",
      ],
      sections: [
        { title: "Waypoint Tracking", paragraphs: ["A Pure Pursuit controller follows a sequence of waypoints by selecting a lookahead target and computing steering commands in the vehicle frame. RViz visualizes the route and the selected target; on hardware, a provided particle filter supplies the car's pose." ] },
        { title: "Planning and Obstacle Avoidance", paragraphs: ["A rapidly exploring random tree (RRT) planner uses LiDAR observations to plan local paths around obstacles, with Pure Pursuit used to track the resulting path. The work also explored reactive Follow the Gap navigation in simulation and on the team's physical car." ] },
        { title: "Evaluation", paragraphs: ["The project includes simulation demonstrations of waypoint tracking and obstacle avoidance, alongside team videos of waypoint following and obstacle avoidance in the CMU AI Makerspace. In one reactive simulation course, the car passed four of five obstacles but frequently selected a blocked path at the final L-shaped obstacle." ] },
      ],
      stack: ["F1TENTH", "ROS 2", "LiDAR", "Pure Pursuit", "RRT", "RViz", "C++", "Python"],
    },
  },
  {
    id: "unitree-g1-sonic-teleop",
    cardNumber: 1,
    title: "Whole-Body VR Teleoperation & Deployment of Unitree G1 with NVIDIA GR00T SONIC",
    shortTitle: "Unitree G1 SONIC Teleop",
    category: "Humanoid Robotics",
    tags: ["Humanoid", "Teleoperation", "NVIDIA GR00T", "Unitree G1", "C++", "ROS2/DDS"],
    summary:
      "End-to-end whole-body VR teleoperation system for the Unitree G1 humanoid using NVIDIA GR00T SONIC. Features neck-mounted Meta Quest 3S tracking, body-follow locomotion, hot controller handover without a gantry, and 500 Hz low-level control deployed on both tethered RTX 4090 and onboard Jetson Orin NX.",
    media: {
      type: "video",
      src: "/assets/video/unitree_g1_sonic_teleop.mp4",
      alt: "Teleoperating Unitree G1 with Meta Quest 3S at SF Long Horizon Physical AI Summit",
    },
    links: [
      { label: "Details", href: "/projects/unitree-g1-sonic-teleop", kind: "primary" },
      { label: "Summit", href: "https://www.longhorizonai.com/", external: true },
    ],
    detail: {
      overview: [
        "Whole-body teleoperation of a 29-DOF Unitree G1 humanoid equipped with Dex3-1 dexterous hands using NVIDIA GR00T-WholeBodyControl (SONIC v1.1). SONIC couples a learned locomotion planner, whole-body encoder, and decoder policy to track continuous upper-body and locomotion targets while maintaining dynamic balance.",
        "To teleoperate without bulky motion-capture rigs or full-body tracking suits, we developed a neck-mounted VR interface using a Meta Quest 3S and Touch controllers. Demonstrated live at the SF Long Horizon Physical AI Summit (Oct 20-21, 2026), operating untethered and gantry-free.",
      ],
      sections: [
        {
          title: "VR Interface & Teleoperation Geometry",
          bullets: [
            "Neck-Mounted Geometry: Quest 3S hung around the operator's neck to track torso orientation and linear velocity directly; converted OpenXR frames to robot root frame and calibrated mount pitch",
            "Yaw-Isolated Wrists: Expressed hand targets in a yaw-only root frame, making wrist targets invariant to operator head tilt or VR recentering",
            "Body-Follow Locomotion: Operator walking triggers robot gait via 0.4s windowed velocity estimation with hysteresis (start >0.25 m/s, stop <0.12 m/s) to filter stationary swaying",
            "Ruckig Jerk-Limited Smoothing: Interpolated arm/wrist commands and boosted planner rates from 20 to 50 Hz, slashing target acceleration RMS by ~10x (43 to 4.3 m/s²) with only 20-40 ms latency",
            "Dex3-1 Hand Control: Continuous trigger-controlled grasping with anti-overheat stall protection (limiting command if stall persists >0.4s), plus simulation-tested bare-hand retargeting",
          ],
        },
        {
          title: "Compute, Architecture & Hardware Deployment",
          bullets: [
            "Tethered & Onboard Pipelines: Supported both a lab workstation (RTX 4090, TensorRT 10.13 engines in FP32) and fully onboard execution on the robot's Jetson Orin NX (JetPack 6.2)",
            "Distributed Control Loop: Quest (TCP/Wi-Fi) → Python Streamer (ZMQ) → C++ SONIC Deploy (Input 100 Hz, Policy 50 Hz, Planner 10 Hz) → CycloneDDS (500 Hz rt/lowcmd) → G1 Motors",
            "Air-Gapped Safety: Only the high-level VR stream ran over Wi-Fi; the critical 500 Hz motor balance loop was strictly maintained over dedicated hardware Ethernet / onboard bus",
            "Isolated Deployment Kit: Packaged an automated installer for JetPack 6.2 on ARM64 with SHA-256 validation, network self-tests, and CycloneDDS C++/Python built from source",
          ],
        },
        {
          title: "Safety Engineering & Gantry-Free Hot Handover",
          bullets: [
            "Hot Handover (~145 ms): Seamless zero-gantry transition from factory controller (chair stand-up) to learned SONIC policy, verified with 4/4 clean transitions on real hardware",
            "Safe Hand-back (14-24 ms): Engineered multi-threaded state transitions waiting for factory balance response before relinquishing control, closing previous firmware gaps",
            "13-State Posture Detection: Fused IMU roll/pitch with Pinocchio forward kinematics to classify sitting, standing, squatting, and lying postures for automated state machine transitions",
            "Fail-Closed Preflight: Passive DDS bus sniffer to prevent concurrent motor write conflicts, crash-tolerant streamer fallbacks (explicit IDLE commands), and terminal-only damping stops",
            "Testing Rigor: Over 150 unit and end-to-end tests across headless MuJoCo simulations, scripted Quest mocks, crash injections, and 500+ state machine permutations",
          ],
        },
        {
          title: "Summit Demonstration & Real-Robot Results",
          paragraphs: [
            "Successfully demoed real-robot teleoperation at the SF Long Horizon Physical AI Summit (Oct 20-21, 2026). The robot demonstrated smooth gantry-free chair stand-up, hot handover into learned SONIC control, responsive walking via body-follow, and continuous dexterous manipulation with Dex3-1 hands.",
          ],
        },
      ],
      future: [
        "Deploy bare-hand vision retargeting (DexPilot) from simulation directly onto physical hardware",
        "Implement autonomous recovery behaviors for aggressive dynamic slips",
        "Integrate stereo ego-vision feed directly into the operator's VR display for immersive telepresence",
      ],
      stack: [
        "Unitree G1",
        "NVIDIA GR00T",
        "SONIC",
        "Meta Quest 3S / OpenXR",
        "C++",
        "Python",
        "TensorRT",
        "CycloneDDS",
        "Pinocchio",
        "Ruckig",
        "MuJoCo",
      ],
    },
  },
  {
    id: "faster-agentic-robotics",
    cardNumber: 2,
    title: "FAR: Faster Agentic Robotics with Fewer Tokens",
    shortTitle: "Faster Agentic Robotics (FAR)",
    category: "Agentic Robotics Research",
    tags: ["Agentic Robotics", "Skill Transfer", "Kinova Gen3", "MuJoCo", "Embodied AI", "Research"],
    summary:
      "An equal-contribution research project studying whether coding agents can program real robots more efficiently by reusing verified skills across tasks. Across 10 Kinova Gen3 transfers, the skill-library condition reduced mean agent working time by 45% and model tokens by 31% versus from-scratch baselines.",
    media: {
      type: "image",
      src: "/assets/img/far_method.png",
      alt: "FAR workflow: retain verified robot skills, adapt them to a new task, then execute and refine on a robot or simulator",
    },
    links: [
      { label: "Details", href: "/projects/faster-agentic-robotics", kind: "primary" },
      { label: "Project Page", href: "https://r2r-cmu.github.io/faster-agentic-robotics/", external: true },
      { label: "Skill Transfer Table", href: "https://r2r-cmu.github.io/faster-agentic-robotics/skill-transfer/table.ca8e53fc5977110c.html", external: true },
    ],
    detail: {
      overview: [
        "Faster Agentic Robotics (FAR) asks whether a coding agent can build a new robot task program faster by reusing verified code from a different task on the same robot. Instead of receiving a prewritten task solution, the agent receives human demonstrations, calibration, a robot interface, and a compact library containing hardware-tested skills from earlier runs.",
        "As an equal-contribution co-author, I worked with the team on this study of code reuse for agentic robot programming. The project evaluates the approach both in simulation and on two Kinova Gen3 arms performing tabletop manipulation tasks.",
      ],
      sections: [
        {
          title: "Verified Skill Transfer",
          paragraphs: [
            "Each skill library packages code from successful runs with an index, on-demand skill cards, and the exact source files. A recipient agent decides what to apply, adapt, or reject, while rebuilding task-specific perception and behavior for the new demonstrations and recalibrating to its robot.",
          ],
          bullets: [
            "Transfer reusable perception, kinematics, motion execution, and safety routines between tasks on the same arm",
            "Keep successful source runs separate so agents can inspect alternate verified implementations",
            "Use simulation replay, execution feedback, and operator-verified outcomes in the physical-robot workflow",
          ],
        },
        {
          title: "Simulation and Real-Robot Evaluation",
          paragraphs: [
            "The study includes five Embodied First Exam simulation tasks, each with three seeds per condition, and ten physical transfers across two Kinova Gen3 arms. In the real-robot comparison, the baseline agent receives task demonstrations, calibration, and the robot interface; the transfer agent also receives a skill library from a solved donor task. Reported physical results average two seeds per transfer, using Opus 5.5 at medium effort.",
          ],
        },
        {
          title: "Results",
          bullets: [
            "Across ten physical transfers, mean agent working time decreased 45% and model tokens decreased 31% with skill transfer",
            "Across five simulation tasks, agent time decreased 14–23% and model tokens decreased 25–32%",
            "Agents reused code while adapting task logic and calibration to new objects, layouts, and tasks",
          ],
        },
      ],
      stack: [
        "Kinova Gen3",
        "Robotiq 2F-85",
        "Claude Code / Opus 5.5",
        "MuJoCo",
        "Embodied First Exam",
        "RealSense",
        "Kortex API",
        "Python",
      ],
    },
  },
  {
    id: "phase-aware-laparoscopic-camera-control",
    cardNumber: 3,
    title: "Surgical Phase-Aware RL for Autonomous Laparoscopic Camera Control",
    shortTitle: "Phase-Aware Laparoscopic Camera Control",
    category: "Reinforcement Learning",
    tags: ["RL", "Surgical Robotics", "SOFA", "PPO", "Research"],
    summary:
      "A phase-aware reinforcement learning framework for autonomous laparoscopic camera control. The policy adapts centering, zoom, and motion objectives dynamically across surgical phases, outperforming both analytic heuristics and phase-blind RL baselines.",
    media: {
      type: "video",
      src: "/assets/video/laparoscopic_cam_view.mp4",
      alt: "Looping laparoscopic camera simulation view",
    },
    links: [
      { label: "Details", href: "/projects/phase-aware-laparoscopic-camera-control", kind: "primary" },
      { label: "GitHub", href: "https://github.com/mnm-21/Phase_Aware_ACC", external: true },
      { label: "Report", href: "/project_report.pdf", external: true },
    ],
    detail: {
      overview: [
        "Robotic-assisted laparoscopic surgery still relies on a human assistant (or a static mechanical arm) to operate the endoscopic camera. This introduces latency, fatigue-induced drift, and increased cognitive load on the surgeon. Existing autonomous approaches are reactive: they respond to current error using visual servoing or fixed geometric objectives, with no awareness of what phase the procedure is in.",
        "This project develops a phase-aware reinforcement learning framework for continuous 4-DOF laparoscopic camera control. The policy is conditioned on an explicit surgical phase signal and learned inside a custom physics-based SOFA simulation of a laparoscopic cholecystectomy, with deformable tissue, multi-instrument interaction, and stochastic human-like instrument noise.",
      ],
      sections: [
        {
          title: "The Core Insight",
          paragraphs: [
            "A camera policy optimized for the Grasp phase, where all attention belongs on the grasping forceps, is the wrong policy for the Touch phase, where the cautery hook and the dissection target must be jointly framed. Rather than learning one generic tracking policy, this framework conditions the agent on the current procedural phase (Grasp, Lift, Touch), letting it adapt its centering targets, zoom preference, and motion smoothness objectives dynamically.",
          ],
        },
        {
          title: "System Design",
          bullets: [
            "4-DOF pivotized endoscope modeled under the RCM (Remote Center of Motion) kinematic constraint, exactly as in real laparoscopic platforms",
            "Physics-based SOFA simulation extending the LapGym framework with deformable gallbladder, articulated instruments, and FEM-based collision modeling",
            "Observation space: RGB-D visual input, instrument and camera velocity cues, and an explicit one-hot phase signal",
            "Phase-conditioned dense reward combining centering accuracy, zoom quality, motion jitter, and collision penalties, with phase-specific target weights that shift as the procedure progresses",
            "Stochastic human-like noise model (correlated drift + high-frequency tremor) injected into instrument motion during training for robust generalization",
            "PPO (Stable Baselines3) with dual-camera rendering: a fixed overhead view for scripted tool logic, and the pivotized endoscope for the RL agent",
          ],
        },
        {
          title: "Results",
          paragraphs: [
            "Evaluated over 50 stochastic episodes against a phase-blind RL ablation and a weighted analytic heuristic baseline with privileged ground-truth geometric access.",
          ],
          bullets: [
            "Phase-Aware RL: centering 0.59, visibility 0.99, jitter 0.34 (best across all metrics)",
            "40% improvement in centering over the oracle heuristic (0.59 vs. 0.42), despite the heuristic having perfect 3D pose knowledge",
            "67% reduction in motion jitter vs. the phase-blind RL baseline (0.34 vs. 1.02)",
            "In the Touch phase (the hardest), Phase-Aware RL achieves the highest cauter centering (0.584), a multi-target task the reactive heuristic fundamentally cannot handle",
            "Low variance (±0.05) across episodes due to implicit temporal filtering learned from the jitter penalty",
          ],
        },
        {
          title: "Key Takeaways",
          bullets: [
            "Phase context is more valuable than perfect geometric knowledge: the heuristic had ground-truth 3D poses and still lost on every aggregate metric",
            "Dense, cinematographic reward design (centering + zoom + jitter) is essential; binary task-completion rewards cannot capture continuous visual quality",
            "The RCM constraint and deformable tissue simulation are necessary for results that could realistically transfer to a physical platform",
          ],
        },
      ],
      future: [
        "Integrate real surgical video for domain adaptation",
        "Extend to multi-agent coordination between the camera and surgical tools",
        "Incorporate vision-language models for higher-level procedural guidance",
        "Validate on physical robotic platforms",
      ],
      stack: ["Python", "PyTorch", "PPO (Stable Baselines3)", "SOFA Framework", "LapGym", "Gymnasium", "Reinforcement Learning"],
    },
  },
  {
    id: "flaregs-4d-flare-removal",
    cardNumber: 4,
    title: "FlareGS: 4D Flare Removal using Gaussian Splatting for Urban Scenes",
    shortTitle: "FlareGS",
    category: "Computational Imaging",
    tags: ["Gaussian Splatting", "LiDAR", "UFormer", "ICCVW 2025"],
    summary:
      "The first systematic framework for flare removal in autonomous driving video, combining physics-based synthetic data, LiDAR depth priors, and multi-view Gaussian Splatting. Published at ICCV 2025 Workshop (joint first author). Achieves best-in-class Masked PSNR and enables clear gains on downstream segmentation and detection.",
    media: {
      type: "image",
      src: "/assets/img/FlareGS.png",
      alt: "FlareGS visual comparison and results",
    },
    links: [
      { label: "Details", href: "/projects/flaregs-4d-flare-removal", kind: "primary" },
      { label: "GitHub", href: "https://github.com/mnm-21/FlareGS", external: true },
      { label: "Paper", href: "https://www.computer.org/csdl/proceedings-article/iccvw/2025/898800a842/2eld1QK11ss", external: true },
      { label: "DOI", href: "https://doi.org/10.1109/ICCVW69036.2025.00092", external: true },
    ],
    detail: {
      overview: [
        "Autonomous vehicles routinely encounter flare artifacts (halos, ghosting, diffraction spikes, and scattering patterns from rain or condensation) that degrade camera imagery and directly impair object detection, segmentation, and optical flow estimation. Despite their practical severity, these reflective and weather-induced flares are largely ignored by prior restoration literature, which focuses on simpler, spatially bounded single-image cases.",
        "FlareGS is the first framework to address flare removal systematically in multi-camera driving video. It combines a physics-based synthetic data pipeline, LiDAR-derived depth as a flare-invariant structural prior, and multi-view Gaussian Splatting for temporally consistent scene reconstruction. Published at the ICCV 2025 Workshop on Autonomous Driving (2COOOL), joint first author.",
      ],
      sections: [
        {
          title: "The Problem with Prior Work",
          paragraphs: [
            "Single-image restoration models (UFormer, GNFR) process each frame independently, with no temporal or geometric consistency across views. They fail when flare covers a large portion of the image, which is precisely the case that matters most for autonomous perception. No prior method exploits the multi-camera rigs and LiDAR sensors that are standard on platforms like Waymo.",
          ],
        },
        {
          title: "Methodology",
          bullets: [
            "Physics-based synthetic data pipeline: circular halos modeled via Fraunhofer diffraction, weather-induced scattering via Mie theory with log-normal droplet size distributions, dynamic PSFs, chromatic aberrations via fractional Fourier transforms, and star-shaped diffraction spikes via Bézier-curved aperture blades",
            "LiDAR depth as a flare-invariant prior: sparse LiDAR point clouds are interpolated into dense, camera-aligned depth maps; depth is unaffected by optical distortions and provides reliable structural guidance for localizing and separating flare from scene content",
            "Depth-guided UFormer: a transformer-based encoder-decoder that fuses RGB (flare-corrupted) and depth (clean) inputs to predict flare-free images and flare components, trained with L1, perceptual, adversarial, and feature-matching losses",
            "4D Gaussian Splatting: the cleaned frames are used to reconstruct a dynamic scene representation using anisotropic Gaussians, enabling novel view synthesis at arbitrary viewpoints and timestamps while enforcing multi-view photometric consistency",
            "Evaluation benchmark: 1,000-frame dataset combining real Waymo urban driving videos with synthetic flares stratified across M1 (mild), M2 (moderate), and M3 (severe) intensity levels, augmented with Flare7K++ real flare textures",
          ],
        },
        {
          title: "Results",
          paragraphs: [
            "Compared against UFormer (single-frame), ProPainter (video inpainting), and GNFR (mask-based removal) across all three intensity levels.",
          ],
          bullets: [
            "FlareGS achieves best Masked PSNR across all datasets: 24.86 (M1), 24.83 (M2), 24.46 (M3), consistently outperforming all baselines on structurally degraded regions",
            "On M2 and M3 (high flare intensity), FlareGS outperforms UFormer on Masked PSNR by 1.26 and 1.85 dB respectively, where multi-view synthesis provides the critical advantage",
            "GNFR degrades severely under large or inaccurate flare masks, a practical failure mode FlareGS avoids by design",
            "Downstream segmentation with YOLOv12: flare-corrupted images cause missed vehicle detections and inaccurate masks; FlareGS-restored images recover both detection and segmentation quality",
            "Qualitative results: circular halos, star-shaped diffraction spikes, and raindrop scattering are removed without degrading street lights or fine scene geometry",
          ],
        },
        {
          title: "Key Takeaways",
          bullets: [
            "Multi-view geometry is the critical missing ingredient: single-image methods cannot recover regions that are entirely corrupted in one frame but visible from an adjacent camera",
            "Depth is a uniquely powerful prior because it is optically invariant; flare does not affect LiDAR range measurements, so depth provides a clean structural scaffold regardless of flare severity",
            "Physics-guided synthetic data generation produces training distributions that transfer to real-world Waymo footage without paired ground truth",
          ],
        },
      ],
      future: [
        "Reduce LiDAR dependence by learning monocular depth priors for camera-only platforms",
        "Improve robustness when flare covers more than 90% of the image",
        "Extend to real-time inference for embedded autonomous systems",
        "Generalize beyond flare to other optical artifacts (fog, water droplets, sensor bloom)",
      ],
      stack: ["Python", "PyTorch", "UFormer", "4D Gaussian Splatting", "LiDAR", "Multi-view Geometry", "Fraunhofer Diffraction Modeling"],
      publication: "ICCV 2025 Workshop on Autonomous Driving (2COOOL), joint first author. DOI: 10.1109/ICCVW69036.2025.00092",
    },
  },
  {
    id: "myofootball-musculoskeletal-control",
    cardNumber: 5,
    title: "MyoFootball: Reinforcement Learning for Musculoskeletal Control",
    shortTitle: "MyoFootball",
    category: "Biomechanical RL",
    tags: ["MyoSuite", "MuJoCo", "Reward Shaping", "Motor Control"],
    summary:
      "Trained a biomechanical musculoskeletal leg model to walk, stabilize, and score goals in a custom football task, achieving 80% goal-scoring accuracy across randomized ball placements after 100+ reward design iterations.",
    media: {
      type: "video",
      src: "/assets/video/myosuite_football.mp4",
      alt: "MyoSuite football control demo",
    },
    links: [
      { label: "Details", href: "/projects/myofootball-musculoskeletal-control", kind: "primary" },
      { label: "GitHub", href: "https://github.com/mnm-21/MyoFootball", external: true },
      { label: "Demo Video", href: "https://drive.google.com/file/d/13Cw54GuumlF-idumeGR-hTw_tc2lcLd1/view", external: true },
    ],
    detail: {
      overview: [
        "Most robotic locomotion research uses simplified joint-torque actuators. MyoFootball works in a fundamentally harder setting: a high-dimensional musculoskeletal model where actions are muscle activation signals subject to tendon constraints and non-linear biomechanics. The goal is to train this model to walk toward a ball and kick it into a goal, a sports-inspired task that requires coordinated multi-phase motor control.",
        "Completed independently in under four weeks while managing active research and coursework, inspired by Prof. Vikash Kumar's work at CMU.",
      ],
      sections: [
        {
          title: "Environment Design",
          bullets: [
            "Custom extension of MyoSuite's MyoLeg musculoskeletal model in MuJoCo with ball dynamics, contact mechanics, and goal-scoring logic",
            "Ball position, goal distance, initial pose, and physical properties randomized each episode for robust generalization",
            "Action space: muscle activation signals across the full biomechanical leg model, rather than simplified joint torques",
          ],
        },
        {
          title: "Reward Engineering",
          paragraphs: [
            "Reward design was the central challenge and the majority of the project's effort. Over 100 iterations were required to produce stable, non-exploited behaviors.",
          ],
          bullets: [
            "Multi-stage reward pipeline: gait stability → ball approach → impact precision → post-kick balance",
            "Carefully mitigated failure modes including leg locking, ball dragging, and reward exploitation (e.g. spinning in place near the ball)",
            "Temporal phasing: rewards were gated to activate only when prerequisites were met, preventing the agent from short-circuiting earlier stages",
          ],
        },
        {
          title: "Results",
          bullets: [
            "80% goal-scoring accuracy across randomized ball placements",
            "Emergent coordinated locomotion: the agent developed a distinct approach gait, planting stride, and kicking motion without explicit motion capture supervision",
            "Stable post-kick balance recovery, preventing falls after contact",
            "Robust across varied initial conditions validated through extensive stochastic rollouts",
          ],
        },
      ],
      future: [
        "Extend to full-body humanoid control for two-legged kicking",
        "Multi-agent scenarios: defender vs. attacker",
        "Improve sample efficiency via model-based RL",
        "Transfer insights toward assistive or prosthetic device control",
      ],
      stack: ["Python", "MyoSuite", "MuJoCo", "Reinforcement Learning", "Reward Shaping"],
    },
  },
  {
    id: "smavnet-wind-aware-swarm",
    cardNumber: 6,
    title: "SMAVNET Reproduction and Wind-Aware Swarm Stabilization",
    shortTitle: "SMAVNET Wind-Aware Swarms",
    category: "Swarm Robotics",
    tags: ["Swarm Robotics", "Network Dynamics", "MAVs", "Simulation"],
    summary:
      "Reproduced the ant-inspired SMAVNET positionless MAV swarming algorithm and extended it with a wind-aware replacement mechanism, reducing spatial drift by ~45% while preserving fully decentralized behavior.",
    media: {
      type: "video",
      src: "/assets/video/smavnet_wind.mp4",
      alt: "SMAVNET wind-aware swarm simulation",
    },
    links: [
      { label: "Details", href: "/projects/smavnet-wind-aware-swarm", kind: "primary" },
      { label: "GitHub", href: "https://github.com/mnm-21/Network_dynamics_course_project", external: true },
    ],
    detail: {
      overview: [
        "SMAVNET (Hauert et al.) is a biologically-inspired algorithm where micro air vehicles self-organize into communication relay networks using only local virtual pheromone signals and no positional information, mimicking army ant foraging behavior. This course project (ME5253: Network Dynamics) reproduces the original algorithm in full, then addresses its core failure mode under real-world conditions: wind-induced spatial drift that destabilizes the relay chain.",
      ],
      sections: [
        {
          title: "Algorithm Reproduction",
          bullets: [
            "Implemented ant and node role dynamics: agents probabilistically explore or become stationary communication nodes based on pheromone gradients",
            "Reproduced pheromone update, hop-based routing, and evaporation-driven retraction mechanisms",
            "Validated against the paper's connectivity and coverage metrics across swarm sizes from 5 to 20 MAVs",
          ],
        },
        {
          title: "Wind-Aware Extension",
          paragraphs: [
            "Under simulated wind (sinusoidal variation + stochastic noise), stationary nodes drift from their relay positions, eventually breaking the communication chain. The fix had to preserve the algorithm's key property: fully decentralized, positionless operation.",
          ],
          bullets: [
            "Introduced a local node aging mechanism: nodes track how long they have been stationary and initiate role-swapping when drift thresholds are exceeded",
            "Dynamic local correction: displaced nodes recruit nearby exploring agents to take over the relay role before disconnection occurs",
            "No global position information required; correction is triggered entirely by local pheromone degradation and neighbor count",
          ],
        },
        {
          title: "Results",
          bullets: [
            "~45% reduction in mean spatial drift under continuous wind disturbance",
            "Stable communication structures maintained across all tested swarm sizes",
            "Near-linear scalability: replacement dynamics scale gracefully with swarm size without coordination overhead",
            "Preserved fully decentralized and positionless behavior throughout",
          ],
        },
      ],
      future: [
        "Integrate realistic communication drop and packet loss models",
        "Extend to 3D swarm dynamics for aerial deployment",
        "Validate on hardware or high-fidelity physics simulators",
        "Adaptive replacement rate based on real-time network quality metrics",
      ],
      stack: ["Python", "Simulation", "Swarm Robotics", "Network Dynamics", "Pheromone-based Control"],
    },
  },
  {
    id: "multi-agent-warehouse-automation",
    cardNumber: 7,
    title: "Multi-Agent Warehouse Automation with Reinforcement Learning and Planning",
    shortTitle: "Multi-Agent Warehouse Automation",
    category: "Multi-Agent Systems",
    tags: ["MADDPG", "PPO", "A*", "CTDE"],
    summary:
      "Multi-agent warehouse system combining centralized RL with A* path planning for dynamic task allocation, collision avoidance, and scalable coordination across agents.",
    media: {
      type: "image",
      src: "/assets/img/warehouse.jpg",
      alt: "Grid-based warehouse automation simulation",
    },
    links: [
      { label: "Details", href: "/projects/multi-agent-warehouse-automation", kind: "primary" },
      { label: "GitHub", href: "https://github.com/jellyfish2004/Multi_Agent_Warehouse_Management_ME3302", external: true },
    ],
    detail: {
      overview: [
        "A multi-agent warehouse automation system where agents must collaboratively pick, transport, and deliver packages in a grid environment with dynamic shelf activations, navigation constraints, and collision penalties, built for ME3302: Automation in Manufacturing at IIT Madras.",
        "The project compares several coordination strategies, from classical A* with proximity-based task assignment to learned CTDE policies, to understand the trade-offs between planning efficiency and adaptive coordination.",
      ],
      sections: [
        {
          title: "System Design",
          bullets: [
            "Custom grid-based multi-agent simulator with dynamic shelf activations and realistic pickup/delivery constraints",
            "Centralized task assignment policy paired with decentralized agents operating on local observations (CTDE paradigm)",
            "Shaped reward optimizing task completion rate, idle time, and collision frequency jointly",
          ],
        },
        {
          title: "Methodology",
          bullets: [
            "Compared proximity-based task assignment (heuristic) with implicit RL-based allocation (learned)",
            "A* path planning with dynamic replanning on collision or shelf state change",
            "Explored MADDPG, centralized PPO, and hierarchical RL architectures",
          ],
        },
        {
          title: "Results",
          bullets: [
            "Learned policies reduced collisions and improved agent utilization vs. the A* baseline",
            "Reduced total distance traveled through better implicit coordination",
            "Identified key trade-off: greedy task assignment is fast but causes traffic congestion; learned allocation is slower to train but scales better with agent count",
          ],
        },
      ],
      future: [
        "Hybrid RL + planning with explicit communication channels between agents",
        "Curriculum learning to stabilize training in larger environments",
        "Benchmark against real warehouse scheduling systems",
      ],
      stack: ["Python", "Reinforcement Learning", "MADDPG", "PPO", "A*", "Gymnasium"],
    },
  },
  {
    id: "vidflarenet-video-flare-removal",
    cardNumber: 8,
    title: "VidFlareNet: Deep Learning for Flare Removal in Videos",
    shortTitle: "VidFlareNet",
    category: "Computer Vision",
    tags: ["Transformers", "Mamba", "Video Restoration", "Depth"],
    summary:
      "Spatio-temporal video restoration framework combining transformers, Mamba temporal modules, and depth-guided attention for temporally consistent flare removal, outperforming Restormer and UFormer on PSNR (20.03 vs. 17.89) and downstream detection.",
    media: {
      type: "image",
      src: "/assets/img/vidflarenet.png",
      alt: "VidFlareNet video flare removal comparison",
    },
    links: [{ label: "Details", href: "/projects/vidflarenet-video-flare-removal", kind: "primary" }],
    detail: {
      overview: [
        "VidFlareNet is an early research project at the Computational Imaging Lab, IIT Madras (PI: Prof. Kaushik Mitra) that addressed a fundamental gap in video flare removal: existing methods process frames independently, producing flickering and temporally incoherent results. VidFlareNet treats flare removal as a video inpainting problem with explicit temporal modeling, laying the foundation for what later became FlareGS.",
      ],
      sections: [
        {
          title: "Architecture",
          bullets: [
            "Spatial transformer blocks for long-range spatial dependency modeling within each frame",
            "Mamba temporal modules for efficient sequence-level consistency across frames without the quadratic cost of full attention",
            "Depth-reweighting attention module: depth priors guide the network to focus restoration effort on flare-affected regions, recovering occluded content more accurately than RGB-only approaches",
            "Trained on a 2,600-video dataset built by injecting dynamic Flare-R artifacts into YouTubeVOS for large-scale supervised training",
          ],
        },
        {
          title: "Results",
          bullets: [
            "PSNR 20.03 vs. 17.89 for state-of-the-art Restormer (a 12% improvement)",
            "Short-Term Loss 8.24 vs. 9.12 for UFormer, indicating better temporal consistency",
            "Improved downstream object detection and optical flow quality after flare removal",
            "Significantly reduced inter-frame flickering compared to image-based baselines",
          ],
        },
        {
          title: "Role in the Research Arc",
          paragraphs: [
            "VidFlareNet established the depth-prior and temporal modeling ideas that were later extended in FlareGS with multi-view Gaussian Splatting and a physics-based synthetic data pipeline. The lessons learned here, particularly around the importance of structural priors and the limitations of 2D-only approaches, directly motivated the multi-view architecture of FlareGS.",
          ],
        },
      ],
      future: [
        "Incorporate multi-view consistency (addressed in FlareGS)",
        "Improve robustness to real-world flare distributions beyond Flare-R",
        "Integrate stronger physical priors into the architecture",
      ],
      stack: ["Python", "PyTorch", "Transformers", "Mamba", "Depth Estimation", "Video Processing"],
    },
  },
  {
    id: "maddpg-pytorch-implementation",
    cardNumber: 9,
    title: "MADDPG Implementation in PyTorch",
    shortTitle: "MADDPG PyTorch",
    category: "Reinforcement Learning",
    tags: ["MADDPG", "CTDE", "PyTorch", "Multi-Agent"],
    summary:
      "Clean PyTorch implementation of MADDPG from scratch, with centralized critics, decentralized actors, and a shared replay buffer, for cooperative-competitive multi-agent environments.",
    media: {
      type: "abstract",
      alt: "Abstract multi-agent reinforcement learning visual",
    },
    links: [
      { label: "Details", href: "/projects/maddpg-pytorch-implementation", kind: "primary" },
      { label: "GitHub", href: "https://github.com/mnm-21/MADDPG-PyTorch-Implementation", external: true },
    ],
    detail: {
      overview: [
        "A from-scratch PyTorch implementation of MADDPG (Multi-Agent Actor-Critic for Mixed Cooperative-Competitive Environments, Lowe et al. 2017), following the Centralized Training with Decentralized Execution paradigm. Built to develop deep familiarity with multi-agent RL dynamics before applying MADDPG in the warehouse automation project.",
      ],
      sections: [
        {
          title: "Implementation Details",
          bullets: [
            "Independent actor networks per agent conditioned on local observations",
            "Centralized critic networks with access to global state and joint actions during training",
            "Shared multi-agent replay buffer with uniform sampling",
            "Target network synchronization with soft updates for training stability",
            "Adaptive exploration noise for robust policy discovery in partially observable environments",
          ],
        },
        {
          title: "What This Taught",
          paragraphs: [
            "Building MADDPG from scratch clarified the practical challenges of multi-agent RL: non-stationarity from the perspective of each agent, the sensitivity of centralized critics to joint action dimensionality, and the importance of replay buffer design for diverse experience coverage. These insights directly informed the reward design and architecture choices in the warehouse automation project.",
          ],
        },
      ],
      stack: ["Python", "PyTorch", "Reinforcement Learning", "Multi-Agent RL"],
    },
  },
  {
    id: "td3-robotic-arm-manipulation",
    cardNumber: 10,
    title: "TD3 Reinforcement Learning for Robotic Arm Manipulation",
    shortTitle: "TD3 Robotic Arm Manipulation",
    category: "Robotic Manipulation",
    tags: ["TD3", "Robosuite", "Panda Arm", "PyTorch"],
    summary:
      "From-scratch TD3 implementation in PyTorch to control a Panda robotic arm in Robosuite for continuous manipulation tasks including door opening, with full actor-critic architecture, twin critics, and replay buffer.",
    media: {
      type: "image",
      src: "/assets/img/robot_model_Panda_isaac.png",
      alt: "Panda robotic arm simulation environment",
    },
    links: [
      { label: "Details", href: "/projects/td3-robotic-arm-manipulation", kind: "primary" },
      { label: "GitHub", href: "https://github.com/mnm-21/Robotic_Arm_Manipulation_TD3", external: true },
    ],
    detail: {
      overview: [
        "A from-scratch PyTorch implementation of TD3 (Twin Delayed Deep Deterministic Policy Gradient) applied to the Robosuite Panda arm environment. The agent learns continuous control policies for manipulation tasks requiring high precision, with the primary task being door opening, which demands coordinated approach, grasp, and push motions.",
      ],
      sections: [
        {
          title: "Implementation",
          bullets: [
            "Actor and twin critic networks built from scratch with target network copies",
            "Experience replay buffer with uniform sampling",
            "Delayed policy updates and target policy smoothing for training stability",
            "Trained in Robosuite's continuous action space with the Panda arm",
          ],
        },
        {
          title: "Hyperparameter Study",
          paragraphs: [
            "Extensive tuning across learning rates, batch sizes, network layer sizes, and discount factors, informed by TD3's theoretical motivations (overestimation bias reduction, policy update frequency). This systematic study revealed strong sensitivities in the learning rate and update delay ratio that are often underreported in implementations.",
          ],
        },
        {
          title: "Results",
          bullets: [
            "Learned stable door-opening policies with consistent success rates",
            "Demonstrated smooth, coordinated arm motion without oscillation",
            "Improved training stability through careful tuning of twin critic architecture and delayed updates",
          ],
        },
      ],
      stack: ["Python", "PyTorch", "Reinforcement Learning", "Robosuite", "TD3"],
    },
  },
];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.id === slug);
}
