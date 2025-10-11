import type { AnalyzePlantConditionAndGenerateCareTipsOutput } from "@/ai/flows/analyze-plant-condition-and-generate-care-tips";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2, AlertTriangle, Leaf, Droplets, Sun, Bug, HeartPulse, ShoppingCart, Home } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type AnalysisResultProps = {
  result: AnalyzePlantConditionAndGenerateCareTipsOutput;
};

const getIconForTip = (tip: string) => {
  const lowerTip = tip.toLowerCase();
  if (lowerTip.includes('water') || lowerTip.includes('moisture') || lowerTip.includes('soil')) return <Droplets className="h-5 w-5 text-blue-500" />;
  if (lowerTip.includes('sun') || lowerTip.includes('light')) return <Sun className="h-5 w-5 text-yellow-500" />;
  if (lowerTip.includes('pest') || lowerTip.includes('bug') || lowerTip.includes('insect')) return <Bug className="h-5 w-5 text-destructive" />;
  return <Leaf className="h-5 w-5 text-primary" />;
};

export function AnalysisResult({ result }: AnalysisResultProps) {
  const isHealthy = result.diagnosis.toLowerCase().includes("healthy");

  const getBadgeVariant = () => {
    if (isHealthy) return "default";
    if (result.diagnosis.toLowerCase().includes("deficiency")) return "secondary";
    return "destructive";
  };
  
  const careTips = result.careTips.split('\n').map(tip => tip.replace(/^- /, '')).filter(tip => tip.trim() !== '');

  return (
    <div className="w-full space-y-6">
       <div className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold tracking-tighter">{result.plantName}</h2>
        <p className="text-muted-foreground">{result.plantType}</p>
      </div>
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">
              {isHealthy ? "Looking Good!" : "Condition Analysis"}
            </CardTitle>
            <Badge variant={getBadgeVariant()} className="text-sm">
                {isHealthy ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <HeartPulse className="mr-2 h-4 w-4" />}
                {result.diagnosis}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {isHealthy ? (
            <div className="flex flex-col items-center justify-center p-8 text-center bg-secondary rounded-lg">
                <CheckCircle2 className="h-16 w-16 text-primary mb-4"/>
                <p className="text-lg font-medium text-foreground">Your plant looks healthy and happy!</p>
                <p className="text-muted-foreground">Keep up the great care. 🌱</p>
            </div>
          ) : (
            <div>
              <h3 className="mb-4 text-lg font-semibold text-foreground">Recommended Care Tips</h3>
              <ul className="space-y-4">
                {careTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">{getIconForTip(tip)}</div>
                    <span className="text-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex-col items-start gap-4 text-sm">
           <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Important</AlertTitle>
            <AlertDescription>
            Don’t rely completely on AI results. Use them as guidance and confirm with observation before taking any major action.
            </AlertDescription>
          </Alert>
        </CardFooter>
      </Card>
      
      {!isHealthy && (
        <Card>
            <CardHeader>
                <CardTitle>Treatment Recommendations</CardTitle>
                <CardDescription>
                    Here are some additional treatments to help your plant recover and thrive.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="home-made" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="home-made"><Home className="mr-2"/>Home-made</TabsTrigger>
                        <TabsTrigger value="market-product"><ShoppingCart className="mr-2"/>Market-Product</TabsTrigger>
                    </TabsList>
                    <TabsContent value="home-made" className="mt-4">
                        <ul className="space-y-3">
                            {result.recommendations.homeMade.map((item, index) => (
                                <li key={`home-${index}`} className="flex items-start gap-3">
                                    <Leaf className="h-5 w-5 mt-1 text-primary" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </TabsContent>
                    <TabsContent value="market-product" className="mt-4">
                        <ul className="space-y-3">
                            {result.recommendations.marketProduct.map((item, index) => (
                                <li key={`market-${index}`} className="flex items-start gap-3">
                                    <ShoppingCart className="h-5 w-5 mt-1 text-primary" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      )}
       <div className="text-center text-sm text-muted-foreground">
            Please take care of your plants regularly — prevention is the best treatment.
        </div>
    </div>
  );
}
