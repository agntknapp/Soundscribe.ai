import { Card, CardHeader, CardBody, CardFooter, Button, Chip } from '@heroui/react';
import { Lock } from 'lucide-react';
import { WorkspaceModule } from '@/config/modules';

interface ModuleCardProps {
  module: WorkspaceModule;
}

export default function ModuleCard({ module }: ModuleCardProps) {
  const Icon = module.icon;

  return (
    <Card
      isBlurred
      className="h-[400px] w-full bg-zinc-900/50 border-white/10 relative overflow-hidden"
    >
      <CardHeader className="flex gap-3 items-center">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex flex-col">
          <p className="text-lg font-semibold text-white">{module.title}</p>
        </div>
      </CardHeader>

      <CardBody>
        <p className="text-zinc-400 text-base">
          {module.description}
        </p>
      </CardBody>

      <CardFooter>
        {module.status === 'active' && (
          <Button color="primary" variant="shadow" fullWidth>
            Open Module
          </Button>
        )}
      </CardFooter>

      {/* Lock Overlay */}
      {module.status === 'locked' && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
          <div className="p-4 bg-zinc-800/50 rounded-full mb-4">
            <Lock className="w-12 h-12 text-zinc-400" />
          </div>
          <p className="text-white font-semibold mb-2">Premium Feature</p>
          <p className="text-zinc-400 text-sm mb-6">Upgrade to unlock</p>
          <Button color="primary" variant="shadow" size="lg">
            Upgrade Now
          </Button>
        </div>
      )}

      {/* Soon Overlay */}
      {module.status === 'soon' && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center z-10">
          <Chip
            color="secondary"
            variant="shadow"
            size="lg"
            className="text-base font-bold px-6 py-6"
          >
            Coming Soon
          </Chip>
        </div>
      )}
    </Card>
  );
}
