import { BillingFrequency, IBillingFrequency } from '@/shared/constants/billing-frequency';

interface ToggleProps {
  frequency: IBillingFrequency;
  setFrequency: (frequency: IBillingFrequency) => void;
}

export function Toggle({ frequency, setFrequency }: ToggleProps) {
  return (
    <div className="flex gap-2 mb-12 p-1 bg-secondary rounded-lg">
      {BillingFrequency.map((freq) => (
        <button
          key={freq.value}
          onClick={() => setFrequency(freq)}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
            frequency.value === freq.value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {freq.label}
        </button>
      ))}
    </div>
  );
}
