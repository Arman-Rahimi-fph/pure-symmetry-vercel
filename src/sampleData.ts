import { SampleFace } from "./types";

export const SAMPLE_PROFILES: SampleFace[] = [
  {
    id: "alex",
    name: "Marcus (Roman Symmetry)",
    label: "Golden Ratio Ideal",
    gender: "Male",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    mockResult: {
      symmetryScore: 94,
      attractivenessScore: 92,
      faceShape: "Square",
      facialProportions: {
        foreheadHeightRatio: 0.33,
        middleFaceHeightRatio: 0.34,
        lowerFaceHeightRatio: 0.33,
        eyeToFaceWidthRatio: 0.20,
        symmetryRemarks: "Marcus shows symmetrical pupillary alignment (0.6% deviation). Horizontal balance between lateral eye cantili and lateral cheeks meets maximum Golden Gate proportions."
      },
      features: [
        { featureName: "Jawline", rating: 96, description: "Strong 110-degree ramus projection with equal tone on left and right temporal muscles." },
        { featureName: "Eyes & Brow Line", rating: 92, description: "Slight left eyebrow elevation (+1.2mm), but pupils are perfectly parallel to the transverse horizon." },
        { featureName: "Nasal Proportions", rating: 89, description: "Highly centered bridge alignment with a 15-degree nasal tip projection. Straight dorsal ridge lines." },
        { featureName: "Lip Alignment", rating: 93, description: "Balanced oral commissures. Vertical symmetry coefficient calculated at 98.4%." }
      ],
      landmarks: {
        leftEye: { x: 38, y: 44 },
        rightEye: { x: 62, y: 44 },
        noseTip: { x: 50, y: 57 },
        mouthLeft: { x: 41, y: 72 },
        mouthRight: { x: 59, y: 72 },
        leftCheek: { x: 28, y: 58 },
        rightCheek: { x: 72, y: 58 },
        chin: { x: 50, y: 88 }
      },
      stylingTips: {
        haircuts: [
          "Classic textured crop to accentuate the horizontal brow symmetry",
          "Low-fade pompadour to draw standard height upwards",
          "Buzzcut to highlight clean mandible angles"
        ],
        eyebrows: "Straight, thick brow alignment with minimal arch to pair with full temporal width.",
        eyewear: "Round or oval tortoise-shell prescription frames to balance out square outline borders.",
        general: "Keep facial hair or stubble trimmed strictly symmetrical. Daily moisturizer along highlights."
      },
      funAnalysis: "Marcus demonstrates a classic aesthetic layout typical of traditional Roman sculptures. Mandibular angle limits of 110 degrees provide strong facial frame boundaries. A symmetry index of 94% puts this profile in the 99th percentile for lateral facial parity."
    }
  },
  {
    id: "sophia",
    name: "Athena (Classical Ideal)",
    label: "Neoclassic Proportions",
    gender: "Female",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
    mockResult: {
      symmetryScore: 96,
      attractivenessScore: 95,
      faceShape: "Oval",
      facialProportions: {
        foreheadHeightRatio: 0.32,
        middleFaceHeightRatio: 0.35,
        lowerFaceHeightRatio: 0.33,
        eyeToFaceWidthRatio: 0.21,
        symmetryRemarks: "Athena aligns beautifully with classical Renaissance face divisions. The distance from forehead hairline to glabella, and glabella to subnasale aligns securely inside the 1:1 ratio."
      },
      features: [
        { featureName: "Eyes", rating: 97, description: "Large almonds, equal vertical palpebral apertures. High, uniform cantus tilting." },
        { featureName: "Cheekbones", rating: 94, description: "High and symmetric cheek highlights that catch light uniformly on both sides (deviation under 0.2%)." },
        { featureName: "Nose", rating: 91, description: "Narrow dorsum with perfectly balanced nostrils. No lateral deviation along the philtrum meridian." },
        { featureName: "Jaw & Chin", rating: 93, description: "Smooth curves with uniform chin height, tapering cleanly into a symmetrical oval crown." }
      ],
      landmarks: {
        leftEye: { x: 37, y: 42 },
        rightEye: { x: 63, y: 42 },
        noseTip: { x: 50, y: 56 },
        mouthLeft: { x: 40, y: 70 },
        mouthRight: { x: 60, y: 70 },
        leftCheek: { x: 26, y: 55 },
        rightCheek: { x: 74, y: 55 },
        chin: { x: 50, y: 86 }
      },
      stylingTips: {
        haircuts: [
          "Middle-part long waves to emphasize total mid-sagittal symmetry",
          "High bun with wispy face-framing strands to showcase the high cheekbone elevation",
          "Sleek bob to highlight the clean jaw taper"
        ],
        eyebrows: "Softly arched eyebrows starting directly above the inner canthus to extend the eyes' elongation.",
        eyewear: "Cateye or geometric square structures that echo high, prominent zygomatic contours.",
        general: "Emphasize high cheekbone summits with clean highlighter. Center-part styling remains optimal."
      },
      funAnalysis: "Athena represents the epitome of neoclassic oval symmetry. Standard vertical ratios map precisely adjacent to classical beauty partitions. Horizontal distances are balanced, showing eyes spaced perfectly at one single eye-width apart."
    }
  },
  {
    id: "jordan",
    name: "Jordan (Heart Outline)",
    label: "Modern Taper balance",
    gender: "Unisex",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    mockResult: {
      symmetryScore: 89,
      attractivenessScore: 88,
      faceShape: "Heart",
      facialProportions: {
        foreheadHeightRatio: 0.35,
        middleFaceHeightRatio: 0.33,
        lowerFaceHeightRatio: 0.32,
        eyeToFaceWidthRatio: 0.19,
        symmetryRemarks: "Jordan showcases classic heart-shaped contour patterns, featuring a wider forehead tapering smoothly into a sharp, symmetric chin region."
      },
      features: [
        { featureName: "Chin & Taper", rating: 92, description: "Highly symmetrical mandibular slopes meeting perfectly at a defined central point." },
        { featureName: "Eyebrows", rating: 88, description: "Rich, dense brow alignment with a slight horizontal alignment shift (1.1 degrees) on the left arch." },
        { featureName: "Lips", rating: 90, description: "Symmetrical cupid's bow. Full bottom lip matching an elegant 1:1.4 aspect." },
        { featureName: "Eyes Spacing", rating: 87, description: "Well-positioned spacing, with highly symmetrical pupil depth and natural light reflections." }
      ],
      landmarks: {
        leftEye: { x: 36, y: 43 },
        rightEye: { x: 64, y: 43 },
        noseTip: { x: 50, y: 56 },
        mouthLeft: { x: 41, y: 71 },
        mouthRight: { x: 59, y: 71 },
        leftCheek: { x: 25, y: 54 },
        rightCheek: { x: 75, y: 54 },
        chin: { x: 50, y: 87 }
      },
      stylingTips: {
        haircuts: [
          "Side-swept fringe or bangs to reduce visual forehead width",
          "Chin-length bob to add fullness adjacent to the lower jaw line",
          "Layered shag haircut to emphasize cheek contour angles"
        ],
        eyebrows: "Curved or rounded eyebrow arches to soften the sharp tapering jawline angles.",
        eyewear: "Bottom-heavy glasses or round vintage frames to widen the lower-middle face profile.",
        general: "Add volume around the neck or ears. Beard trim following high curves balances chin elongation."
      },
      funAnalysis: "Jordan exhibits dynamic taper contrast. Mandibular angles guide the view smoothly into the centered chin landmark. Brow bone symmetry offers a stable horizon, balancing the broader upper-third layout metrics."
    }
  }
];
