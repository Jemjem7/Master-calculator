import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Coins, ArrowRight, AlertCircle, Sparkles } from "lucide-react";

interface Breakdown {
  [key: number]: number;
}

const DENOMINATIONS = [1000, 500, 200, 100, 50, 20, 10, 5, 1];

const ChangeCalculator = () => {
  const [amountGiven, setAmountGiven] = useState("");
  const [price, setPrice] = useState("");
  const [change, setChange] = useState<number | null>(null);
  const [breakdown, setBreakdown] = useState<Breakdown | null>(null);
  const [detailed, setDetailed] = useState<string>("");
  const [error, setError] = useState<string>("");

  const calculateBreakdown = (changeAmount: number): Breakdown => {
    const result: Breakdown = {};
    let remaining = changeAmount;

    for (const d of DENOMINATIONS) {
      const count = Math.floor(remaining / d);
      if (count > 0) {
        result[d] = count;
        remaining -= d * count;
      }
    }

    return result;
  };

  const handleCalculate = () => {
    setError("");
    setChange(null);
    setBreakdown(null);
    setDetailed("");

    const given = parseInt(amountGiven);
    const itemPrice = parseInt(price);

    if (isNaN(given) || isNaN(itemPrice)) {
      setError("Please enter valid numbers.");
      return;
    }

    if (given < itemPrice) {
      setError("Insufficient amount. Customer needs more money.");
      return;
    }

    const changeAmount = given - itemPrice;
    const breakdownResult = calculateBreakdown(changeAmount);

    const detailedList: string[] = [];
    for (const [d, count] of Object.entries(breakdownResult)) {
      detailedList.push(...Array(count).fill(d));
    }

    setChange(changeAmount);
    setBreakdown(breakdownResult);
    setDetailed(detailedList.join(" + "));
  };

  const handleReset = () => {
    setAmountGiven("");
    setPrice("");
    setChange(null);
    setBreakdown(null);
    setDetailed("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative">
        {/* Main Card */}
        <div className="bg-card rounded-3xl p-8 shadow-soft relative overflow-hidden">
          {/* Glow effect at top */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary mb-4 animate-float">
              <Coins className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Change Calculator
            </h1>
            <p className="text-muted-foreground text-sm">
              Calculate change breakdown in seconds
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Amount Given
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  ₱
                </span>
                <Input
                  type="number"
                  value={amountGiven}
                  onChange={(e) => setAmountGiven(e.target.value)}
                  placeholder="0.00"
                  className="pl-8"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">
                Item Price
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  ₱
                </span>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="pl-8"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="calculator"
                size="lg"
                className="flex-1"
                onClick={handleCalculate}
              >
                Calculate
                <ArrowRight className="w-4 h-4" />
              </Button>
              {(change !== null || error) && (
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleReset}
                  className="px-6"
                >
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 animate-scale-in">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            </div>
          )}

          {/* Results */}
          {change !== null && breakdown && (
            <div className="mt-6 space-y-4 animate-slide-up">
              {/* Change Amount */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-secondary to-secondary/50 border border-border/50">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm font-medium">
                    Change Due
                  </span>
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <p className="text-3xl font-bold text-gradient mt-1">
                  ₱{change.toLocaleString()}
                </p>
              </div>

              {/* Breakdown */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="w-1 h-4 rounded-full bg-primary" />
                  Breakdown
                </h3>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(breakdown).map(([denom, count], index) => (
                    <div
                      key={denom}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border/50 animate-scale-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span className="text-primary font-semibold">₱{denom}</span>
                      <span className="text-muted-foreground">×</span>
                      <span className="text-foreground font-medium">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detailed Sum */}
              {detailed && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-4 rounded-full bg-primary" />
                    Detailed Sum
                  </h3>
                  <p className="text-sm text-muted-foreground bg-secondary/50 p-4 rounded-xl font-mono break-all">
                    {detailed}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Philippine Peso (₱) Denomination Calculator
        </p>
      </div>
    </div>
  );
};

export default ChangeCalculator;
