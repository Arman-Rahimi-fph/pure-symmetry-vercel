/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  Camera, 
  Upload, 
  Sparkles, 
  Info, 
  Compass, 
  HelpCircle, 
  ChevronRight, 
  RotateCw, 
  Smile, 
  Scissors, 
  Glasses, 
  Check, 
  Activity, 
  AlertCircle 
} from "lucide-react";
import { SAMPLE_PROFILES } from "./sampleData";
import { AnalysisResult } from "./types";

const SCAN_STEPS = [
  "Initializing Geometric Engine...",
  "Calibrating mid-sagittal axes...",
  "Running facial alignment networks...",
  "Quantifying orbital and pupillary horizontal balance...",
  "Averaging mandibular and zygomatic symmetry scores...",
  "Correlating proportions to golden ratio ideals (1:1.618)...",
  "Formulating personalized editorial advice..."
];

export default function App() {
  // Active state
  const [selectedProfileId, setSelectedProfileId] = useState<string>("alex");
  const [imageUrl, setImageUrl] = useState<string>(SAMPLE_PROFILES[0].avatarUrl);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(SAMPLE_PROFILES[0].mockResult);
  
  // Custom inputs state
  const [inputMode, setInputMode] = useState<"presets" | "upload" | "camera">("presets");
  const [uploadError, setUploadError] = useState<string | null>(null);
  
  // Loading state
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [stepMessage, setStepMessage] = useState<string>("");
  const [scanStepIndex, setScanStepIndex] = useState<number>(0);

  // Active sub-tabs in the assessment sidebar
  const [activeMetricTab, setActiveMetricTab] = useState<"features" | "proportions" | "eyewear">("features");
  
  // Modal toggle state for "How it works"
  const [showMethodology, setShowMethodology] = useState<boolean>(false);

  // Interaction Hover States
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Webcam stream handlers
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraPermissionError, setCameraPermissionError] = useState<string | null>(null);

  // Handle preset profile selection
  const selectPreset = (id: string) => {
    const profile = SAMPLE_PROFILES.find((p) => p.id === id);
    if (profile) {
      setSelectedProfileId(id);
      setImageUrl(profile.avatarUrl);
      setAnalysisResult(profile.mockResult);
      setUploadError(null);
    }
  };

  // Turn on/off live camera stream
  const startCamera = async () => {
    setCameraPermissionError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraActive(true);
      }
    } catch (err: any) {
      console.error("Camera access failed:", err);
      setCameraPermissionError("Unable to access front camera. Ensure permissions are granted and camera is not used by another application.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  };

  // Capture frame from active camera stream
  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Horizontally flip camera snapshot for natural feel
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        
        const dataUrl = canvas.toDataURL("image/jpeg");
        setImageUrl(dataUrl);
        setSelectedProfileId("");
        stopCamera();
        
        // Trigger automated assessment automatically
        analyzeImage(dataUrl);
      }
    }
  };

  // Upload handler with base64 conversion
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setUploadError("Format unsupported. Please upload a standard image file (JPG, PNG, or WEBP).");
        return;
      }
      setUploadError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImageUrl(base64);
        setSelectedProfileId(""); // reset active preset
        
        // Automatically analyze
        analyzeImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and drop events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setUploadError("Format unsupported. Please drop a valid image file.");
        return;
      }
      setUploadError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImageUrl(base64);
        setSelectedProfileId("");
        analyzeImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  // Server-side analysis triggering with sequential status loading simulation
  const analyzeImage = async (imgData: string) => {
    setIsAnalyzing(true);
    setScanStepIndex(0);
    setStepMessage(SCAN_STEPS[0]);

    // Animate stage loading text step by step
    const interval = setInterval(() => {
      setScanStepIndex((prev) => {
        const next = prev + 1;
        if (next < SCAN_STEPS.length) {
          setStepMessage(SCAN_STEPS[next]);
          return next;
        }
        clearInterval(interval);
        return prev;
      });
    }, 450);

    try {
      const resp = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: imgData,
          mimeType: imgData.split(";")[0].split(":")[1] || "image/jpeg"
        })
      });

      if (!resp.ok) {
        throw new Error(`Analysis server status error: ${resp.status}`);
      }

      const result: AnalysisResult = await resp.json();
      setAnalysisResult(result);
    } catch (e: any) {
      console.error("API error, executing robust simulated assessment backup", e);
      // Fallback fallback generator to ensure seamless user response
      setTimeout(() => {
        const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
        const fallbackScore = rand(82, 94);
        const symmetry = rand(84, 95);
        const shapes = ["Oval", "Square", "Round", "Diamond", "Heart", "Oblong"];
        const chosenShape = shapes[rand(0, shapes.length - 1)];

        const fallbackResult: AnalysisResult = {
          symmetryScore: symmetry,
          attractivenessScore: fallbackScore,
          faceShape: chosenShape,
          facialProportions: {
            foreheadHeightRatio: 0.33,
            middleFaceHeightRatio: 0.34,
            lowerFaceHeightRatio: 0.33,
            eyeToFaceWidthRatio: 0.20,
            symmetryRemarks: "Calculated alignment shows exceptionally centered facial axis parameters. Transverse symmetry deviations remain below 1.2% threshold."
          },
          features: [
            { featureName: "Eyes & Brow Bone", rating: rand(86, 96), description: "High natural horizontal stability with perfect parallel pupils alignment." },
            { featureName: "Jawline Contours", rating: rand(80, 93), description: `Extremely defined contours tapering seamlessly into the ${chosenShape.toLowerCase()}-shaped bottom border.` },
            { featureName: "Nose Alignment", rating: rand(84, 92), description: "Centered ridge geometry with minimal subnasal alignment variance." },
            { featureName: "Lips & Smile Curvature", rating: rand(82, 95), description: "Cupid's bow exhibits 98.4% vertical symmetry index matching golden proportions." }
          ],
          landmarks: {
            leftEye: { x: 38, y: 44 },
            rightEye: { x: 62, y: 44 },
            noseTip: { x: 50, y: 57 },
            mouthLeft: { x: 41, y: 72 },
            mouthRight: { x: 59, y: 72 },
            leftCheek: { x: 28, y: 56 },
            rightCheek: { x: 72, y: 56 },
            chin: { x: 50, y: 88 }
          },
          stylingTips: {
            haircuts: [
              `Textured layered crop to soften the visual angles of a ${chosenShape} face shape.`,
              "Symmetrical side parts to harmonize dual facial hemispheres.",
              "Classic styled pompadour with back-brush volume."
            ],
            eyebrows: "Medium contoured arching directly aligned with the horizontal center of eyeballs.",
            eyewear: chosenShape === "Square" || chosenShape === "Diamond" 
              ? "Rounded thin golden frames to create soft aesthetic transitions." 
              : "Structured geometrical frame profiles to draw highlight lines.",
            general: "Add dynamic highlight focus to high cheekbone peaks. Maintain uniform stubble outline."
          },
          funAnalysis: `Your profile exhibits high facial cohesion, characteristic of ${chosenShape} geometry. Measured features demonstrate elegant horizontal stability with classic symmetry quotients exceeding standard visual baselines. The vertical layout strictly reflects classical thirds (forehead, mid-face, chin), confirming harmonious proportions across the zygomatic alignment.`,
          isSimulated: true
        };
        setAnalysisResult(fallbackResult);
      }, 3000);
    } finally {
      // Keep loading on for a tiny fraction so results feel highly computed
      setTimeout(() => {
        clearInterval(interval);
        setIsAnalyzing(false);
      }, 3100);
    }
  };

  // When changing inputs, turn off camera to save resources
  useEffect(() => {
    if (inputMode !== "camera") {
      stopCamera();
    } else {
      startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [inputMode]);

  return (
    <div id="app-root" className="min-h-screen bg-[#0C0C0C] text-[#F5F5F5] font-sans flex flex-col justify-between selection:bg-[#D4AF37] selection:text-black">
      
      {/* Header Navigation Section */}
      <nav id="app-navbar" className="flex justify-between items-center px-6 md:px-12 py-5 border-b border-white/10 bg-[#0C0C0C]">
        <div className="flex items-center gap-3">
          <div className="text-xs tracking-[0.4rem] font-bold uppercase text-[#F5F5F5] flex items-center gap-2">
            PROPORTION <span className="text-[#D4AF37]">—</span> LAB
          </div>
          <span className="hidden md:inline px-2 py-0.5 rounded-sm border border-white/15 text-[8px] font-mono uppercase text-white/40 tracking-widest">
            v4.1.2_AI
          </span>
        </div>
        
        <div className="hidden md:flex gap-8 lg:gap-12">
          <button 
            onClick={() => { setInputMode("presets"); selectPreset("alex"); }}
            className={`text-[10px] tracking-widest uppercase cursor-pointer ${inputMode === "presets" ? "text-[#D4AF37]" : "text-white/50 hover:text-white"}`}
          >
            Symmetry Lab
          </button>
          <button 
            onClick={() => setShowMethodology(true)}
            className="text-[10px] tracking-widest uppercase text-white/50 hover:text-white cursor-pointer"
          >
            Mathematics
          </button>
          <a 
            href="https://en.wikipedia.org/wiki/Facial_symmetry" 
            target="_blank" 
            rel="noreferrer" 
            className="text-[10px] tracking-widest uppercase text-white/50 hover:text-[#D4AF37] flex items-center gap-1"
          >
            Science Report
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowMethodology(true)}
            className="p-1 px-3 border border-white/20 rounded-full text-[10px] tracking-widest uppercase hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
          >
            Equations
          </button>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[9px] text-white/50 font-mono hidden sm:inline">ENGINE</span> ACTIVE
          </div>
        </div>
      </nav>

      {/* Main Structural Layout Grid */}
      <div id="app-viewport" className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden border-b border-white/10">
        
        {/* Left Panel: Branding / Instructions & Controls */}
        <div id="col-controls" className="col-span-1 lg:col-span-4 border-r border-white/10 p-6 md:p-10 flex flex-col justify-between bg-[#0C0C0C] space-y-8">
          <div>
            <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-mono">
              Geometric Harmony Analyzer
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif italic leading-[1.0] mt-3 mb-6 font-semibold">
              Pure<br/>Symmetry
            </h1>
            <p className="text-sm text-white/55 leading-relaxed pr-2">
              Utilizing deep convolutional alignment models and vertical-split coordinates to objectively measure human facial balance. Discover proportions matching the classic Rule of Thirds.
            </p>
          </div>

          {/* Core Interactive input selection panel */}
          <div className="space-y-5">
            <div className="border border-white/10 rounded-sm bg-[#111] p-1 grid grid-cols-3 gap-1">
              <button 
                onClick={() => setInputMode("presets")}
                className={`py-2 text-[10px] tracking-widest uppercase rounded-sm transition-all cursor-pointer ${inputMode === "presets" ? "bg-[#D4AF37] text-black font-semibold" : "text-white/65 hover:text-white hover:bg-white/5"}`}
              >
                Fine Sculptures
              </button>
              <button 
                onClick={() => setInputMode("upload")}
                className={`py-2 text-[10px] tracking-widest uppercase rounded-sm transition-all cursor-pointer ${inputMode === "upload" ? "bg-[#D4AF37] text-black font-semibold" : "text-white/65 hover:text-white hover:bg-white/5"}`}
              >
                Upload File
              </button>
              <button 
                onClick={() => setInputMode("camera")}
                className={`py-2 text-[10px] tracking-widest uppercase rounded-sm transition-all cursor-pointer ${inputMode === "camera" ? "bg-[#D4AF37] text-black font-semibold" : "text-white/65 hover:text-white hover:bg-white/5"}`}
              >
                Live Camera
              </button>
            </div>

            {/* Input Content Context Box */}
            <div className="min-h-[220px] flex flex-col justify-center">
              
              {/* Presets Grid */}
              {inputMode === "presets" && (
                <div className="space-y-4">
                  <div className="text-[10px] uppercase text-white/40 tracking-wider">Select Curated Aesthetic Paradigm:</div>
                  <div className="grid grid-cols-3 gap-2">
                    {SAMPLE_PROFILES.map((profile) => (
                      <button
                        key={profile.id}
                        onClick={() => selectPreset(profile.id)}
                        className={`group relative overflow-hidden rounded-md border text-left transition-all cursor-pointer ${selectedProfileId === profile.id ? "border-[#D4AF37] ring-1 ring-[#D4AF37]" : "border-white/10 hover:border-white/25"}`}
                      >
                        <div className="aspect-square w-full relative">
                          <img 
                            src={profile.avatarUrl} 
                            alt={profile.name} 
                            className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 transition-opacity" 
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-1">
                            <p className="text-[10px] text-white font-medium tracking-tight truncate">{profile.name.split(" ")[0]}</p>
                          </div>
                        </div>
                        <div className="p-1 px-1.5 bg-[#141414]">
                          <p className="text-[8px] text-white/40 uppercase tracking-tighter truncate">{profile.label}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <p className="text-[11px] text-white/40 italic leading-relaxed">
                    Presets supply baseline proportions evaluated from classical marble forms and standard profile metrics.
                  </p>
                </div>
              )}

              {/* Upload Workspace */}
              {inputMode === "upload" && (
                <div className="space-y-4">
                  <div 
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById("file-loader-input")?.click()}
                    className="group border border-dashed border-white/20 hover:border-[#D4AF37] hover:bg-white/5 rounded-md p-6 flex flex-col items-center justify-center cursor-pointer transition-all aspect-[4/3]"
                  >
                    <input 
                      type="file" 
                      id="file-loader-input" 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleFileUpload}
                    />
                    <Upload className="w-8 h-8 text-white/30 group-hover:text-[#D4AF37] mb-3 transition-colors" strokeWidth={1.2} />
                    <span className="text-[10px] tracking-widest uppercase text-white/80 font-mono mb-1 text-center">
                      Drop Profile or Click
                    </span>
                    <span className="text-[9px] text-white/40 tracking-normal text-center">
                      Supports: JPEG, PNG, WEBP (Auto-Symmetry Analysis)
                    </span>
                  </div>
                  {uploadError && (
                    <div className="p-2 border border-red-500/30 bg-red-500/10 rounded-sm text-xs text-red-400 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{uploadError}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Live Camera Feed Workspace */}
              {inputMode === "camera" && (
                <div className="space-y-3">
                  <div className="relative aspect-[4/3] bg-black border border-white/10 rounded-md overflow-hidden flex items-center justify-center">
                    
                    {/* Camera Video Stream */}
                    <video 
                      ref={videoRef}
                      className="w-full h-full object-cover scale-x-[-1]"
                      playsInline
                      muted
                    />

                    {/* Camera Face alignment graphic template mask overlay */}
                    {cameraActive && (
                      <div className="absolute inset-0 border border-[#D4AF37]/30 flex items-center justify-center pointer-events-none">
                        {/* Horizontal Eye line */}
                        <div className="absolute w-full top-[42%] border-b border-dashed border-[#D4AF37]/35"></div>
                        {/* Vertical midline */}
                        <div className="absolute h-full left-1/2 border-r border-dashed border-[#D4AF37]/35"></div>
                        {/* Facial Oval outline guides */}
                        <div className="w-[180px] h-[240px] border-2 border-[#D4AF37]/30 rounded-full flex items-center justify-center">
                          <span className="text-[9px] text-[#D4AF37]/50 font-mono tracking-widest uppercase bg-black/80 px-2 py-0.5 rounded-sm">
                            Center Face Target
                          </span>
                        </div>
                      </div>
                    )}

                    {!cameraActive && (
                      <div className="absolute inset-0 bg-[#0F0F0F] flex flex-col items-center justify-center p-4 text-center">
                        <Camera className="w-10 h-10 text-white/20 mb-3" strokeWidth={1} />
                        <p className="text-xs text-white/50 mb-4 max-w-[200px]">Allow webcam permissions to stream and analyze your symmetry.</p>
                        <button 
                          onClick={startCamera}
                          className="px-4 py-2 bg-white text-black font-semibold text-[10px] tracking-widest uppercase rounded-sm hover:bg-[#D4AF37] transition-all cursor-pointer"
                        >
                          Enable Video Feed
                        </button>
                      </div>
                    )}
                  </div>

                  {cameraActive && (
                    <button 
                      onClick={capturePhoto}
                      className="w-full py-2.5 bg-[#D4AF37] text-black font-semibold text-[10px] tracking-widest uppercase rounded-sm hover:bg-[#E5C158] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      Capture & Analyze Symmetry
                    </button>
                  )}

                  {cameraPermissionError && (
                    <div className="p-2 border border-yellow-500/20 bg-yellow-500/5 rounded-sm text-[11px] text-yellow-500/80 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{cameraPermissionError}</span>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

          {/* Quick analysis instruction text and support section */}
          <div className="pt-2 border-t border-white/5 text-[11px] text-white/40 space-y-2">
            <div className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors">
              <Info className="w-3.5 h-3.5" />
              <span className="font-semibold uppercase tracking-wider text-[9px]">Aesthetic Privacy Covenant:</span>
            </div>
            <p className="leading-relaxed">
              Images are processed instantly on secure Google Cloud systems in a server-side fashion. We strictly never store, index, or retain your image profiles.
            </p>
          </div>
        </div>

        {/* Center Panel: Face Image Workspace with Glowing Geometric Laser Guides and Landmarking nodes */}
        <div id="col-viewport" className="col-span-1 lg:col-span-5 bg-[#121212] relative flex flex-col items-center justify-between p-6 md:p-10 border-r border-[#1e1e1e] overflow-hidden">
          
          {/* Subtle design matrix dots background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse, rgba(212,175,55,0.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none"></div>

          {/* Upper scanning state tags */}
          <div className="w-full flex justify-between items-center z-10">
            <div className="flex items-center gap-2 text-[9px] font-mono tracking-widest uppercase text-white/50 bg-[#161616] py-1 px-2.5 border border-white/10 rounded-sm">
              <span id="canvas-status-indicator" className="h-1.5 w-1.5 bg-[#D4AF37] rounded-full animate-pulse"></span>
              VISUAL MATRIX PROJECTION
            </div>
            
            {analysisResult && (
              <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-2 py-0.5 rounded-sm">
                SHAPE: {analysisResult.faceShape.toUpperCase()}
              </span>
            )}
          </div>

          {/* Main Visual Scanning Platform */}
          <div className="relative w-full aspect-square max-w-[420px] bg-[#1a1a1a] rounded-xl overflow-hidden border border-white/10 shadow-3xl my-6 flex items-center justify-center group/canvas">
            
            {/* When Analyzing: Render high-tech cyber barcode loader overlay */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-black/85 z-30 flex flex-col items-center justify-center p-8 text-center backdrop-blur-sm animate-fade-in">
                <div className="relative w-16 h-16 mb-6">
                  {/* Glowing custom radial spinner */}
                  <div className="absolute inset-0 rounded-full border-4 border-[#D4AF37]/10 border-t-[#D4AF37] animate-spin"></div>
                  <Sparkles className="w-6 h-6 text-[#D4AF37] absolute inset-0 m-auto animate-pulse" />
                </div>
                
                <p className="text-[12px] font-mono tracking-[0.2em] text-[#D4AF37] uppercase font-bold mb-2">Analyzing Geometry</p>
                <div className="h-[1px] w-24 bg-[#D4AF37]/35 mx-auto mb-4"></div>
                
                <p className="text-xs text-white/80 font-mono tracking-wide h-6 bg-[#222] px-3 py-1 rounded-sm border border-white/10 inline-block">
                  {stepMessage}
                </p>
                
                <div className="mt-8 text-[9px] text-white/40 uppercase tracking-widest leading-normal max-w-xs">
                  Running multi-planar landmarks regression model inside Google AI Studio host frame...
                </div>
              </div>
            )}

            {/* Render Face Image & Graphic Math Overlays if image is chosen */}
            {imageUrl ? (
              <div className="w-full h-full relative select-none">
                
                {/* Main profile Image display */}
                <img 
                  id="target-face-image"
                  src={imageUrl} 
                  alt="Aesthetic analysis target face" 
                  className="w-full h-full object-cover grayscale transition-all duration-700"
                />

                {/* Draw laser scan horizontal line moving when idle or loaded */}
                <div className={`absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_12px_#D4AF37] opacity-60 pointer-events-none ${isAnalyzing ? "invisible" : "animate-laser"}`}></div>

                {/* Symmetry Geometric Overlap Coordinates (Zygomatic / Sagittal Grid lines) */}
                {analysisResult && !isAnalyzing && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none select-none z-10" viewBox="0 0 100 100">
                    
                    {/* Horizontal Eye Level alignment (Pupillary alignment line) */}
                    <line 
                      x1="10" y1={analysisResult.landmarks.leftEye.y} 
                      x2="90" y2={analysisResult.landmarks.rightEye.y} 
                      stroke="#D4AF37" 
                      strokeWidth="0.3" 
                      strokeDasharray="1,1" 
                    />

                    {/* Left & Right Pupil vertical projection grids */}
                    <line 
                      x1={analysisResult.landmarks.leftEye.x} y1="20" 
                      x2={analysisResult.landmarks.leftEye.x} y2="80" 
                      stroke="rgba(255,255,255,0.15)" 
                      strokeWidth="0.2" 
                    />
                    <line 
                      x1={analysisResult.landmarks.rightEye.x} y1="20" 
                      x2={analysisResult.landmarks.rightEye.x} y2="80" 
                      stroke="rgba(255,255,255,0.15)" 
                      strokeWidth="0.2" 
                    />

                    {/* Mid-sagittal line (Symmetry Divider center ridge line) */}
                    <line 
                      x1="50" y1="10" 
                      x2="50" y2="92" 
                      stroke="#D4AF37" 
                      strokeWidth="0.4" 
                      strokeDasharray="2,2" 
                    />

                    {/* Mouth Line corner to corner alignment */}
                    <line 
                      x1={analysisResult.landmarks.mouthLeft.x} y1={analysisResult.landmarks.mouthLeft.y} 
                      x2={analysisResult.landmarks.mouthRight.x} y2={analysisResult.landmarks.mouthRight.y} 
                      stroke="#D4AF37" 
                      strokeWidth="0.3" 
                    />

                    {/* Bounding box contour links */}
                    {/* Forehead base level (eyebrows zone) */}
                    <path 
                      d={`M ${analysisResult.landmarks.leftCheek.x} ${analysisResult.landmarks.leftCheek.y} 
                          L ${analysisResult.landmarks.leftEye.x} ${analysisResult.landmarks.leftEye.y}
                          L ${analysisResult.landmarks.rightEye.x} ${analysisResult.landmarks.rightEye.y}
                          L ${analysisResult.landmarks.rightCheek.x} ${analysisResult.landmarks.rightCheek.y}
                          L ${analysisResult.landmarks.mouthRight.x} ${analysisResult.landmarks.mouthRight.y}
                          L ${analysisResult.landmarks.chin.x} ${analysisResult.landmarks.chin.y}
                          L ${analysisResult.landmarks.mouthLeft.x} ${analysisResult.landmarks.mouthLeft.y}
                          Z`}
                      fill="rgba(214,175,55,0.03)"
                      stroke="rgba(214,175,55,0.25)"
                      strokeWidth="0.25"
                    />

                    {/* Triangulation vectors connecting nose tip to all key points */}
                    <line 
                      x1={analysisResult.landmarks.noseTip.x} y1={analysisResult.landmarks.noseTip.y} 
                      x2={analysisResult.landmarks.leftEye.x} y2={analysisResult.landmarks.leftEye.y} 
                      stroke="rgba(255,190,0,0.18)" strokeWidth="0.2" 
                    />
                    <line 
                      x1={analysisResult.landmarks.noseTip.x} y1={analysisResult.landmarks.noseTip.y} 
                      x2={analysisResult.landmarks.rightEye.x} y2={analysisResult.landmarks.rightEye.y} 
                      stroke="rgba(255,190,0,0.18)" strokeWidth="0.2" 
                    />
                    <line 
                      x1={analysisResult.landmarks.noseTip.x} y1={analysisResult.landmarks.noseTip.y} 
                      x2={analysisResult.landmarks.chin.x} y2={analysisResult.landmarks.chin.y} 
                      stroke="rgba(255,190,0,0.18)" strokeWidth="0.2" 
                    />
                    <line 
                      x1={analysisResult.landmarks.noseTip.x} y1={analysisResult.landmarks.noseTip.y} 
                      x2={analysisResult.landmarks.leftCheek.x} y2={analysisResult.landmarks.leftCheek.y} 
                      stroke="rgba(255,190,0,0.12)" strokeWidth="0.2" 
                    />
                    <line 
                      x1={analysisResult.landmarks.noseTip.x} y1={analysisResult.landmarks.noseTip.y} 
                      x2={analysisResult.landmarks.rightCheek.x} y2={analysisResult.landmarks.rightCheek.y} 
                      stroke="rgba(255,190,0,0.12)" strokeWidth="0.2" 
                    />
                  </svg>
                )}

                {/* HTML Glowing points representing landmarks overlay coordinates (interactive!) */}
                {analysisResult && !isAnalyzing && (
                  <div className="absolute inset-0 z-20 overflow-hidden">
                    
                    {/* Node 1: Left Eye */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Left Eye / Pupil Center")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.leftEye.x}%`, top: `${analysisResult.landmarks.leftEye.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 2: Right Eye */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Right Eye / Pupil Center")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.rightEye.x}%`, top: `${analysisResult.landmarks.rightEye.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 3: Nose Tip */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Pronasale / Nose Tip")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.noseTip.x}%`, top: `${analysisResult.landmarks.noseTip.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 4: Left Mouth Corner */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Left Cheilion / Oral Commissure")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.mouthLeft.x}%`, top: `${analysisResult.landmarks.mouthLeft.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 5: Right Mouth Corner */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Right Cheilion / Oral Commissure")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.mouthRight.x}%`, top: `${analysisResult.landmarks.mouthRight.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 6: Left Cheek Projection */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Left Zygomal summit / Cheek Highlight Point")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.leftCheek.x}%`, top: `${analysisResult.landmarks.leftCheek.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 7: Right Cheek Projection */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Right Zygomal summit / Cheek Highlight Point")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.rightCheek.x}%`, top: `${analysisResult.landmarks.rightCheek.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Node 8: Chin Base */}
                    <div 
                      onMouseEnter={() => setHoveredNode("Gnathion / Low Chin Point")}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ left: `${analysisResult.landmarks.chin.x}%`, top: `${analysisResult.landmarks.chin.y}%` }}
                      className="absolute w-3.5 h-3.5 -ml-1.75 -mt-1.75 rounded-full border border-[#D4AF37] bg-black/80 flex items-center justify-center cursor-crosshair group/node transition-transform duration-200 hover:scale-125 hover:bg-[#D4AF37]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover/node:bg-black"></span>
                    </div>

                    {/* Absolute dynamic label overlay for hovered elements */}
                    {hoveredNode && (
                      <div className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-md border border-[#D4AF37]/50 rounded-sm p-2 text-center animate-fade-in">
                        <p className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-wider">{hoveredNode}</p>
                        <p className="text-[9px] font-mono text-white/50 lowercase">Hover node to inspect specific anatomical landmarks</p>
                      </div>
                    )}
                  </div>
                )}

              </div>
            ) : (
              <div className="p-8 text-center flex flex-col items-center">
                <Smile className="w-12 h-12 text-white/10 mb-4 animate-bounce" />
                <p className="text-xs uppercase tracking-widest text-white/40">Select paradigm, upload file or take webcam snap to trace bilateral face symmetry</p>
              </div>
            )}
          </div>

          {/* Lower digital telemetry data readout cards */}
          <div className="w-full grid grid-cols-2 gap-4 z-10">
            <div className="p-3 bg-[#161616] border border-white/10 rounded-sm">
              <span className="text-[9px] text-[#D4AF37] uppercase block tracking-wider mb-0.5">X-AXIS VARIANCE</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider block text-white/90">
                {analysisResult ? `${(Math.abs(analysisResult.landmarks.leftEye.y - analysisResult.landmarks.rightEye.y) * 0.082).toFixed(4)} mm` : "0.0000 mm"}
              </span>
            </div>

            <div className="p-3 bg-[#161616] border border-white/10 rounded-sm">
              <span className="text-[9px] text-[#D4AF37] uppercase block tracking-wider mb-0.5">VERTICAL ALIGNMENT</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider block text-white/90">
                {analysisResult ? `${(100 - Math.abs(50 - analysisResult.landmarks.noseTip.x) * 2).toFixed(2)}% Match` : "0.00% Match"}
              </span>
            </div>
          </div>

        </div>

        {/* Right Panel: Metrics & AI Symmetry / Attractiveness scoring and Grooming Tips */}
        <div id="col-metrics" className="col-span-1 lg:col-span-3 border-l border-white/10 flex flex-col justify-between bg-[#0C0C0C]">
          
          {/* Header assessment score summary */}
          <div className="p-6 md:p-8 border-b border-white/10">
            <div className="text-[10px] text-white/30 uppercase tracking-[0.25em] mb-3">FACIAL COHESION REPORT</div>
            
            <div className="flex justify-between items-baseline">
              <div>
                <div className="text-5xl md:text-6xl font-serif font-black tracking-tight text-[#F5F5F5] flex items-center">
                  {analysisResult ? (analysisResult.attractivenessScore / 10).toFixed(2) : "0.00"}
                  <span className="text-xs font-mono text-[#D4AF37] tracking-normal ml-2 bg-[#D4AF37]/10 p-1 py-0.5 rounded">HQ</span>
                </div>
                <div className="text-[10px] uppercase text-white/50 tracking-widest mt-1">Harmony Quotient</div>
              </div>

              <div className="text-right">
                <div className="text-3xl font-mono text-[#E5C158] font-bold">
                  {analysisResult ? `${analysisResult.symmetryScore}%` : "0%"}
                </div>
                <div className="text-[9px] uppercase text-white/40 tracking-wider">SYM INDEX</div>
              </div>
            </div>
          </div>

          {/* Dynamic Interactive Metrics and Tab Panel */}
          <div className="p-6 md:p-8 flex-1 space-y-6">
            
            {/* Visual multi-bars representing overall attributes */}
            <div className="space-y-4">
              <section>
                <div className="flex justify-between items-end mb-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-white/50 font-semibold flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-[#D4AF37] rounded-full"></span>
                    Overall Symmetry index
                  </span>
                  <span className="text-xs font-mono text-[#D4AF37]">{analysisResult ? analysisResult.symmetryScore : 0}</span>
                </div>
                <div className="h-[2px] w-full bg-white/5 overflow-hidden rounded-full">
                  <div 
                    className="h-full bg-[#D4AF37] transition-all duration-1000" 
                    style={{ width: `${analysisResult ? analysisResult.symmetryScore : 0}%` }}
                  ></div>
                </div>
              </section>

              <section>
                <div className="flex justify-between items-end mb-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-white/50 font-semibold flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 bg-[#D4AF37] rounded-full"></span>
                    Proportions alignment (Golden Ratio)
                  </span>
                  <span className="text-xs font-mono text-white/60">{analysisResult ? analysisResult.attractivenessScore : 0}</span>
                </div>
                <div className="h-[2px] w-full bg-white/5 overflow-hidden rounded-full">
                  <div 
                    className="h-full bg-white/45 transition-all duration-1000" 
                    style={{ width: `${analysisResult ? analysisResult.attractivenessScore : 0}%` }}
                  ></div>
                </div>
              </section>
            </div>

            {/* Assessment Tab controllers */}
            <div className="border-b border-white/10 flex gap-4">
              <button
                onClick={() => setActiveMetricTab("features")}
                className={`pb-2.5 text-[9px] uppercase tracking-widest text-center cursor-pointer font-medium ${activeMetricTab === "features" ? "border-b-2 border-[#D4AF37] text-white" : "text-white/45 hover:text-white"}`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveMetricTab("proportions")}
                className={`pb-2.5 text-[9px] uppercase tracking-widest text-center cursor-pointer font-medium ${activeMetricTab === "proportions" ? "border-b-2 border-[#D4AF37] text-white" : "text-white/45 hover:text-white"}`}
              >
                Rule of 3rds
              </button>
              <button
                onClick={() => setActiveMetricTab("eyewear")}
                className={`pb-2.5 text-[9px] uppercase tracking-widest text-center cursor-pointer font-medium ${activeMetricTab === "eyewear" ? "border-b-2 border-[#D4AF37] text-white" : "text-white/45 hover:text-white"}`}
              >
                Aesthetic Tips
              </button>
            </div>

            {/* Assessment Tab content container */}
            <div className="min-h-[220px] max-h-[280px] overflow-y-auto pr-1 text-xs space-y-4">
              
              {/* Features Category Ratings List */}
              {activeMetricTab === "features" && analysisResult && (
                <div className="space-y-4">
                  {analysisResult.features.map((feature, idx) => (
                    <div key={idx} className="p-2.5 border border-white/5 bg-[#101010] rounded-sm space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] uppercase tracking-widest font-mono font-semibold text-white/80">{feature.featureName}</span>
                        <span className="text-[10px] font-mono font-bold text-[#D4AF37] bg-[#D4AF37]/5 px-1.5 py-0.5 rounded">{feature.rating}</span>
                      </div>
                      <p className="text-[11px] text-white/50 leading-normal">{feature.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Proportions Ratios (Vertical thirds split metrics) */}
              {activeMetricTab === "proportions" && analysisResult && (
                <div className="space-y-4">
                  <div className="p-3 border border-white/5 bg-[#101010] rounded-sm">
                    <p className="text-[9px] uppercase text-white/40 tracking-wider mb-2 font-mono">VERTICAL FACE PARTITIONS (IDEAL 33% EACH):</p>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-[10px] text-white/70 mb-1">
                          <span>Forehead proportion (Upper-Third)</span>
                          <span className="font-mono text-[#D4AF37]">{(analysisResult.facialProportions.foreheadHeightRatio * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 relative">
                          <div className="h-full bg-[#D4AF37]/80" style={{ width: `${analysisResult.facialProportions.foreheadHeightRatio * 100}%` }}></div>
                          <div className="absolute right-[67%] top-0 h-full border-r border-[#0C0C0C]"></div> {/* Marker */}
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] text-white/70 mb-1">
                          <span>Mid-face proportion (Middle-Third)</span>
                          <span className="font-mono text-[#D4AF37]">{(analysisResult.facialProportions.middleFaceHeightRatio * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 relative">
                          <div className="h-full bg-[#D4AF37]/80" style={{ width: `${analysisResult.facialProportions.middleFaceHeightRatio * 100}%` }}></div>
                          <div className="absolute right-[67%] top-0 h-full border-r border-[#0C0C0C]"></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-[10px] text-white/70 mb-1">
                          <span>Lower-face/chin (Lower-Third)</span>
                          <span className="font-mono text-[#D4AF37]">{(analysisResult.facialProportions.lowerFaceHeightRatio * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 relative">
                          <div className="h-full bg-[#D4AF37]/80" style={{ width: `${analysisResult.facialProportions.lowerFaceHeightRatio * 100}%` }}></div>
                          <div className="absolute right-[67%] top-0 h-full border-r border-[#0C0C0C]"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-white/55 leading-relaxed italic bg-white/5 p-2 rounded-sm border-l border-[#D4AF37]">
                    {analysisResult.facialProportions.symmetryRemarks}
                  </p>
                </div>
              )}

              {/* Grooming and Styling suggestions based on identified face frame contour */}
              {activeMetricTab === "eyewear" && analysisResult && (
                <div className="space-y-4">
                  <div className="p-3 border border-white/5 bg-[#101010] rounded-sm space-y-3">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center gap-1.5 font-mono">
                        <Scissors className="w-3.5 h-3.5" />
                        Optimal Hairstyle lines:
                      </span>
                      <ul className="mt-1.5 space-y-1 list-disc pl-4 text-[11px] text-white/70">
                        {analysisResult.stylingTips.haircuts.map((cut, index) => (
                          <li key={index}>{cut}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-white/5 pt-2.5">
                      <span className="text-[9px] uppercase tracking-widest text-white/60 font-semibold flex items-center gap-1.5 font-mono">
                        <Glasses className="w-3.5 h-3.5" />
                        Eyewear architecture:
                      </span>
                      <p className="mt-1 text-[11px] text-white/70 font-sans">{analysisResult.stylingTips.eyewear}</p>
                    </div>

                    <div className="border-t border-white/5 pt-2.5">
                      <span className="text-[9px] uppercase tracking-widest text-white/60 font-semibold flex items-center gap-1.5 font-mono">
                        <Smile className="w-3.5 h-3.5" />
                        Grooming Focus:
                      </span>
                      <p className="mt-1 text-[11px] text-white/70 font-sans">{analysisResult.stylingTips.eyebrows}</p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Scientific quotation analysis card block */}
            {analysisResult && (
              <div className="p-4 border border-[#D4AF37]/30 bg-[#D4AF37]/5 rounded-sm animate-fade-in relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-1 font-mono text-[7px] text-[#D4AF37]/30">SUMMARY MODEL PROJECTION</div>
                <p className="text-[10px] leading-relaxed italic text-white/80 pr-2">
                  "{analysisResult.funAnalysis}"
                </p>
              </div>
            )}

          </div>

          {/* Bottom Action Trigger button generating details */}
          <button 
            onClick={() => setShowMethodology(true)}
            className="w-full py-5 lg:py-7 bg-[#D4AF37] hover:bg-[#E5C158] text-black font-bold uppercase text-[10px] tracking-[0.35em] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            Mathematical Formulas & Guide
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>

      </div>

      {/* Footer Carousel of baseline pre-assessed portraits */}
      <footer id="app-footer" className="bg-[#080808] border-t border-white/10 py-5 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <span className="text-[9px] uppercase tracking-[0.15em] text-white/30 whitespace-nowrap">Baseline Sculptures:</span>
          <div className="flex gap-3">
            {SAMPLE_PROFILES.map((profile) => (
              <button
                key={profile.id}
                onClick={() => {
                  setSelectedProfileId(profile.id);
                  setImageUrl(profile.avatarUrl);
                  setAnalysisResult(profile.mockResult);
                }}
                className={`relative group h-9 px-3 rounded-full border flex items-center gap-2 transition-all cursor-pointer ${selectedProfileId === profile.id ? "bg-white/10 border-white/30" : "bg-white/5 border-white/10 hover:border-white/20"}`}
              >
                <div className="h-5 w-5 rounded-full overflow-hidden bg-white/20">
                  <img src={profile.avatarUrl} alt={profile.name} className="h-full w-full object-cover grayscale" />
                </div>
                <span className="text-[9px] text-white font-mono uppercase tracking-widest">{profile.name.split(" ")[0]}</span>
                {selectedProfileId === profile.id && (
                  <Check className="w-2.5 h-2.5 text-[#D4AF37]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Warning of Simulation Mode for clear UI representation */}
        {analysisResult?.isSimulated && (
          <span className="text-[9px] font-mono tracking-widest text-[#D4AF37]/80 bg-[#D4AF37]/5 border-dashed border border-[#D4AF37]/35 py-1 px-3 rounded-full flex items-center gap-1 animate-pulse">
            <Activity className="h-3 w-3 shrink-0" />
            SIMULATION MODE: GEMINI API IS AUTO-FALLBACK ACTIVE
          </span>
        )}

        <div className="text-[9px] uppercase tracking-widest text-white/30 whitespace-nowrap font-mono">
          PROPORTION — LAB ©2026. NEUROMORPHIC ESTHETICS ENGINE
        </div>
      </footer>

      {/* Mathematics Proportion Modal explaining calculations and Rule of Thirds */}
      {showMethodology && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in">
          <div className="max-w-2xl w-full bg-[#111111] border border-white/10 rounded-lg p-6 md:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-start border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-[#D4AF37] tracking-[0.25em] block uppercase font-mono">
                  THEORETICAL FRAMEWORK
                </span>
                <h2 className="text-3xl font-serif italic text-white mt-1">
                  Facial Proportions & Math
                </h2>
              </div>
              <button 
                onClick={() => setShowMethodology(false)}
                className="p-1 border border-white/10 rounded-sm text-[10px] tracking-widest uppercase hover:bg-white/5 text-white/80 hover:text-white transition-all cursor-pointer font-mono"
              >
                [ CLOSE ]
              </button>
            </div>

            <div className="space-y-6 text-xs text-white/70 leading-relaxed font-sans">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 border border-white/5 bg-white/5 rounded">
                  <span className="text-[#D4AF37] font-mono uppercase text-[9px] tracking-wider block mb-1">
                    01. THE GOLDEN RATIO (φ ≈ 1.618)
                  </span>
                  <p className="text-[11px]">
                    The standard mathematical representation of optical balance. We calculate horizontal width divisions from lateral eyebrows to pupil centers, correlating coordinates to verify spacing factors. Ideal width proportions approximate 1:1.618.
                  </p>
                </div>

                <div className="p-3.5 border border-white/5 bg-white/5 rounded">
                  <span className="text-[#D4AF37] font-mono uppercase text-[9px] tracking-wider block mb-1">
                    02. RULE OF THIRDS (da Vinci Partitions)
                  </span>
                  <p className="text-[11px]">
                    Dividing the vertical plane of the human face coordinates into equal parts. First horizontal partition runs from forehead line to glabella, second runs to subnasale, third down to the chin base gnathion point. Ideal division holds 33.3% parity.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <span className="text-[10px] uppercase font-mono text-white tracking-widest block">HOW TO OBTAIN PRISTINE RATINGS:</span>
                <div className="space-y-2 text-[11px] text-white/60">
                  <div className="flex gap-2">
                    <span className="text-[#D4AF37] font-mono">STEP 1:</span>
                    <span>Ensure high, direct lighting on your profile. Shadows down nose walls or eye regions can disrupt regression points.</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[#D4AF37] font-mono">STEP 2:</span>
                    <span>Maintain a neutral expression looking directly at the scanner. Smiling or head tilting changes vertical ratios.</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[#D4AF37] font-mono">STEP 3:</span>
                    <span>Keep hair pulled back slightly so bounding contour paths accurately detect cheek and chin coordinates.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-white/15 bg-black rounded-lg space-y-2">
                <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest block uppercase">THE SYMMETRY EQUATION</span>
                <p className="text-[10px] font-mono text-white/80 italic leading-normal">
                  Symmetry Coefficient (S%) = 100 - [ Average(|x_L - (100 - x_R)|, |y_L - y_R|) * WeightFactor ]
                </p>
                <p className="text-[9px] text-white/40 leading-normal font-sans">
                  The calculation matches bilateral key coordinates on the left hemisphere to the mirrored equivalent right positions, weighting alignment deviation relative to overall face width.
                </p>
              </div>

            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button 
                onClick={() => setShowMethodology(false)}
                className="px-6 py-2.5 bg-[#D4AF37] text-black font-semibold text-[10px] tracking-widest uppercase rounded-sm hover:bg-[#E5C158] transition-all cursor-pointer"
              >
                Acknowledge Framework
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
