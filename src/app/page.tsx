"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { analyzePlant } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { UploadCloud, X, Loader2, ArrowLeft } from "lucide-react";
import { AnalysisResult } from "@/components/plant-dr/analysis-result";
import { SyringeIcon } from "@/components/icons/syringe-icon";

const initialState = { data: null, error: null };

function SubmitButton({ isEnabled }: { isEnabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || !isEnabled} className="w-full" size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        "Analyze Plant"
      )}
    </Button>
  );
}

export default function Home() {
  const [state, formAction] = useFormState(analyzePlant, initialState);
  const { pending } = useFormStatus();
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [showResult, setShowResult] = useState(false);

  const isButtonEnabled = !!imagePreview || description.trim() !== "";

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: state.error,
      });
      setShowResult(false);
    }
    if (state.data) {
      setShowResult(true);
    }
  }, [state, toast]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleReset = () => {
    formRef.current?.reset();
    clearImage();
    setDescription("");
    setShowResult(false);
    // A soft reset to allow a new analysis without a full page reload.
    // We can enhance this to fully clear the form state if needed.
    initialState.data = null;
    initialState.error = null;
  };
  
  if (showResult && state.data && !pending) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <AnalysisResult result={state.data} />
        <div className="mt-8 flex justify-center">
          <Button onClick={handleReset} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Diagnose Another Plant
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 sm:py-16">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-3">
          <SyringeIcon className="h-14 w-14 text-primary" />
          <h1 className="text-5xl font-bold tracking-tighter text-foreground sm:text-6xl">
            AI Plant Dr.
          </h1>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Is your plant feeling under the weather? Upload a photo, and our AI
          will diagnose its health and provide expert care tips.
        </p>
      </div>

      <Card className="mt-8 overflow-hidden shadow-sm">
        <CardContent className="p-6">
          <form action={formAction} ref={formRef} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="plant-image" className="font-medium text-foreground">
                Plant Photo
              </label>
              <div
                className="group relative cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? (
                  <>
                    <Image
                      src={imagePreview}
                      alt="Plant preview"
                      width={600}
                      height={400}
                      className="h-64 w-full rounded-md border-2 border-dashed border-border object-cover"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute right-2 top-2 h-8 w-8 rounded-full opacity-0 shadow-md transition-opacity group-hover:opacity-100"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearImage();
                      }}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Clear image</span>
                    </Button>
                  </>
                ) : (
                  <div className="flex h-64 w-full flex-col items-center justify-center rounded-md border-2 border-dashed border-border bg-card transition-colors hover:border-primary hover:bg-secondary/50">
                    <UploadCloud className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 font-medium text-foreground">
                      Click or drag to upload an image
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG, or WEBP. Max 5MB.
                    </p>
                  </div>
                )}
                <input
                  id="plant-image"
                  name="image"
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleImageChange}
                  accept="image/png, image/jpeg, image/webp"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="font-medium text-foreground">
                Optional: Describe Symptoms
              </label>
              <Textarea
                id="description"
                name="description"
                placeholder="e.g., leaves are turning yellow, brown spots on the edges..."
                className="min-h-[100px] resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <SubmitButton isEnabled={isButtonEnabled} />
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
