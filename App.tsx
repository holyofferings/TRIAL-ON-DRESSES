import React, { useState, useEffect } from 'react';
import { AppStep, DressColor, DressSize, TryOnState } from './types';
import { DRESS_OPTIONS } from './constants';
import { generateTryOnImage, generateFashionVideo, fileToBase64 } from './services/aiService';
import { Button } from './components/Button';
import { StepIndicator } from './components/StepIndicator';
import { Upload, Check, X, RotateCcw, Download, Sparkles, Shirt, Ruler, ArrowRight, Video } from 'lucide-react';

const App = () => {
  const [state, setState] = useState<TryOnState>({
    step: AppStep.HERO,
    userImage: null,
    userImagePreview: null,
    selectedSize: null,
    selectedDress: null,
    generatedImage: null,
    generatedVideoUrl: null,
    error: null,
  });

  // Ensure user has API key for the video part if they reach it
  useEffect(() => {
    const checkAuth = async () => {
      const w = window as any;
      if (w.aistudio && !await w.aistudio.hasSelectedApiKey()) {
        // We do this check quietly to ensure we have context if needed later
      }
    };
    checkAuth();
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const preview = URL.createObjectURL(file);
      setState(prev => ({
        ...prev,
        userImage: file,
        userImagePreview: preview,
        step: AppStep.CONFIG,
        error: null
      }));
    }
  };

  const handleStart = async () => {
    // Proactively check for API key to prevent 403 errors later
    const w = window as any;
    if (w.aistudio) {
      try {
        const hasKey = await w.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          await w.aistudio.openSelectKey();
        }
      } catch (e) {
        console.error("Error checking API key:", e);
      }
    }
    setState(prev => ({ ...prev, step: AppStep.UPLOAD }));
  };

  const handleGeneratePreview = async () => {
    if (!state.userImage || !state.selectedDress || !state.selectedSize) {
      setState(prev => ({ ...prev, error: "Please complete all selections." }));
      return;
    }

    const selectedDressOption = DRESS_OPTIONS.find(d => d.id === state.selectedDress);
    if (!selectedDressOption) return;

    setState(prev => ({ ...prev, step: AppStep.GENERATING_PREVIEW, error: null }));

    try {
      const base64 = await fileToBase64(state.userImage);
      // Pass the specific prompt description for better accuracy
      const resultImage = await generateTryOnImage(base64, selectedDressOption.promptDescription, state.selectedSize);

      setState(prev => ({
        ...prev,
        generatedImage: resultImage,
        step: AppStep.PREVIEW_REVIEW
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        step: AppStep.CONFIG,
        error: "Failed to generate preview. Please try a different photo or check your connection."
      }));
    }
  };

  const handleGenerateVideo = async () => {
    if (!state.generatedImage || !state.selectedDress) return;

    const selectedDressOption = DRESS_OPTIONS.find(d => d.id === state.selectedDress);
    if (!selectedDressOption) return;

    setState(prev => ({ ...prev, step: AppStep.GENERATING_VIDEO, error: null }));

    try {
      const videoUrl = await generateFashionVideo(state.generatedImage, selectedDressOption.promptDescription);

      setState(prev => ({
        ...prev,
        generatedVideoUrl: videoUrl,
        step: AppStep.COMPLETED
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        step: AppStep.PREVIEW_REVIEW,
        error: "Failed to generate video. Please try again."
      }));
    }
  };

  const handleRestart = () => {
    setState(prev => ({
      step: AppStep.HERO,
      userImage: null,
      userImagePreview: null,
      selectedSize: null,
      selectedDress: null,
      generatedImage: null,
      generatedVideoUrl: null,
      error: null
    }));
  };

  const handleTryAnotherDress = () => {
    // Go back to dress selection but keep the uploaded user image
    setState(prev => ({
      ...prev,
      step: AppStep.CONFIG,
      selectedSize: null,
      selectedDress: null,
      generatedImage: null,
      generatedVideoUrl: null,
      error: null
    }));
  };

  const handleBadFeedback = () => {
    // User wasn't happy with the preview image
    setState(prev => ({
      ...prev,
      step: AppStep.CONFIG,
      error: "Let's adjust the settings and try again."
    }));
  };

  // --- Render Sections ---

  const renderHero = () => (
    <div className="flex flex-col items-center justify-center min-h-[90vh] text-center px-4 animate-in fade-in zoom-in duration-700 overflow-hidden relative">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900/5 text-stone-600 text-sm font-medium mb-8 z-10">
        <Sparkles className="w-4 h-4 text-amber-500" />
        <span>Powered by Nano Banana Pro & Veo</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-stone-900 mb-6 max-w-4xl z-10">
        Experience Fashion <br />
        <span className="serif italic text-stone-500">Before You Buy</span>
      </h1>

      <p className="text-lg md:text-xl text-stone-600 mb-10 max-w-2xl leading-relaxed z-10">
        Upload your photo, choose a designer dress, and watch yourself model it in a cinematic video.
      </p>

      <Button onClick={handleStart} className="h-14 px-10 text-lg z-10 shadow-xl shadow-stone-900/10 hover:shadow-stone-900/20">
        Start Virtual Try-On
      </Button>

      {/* Hero Image Showcase - Card Stack */}
      <div className="mt-16 relative w-full max-w-sm h-[500px] mx-auto perspective-1000 group">
        {/* Background Card (Yellow) */}
        <div className="absolute top-4 left-1/2 -translate-x-[40%] w-72 h-[450px] bg-white p-3 rounded-[2rem] shadow-xl rotate-[12deg] z-0 opacity-80 transition-all duration-700 group-hover:translate-x-[20%] group-hover:rotate-[15deg] border border-stone-100">
          <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-stone-100">
            <img src={DRESS_OPTIONS[2].imageSrc} alt="Yellow Dress" className="w-full h-full object-cover opacity-90" />
          </div>
        </div>

        {/* Middle Card (Blue) */}
        <div className="absolute top-2 left-1/2 -translate-x-[60%] w-72 h-[450px] bg-white p-3 rounded-[2rem] shadow-xl rotate-[-8deg] z-10 transition-all duration-700 group-hover:-translate-x-[80%] group-hover:rotate-[-12deg] border border-stone-100">
          <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-stone-100">
            <img src={DRESS_OPTIONS[0].imageSrc} alt="Blue Dress" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Foreground Card (Red - Featured) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-[450px] bg-white p-3 rounded-[2rem] shadow-2xl rotate-[-2deg] z-20 transition-all duration-700 hover:scale-105 hover:rotate-0 hover:z-30 border border-stone-100">
          <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-stone-100 relative">
            <img src={DRESS_OPTIONS[1].imageSrc} alt="Red Dress" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white text-left">
              <p className="font-serif italic text-lg">Red Floral Suit</p>
              <p className="text-xs opacity-80">Collection 2024</p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-rose-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-3xl"></div>
      </div>
    </div>
  );

  const renderUpload = () => (
    <div className="max-w-2xl mx-auto py-12 px-4 animate-in slide-in-from-bottom-8 duration-500">
      <h2 className="text-3xl font-bold text-center mb-2">First, we need a photo</h2>
      <p className="text-stone-500 text-center mb-8">Upload a front-facing photo with good lighting.</p>

      <div className="bg-white p-8 rounded-3xl border-2 border-dashed border-stone-200 hover:border-stone-400 transition-colors cursor-pointer text-center relative group">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex flex-col items-center justify-center gap-4 py-12 group-hover:scale-105 transition-transform">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
            <Upload size={32} />
          </div>
          <div>
            <span className="text-lg font-medium block">Click to upload</span>
            <span className="text-sm text-stone-400">JPG or PNG up to 10MB</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <Button variant="ghost" onClick={handleRestart}>Cancel</Button>
      </div>
    </div>
  );

  const renderConfig = () => (
    <div className="max-w-4xl mx-auto py-12 px-4 animate-in slide-in-from-bottom-8 duration-500 flex flex-col md:flex-row gap-8">
      {/* Left: Preview */}
      <div className="w-full md:w-1/3">
        <div className="sticky top-8">
          <h3 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-4">Your Photo</h3>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-sm relative">
            {state.userImagePreview && (
              <img src={state.userImagePreview} alt="User" className="w-full h-full object-cover" />
            )}
          </div>
          <button onClick={() => setState(prev => ({ ...prev, step: AppStep.UPLOAD }))} className="mt-4 text-xs text-stone-500 hover:text-stone-900 underline">
            Change photo
          </button>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="w-full md:w-2/3 flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Customize the Look</h2>
          <p className="text-stone-500">Select the dress and size for your try-on.</p>
        </div>

        {/* Error Message */}
        {state.error && (
          <div className="bg-rose-50 text-rose-600 px-4 py-3 rounded-xl text-sm border border-rose-100 flex items-center gap-2">
            <X size={16} /> {state.error}
          </div>
        )}

        {/* Dress Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Shirt size={18} className="text-stone-400" />
            <span className="font-semibold">Select Dress</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DRESS_OPTIONS.map((dress) => (
              <div
                key={dress.id}
                onClick={() => setState(prev => ({ ...prev, selectedDress: dress.id }))}
                className={`cursor-pointer rounded-xl border-2 transition-all duration-200 overflow-hidden relative group
                            ${state.selectedDress === dress.id ? 'border-stone-900 ring-2 ring-stone-900 ring-offset-2' : 'border-stone-200 hover:border-stone-300'}
                        `}
              >
                <div className="aspect-[3/4] bg-stone-100 relative">
                  <img src={dress.imageSrc} alt={dress.name} className="w-full h-full object-cover" />
                  {/* Overlay for selection */}
                  <div className={`absolute inset-0 bg-black/10 transition-opacity ${state.selectedDress === dress.id ? 'opacity-0' : 'opacity-0 group-hover:opacity-10'}`}></div>
                </div>
                <div className="p-3 bg-white">
                  <p className="font-medium text-sm truncate">{dress.name}</p>
                </div>
                {state.selectedDress === dress.id && (
                  <div className="absolute top-2 right-2 bg-stone-900 text-white rounded-full p-1 shadow-md">
                    <Check size={12} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Size Selection */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Ruler size={18} className="text-stone-400" />
            <span className="font-semibold">Select Size</span>
          </div>
          <div className="flex gap-4">
            {[DressSize.S, DressSize.M, DressSize.L].map((size) => (
              <button
                key={size}
                onClick={() => setState(prev => ({ ...prev, selectedSize: size }))}
                className={`w-16 h-16 rounded-full flex items-center justify-center text-lg font-medium transition-all
                            ${state.selectedSize === size
                    ? 'bg-stone-900 text-white shadow-lg scale-110'
                    : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'}
                        `}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-stone-200">
          <Button
            onClick={handleGeneratePreview}
            disabled={!state.selectedDress || !state.selectedSize}
            className="w-full md:w-auto text-lg"
          >
            Generate Preview <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  const renderPreviewReview = () => (
    <div className="max-w-2xl mx-auto py-12 px-4 flex flex-col items-center text-center animate-in zoom-in-95 duration-500">
      <h2 className="text-3xl font-bold mb-2">Here is your look</h2>
      <p className="text-stone-500 mb-8">Does this fit your expectation?</p>

      <div className="relative w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl shadow-stone-900/10 bg-white border border-stone-100 mb-10">
        {state.generatedImage ? (
          <img src={state.generatedImage} alt="Generated Preview" className="w-full h-auto" />
        ) : (
          <div className="w-full aspect-[3/4] bg-stone-100 animate-pulse" />
        )}

        <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between border border-white/20 shadow-lg">
          <div className="text-left">
            <p className="text-xs font-semibold uppercase text-stone-400">Wearing</p>
            <p className="font-serif font-medium text-stone-900 truncate max-w-[120px]">
              {DRESS_OPTIONS.find(d => d.id === state.selectedDress)?.name || 'Dress'}
            </p>
          </div>
          <div className="h-8 w-[1px] bg-stone-200"></div>
          <div className="text-right">
            <p className="text-xs font-semibold uppercase text-stone-400">Size</p>
            <p className="font-serif font-medium text-stone-900">{state.selectedSize}</p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 w-full justify-center max-w-sm">
        <Button
          variant="outline"
          onClick={handleBadFeedback}
          className="flex-1 border-rose-200 text-rose-700 hover:bg-rose-50 hover:border-rose-300"
        >
          <X className="mr-2" size={18} /> Bad
        </Button>
        <Button
          onClick={handleGenerateVideo}
          className="flex-1 bg-green-600 hover:bg-green-700 focus:ring-green-600"
        >
          <Check className="mr-2" size={18} /> Good
        </Button>
      </div>
      <p className="mt-4 text-xs text-stone-400">
        Click "Good" to generate a cinematic video (Kling/Veo).
      </p>
    </div>
  );

  const renderCompleted = () => (
    <div className="max-w-4xl mx-auto py-12 px-4 flex flex-col items-center animate-in slide-in-from-bottom-10 duration-700">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
        <Sparkles size={32} />
      </div>
      <h2 className="text-4xl font-bold mb-4 serif text-center">You look stunning!</h2>
      <p className="text-stone-500 mb-12 text-center max-w-lg">
        Your virtual try-on video is ready. Download it below or try another dress.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {/* Final Video Card */}
        <div className="rounded-3xl overflow-hidden bg-black shadow-2xl relative aspect-[9/16] md:aspect-auto">
          {state.generatedVideoUrl && (
            <video
              src={state.generatedVideoUrl}
              autoPlay
              loop
              muted
              controls
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Actions Card */}
        <div className="flex flex-col justify-center gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Share your look</h3>
            <p className="text-sm text-stone-500 mb-4">Download the MP4 to share on Instagram or TikTok.</p>
            <a
              href={state.generatedVideoUrl || '#'}
              download="lumina-tryon.mp4"
              className="w-full"
            >
              <Button className="w-full">
                <Download className="mr-2" size={18} /> Download Video
              </Button>
            </a>
          </div>

          <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200">
            <h3 className="font-semibold text-lg mb-2">Not quite right?</h3>
            <p className="text-sm text-stone-500 mb-4">Try a different size or color.</p>
            <Button variant="outline" onClick={handleTryAnotherDress} className="w-full">
              <RotateCcw className="mr-2" size={18} /> Try Another Dress
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLoading = (message: string) => (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-xl z-50 flex flex-col items-center justify-center text-center p-4">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-stone-100 border-t-stone-900 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="text-stone-900 animate-pulse" size={24} />
        </div>
      </div>
      <h3 className="text-2xl font-bold mt-8 mb-2">Magic is happening</h3>
      <p className="text-stone-500 max-w-xs">{message}</p>
      {state.step === AppStep.GENERATING_VIDEO && (
        <p className="text-xs text-stone-400 mt-8">Generating video with AI... This might take up to a minute.</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <nav className="border-b border-stone-100 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleRestart}>
            <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center text-white font-serif font-bold text-lg">L</div>
            <span className="font-serif font-semibold text-xl tracking-tight">Lumina</span>
          </div>
          {state.step !== AppStep.HERO && (
            <Button variant="ghost" size="sm" onClick={handleRestart}>
              <RotateCcw size={16} className="mr-2" /> Reset
            </Button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="mt-8">
        {state.step !== AppStep.HERO && <StepIndicator step={state.step} />}

        {state.step === AppStep.HERO && renderHero()}
        {state.step === AppStep.UPLOAD && renderUpload()}
        {state.step === AppStep.CONFIG && renderConfig()}
        {state.step === AppStep.GENERATING_PREVIEW && renderLoading("We are stitching the dress onto your photo using Nano Banana Pro...")}
        {state.step === AppStep.PREVIEW_REVIEW && renderPreviewReview()}
        {state.step === AppStep.GENERATING_VIDEO && renderLoading("Creating a cinematic video of you in the dress using generative video AI...")}
        {state.step === AppStep.COMPLETED && renderCompleted()}
      </main>
    </div>
  );
};

export default App;