
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

export function useCamera() {
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("environment");
  const { toast } = useToast();
  const restartOnFacingModeChangeRef = useRef(false);

  type ImageCaptureConstructor = new (track: MediaStreamTrack) => {
    grabFrame: () => Promise<ImageBitmap>;
  };

  const attachStreamToVideo = useCallback(async () => {
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!video || !stream) return;
    if (video.srcObject !== stream) {
      video.srcObject = stream;
    }
    try {
      await video.play();
    } catch {
      // ignore autoplay/play errors; user gesture may be required in some browsers
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      try {
        videoRef.current.srcObject = null;
      } catch { /* ignore */ }
    }
    setIsCameraOn(false);
  }, []);

  const startCamera = useCallback(async () => {
    if (isCameraOn || hasCameraPermission === false) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode }
      });
      streamRef.current = stream;
      setIsCameraOn(true); 
    } catch (error) {
      console.error("Error starting camera:", error);
      toast({
        variant: "destructive",
        title: "Could not start camera",
        description: "Please ensure your camera is not being used by another application or that you have granted permissions.",
      });
      setIsCameraOn(false);
      setHasCameraPermission(false);
    }
  }, [facingMode, hasCameraPermission, isCameraOn, toast]);

  const toggleCamera = useCallback((forceState?: boolean) => {
    const turnOn = forceState ?? !isCameraOn;
    if (turnOn) {
      startCamera();
    } else {
      stopCamera();
    }
  }, [isCameraOn, startCamera, stopCamera]);

  const flipCamera = useCallback(() => {
    restartOnFacingModeChangeRef.current = isCameraOn;
    stopCamera(); 
    setFacingMode(prev => (prev === "user" ? "environment" : "user"));
  }, [isCameraOn, stopCamera]);
  
  useEffect(() => {
    if (!restartOnFacingModeChangeRef.current) return;
    restartOnFacingModeChangeRef.current = false;
    startCamera();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facingMode]);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (hasCameraPermission !== null) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
        setHasCameraPermission(true);
      } catch (error) {
        console.error("Error checking camera permissions:", error);
        setHasCameraPermission(false);
      }
    };
    getCameraPermission();
  }, [hasCameraPermission]);

  useEffect(() => {
    if (isCameraOn) {
      attachStreamToVideo();
    }
  }, [isCameraOn, attachStreamToVideo]);


  const waitForVideoReady = async (timeoutMs = 5000) => {
    const video = videoRef.current;
    if (!video) return false;
    if (video.videoWidth && video.videoHeight && video.readyState >= 3) return true;

    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (video.videoWidth && video.videoHeight && video.readyState >= 3) return true;
      await new Promise(r => setTimeout(r, 50));
    }
    return Boolean(video.videoWidth && video.videoHeight && video.readyState >= 3);
  };

  const captureFrame = useCallback(async () => {
    try {
      const stream = streamRef.current;
      const ImageCaptureCtor = (globalThis as unknown as { ImageCapture?: ImageCaptureConstructor }).ImageCapture;
      if (stream && ImageCaptureCtor) {
        const track = stream.getVideoTracks?.()[0];
        if (track) {
          const imageCapture = new ImageCaptureCtor(track);
          const bitmap = await imageCapture.grabFrame();
          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(bitmap, 0, 0);
            return canvas.toDataURL("image/jpeg");
          }
        }
      }
    } catch {
      // ignore and fallback to video+canvas
    }
    
    if (videoRef.current) {
      const video = videoRef.current;
      const ready = await waitForVideoReady();
      if (!ready) {
        toast({
          variant: "destructive",
          title: "Camera not ready",
          description: "Wait a moment for the video to start, then try again.",
        });
        return null;
      }
      
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        return canvas.toDataURL("image/jpeg");
      }
    }
    return null;
  }, [toast]);


  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return {
    isCameraOn,
    hasCameraPermission,
    videoRef,
    startCamera,
    stopCamera,
    toggleCamera,
    captureFrame,
    flipCamera,
  };
}
