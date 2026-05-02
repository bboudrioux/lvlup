import { Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import type { Tip } from '@/hooks/use-tips';

export default function TipsCard({ tip }: { tip: Tip }) {
  return (
    <Card className="border-dashed">
      <CardContent className="p-4 flex gap-3">
        <Lightbulb className="h-5 w-5 text-[#F9B023] shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-semibold text-[#F9B023] mb-1">{tip.type}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{tip.content}</p>
        </div>
      </CardContent>
    </Card>
  );
}
