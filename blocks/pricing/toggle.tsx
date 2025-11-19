import { BillingFrequency, IBillingFrequency } from '@/common/constants/billing-frequency';

interface ToggleProps {
  frequency: IBillingFrequency;
  setFrequency: (frequency: IBillingFrequency) => void;
}

export function Toggle({ frequency, setFrequency }: ToggleProps) {
  return (
    <div className="flex items-center justify-center mb-12">
      <div className="inline-flex items-center gap-1 p-1 bg-muted rounded-lg border border-border">
        {BillingFrequency.map((freq) => (
          <button
            key={freq.value}
            onClick={() => setFrequency(freq)}
            className={`px-6 py-2.5 rounded-md text-sm font-medium transition-all ${
              frequency.value === freq.value
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {freq.label}
          </button>
        ))}
      </div>
    </div>
  );
}
