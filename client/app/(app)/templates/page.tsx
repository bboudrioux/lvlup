'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import TemplateCard from '@/components/features/template/template-card';
import TemplateForm from '@/components/features/template/template-form';
import { useTemplates, useDeleteTemplate } from '@/hooks/use-templates';

export default function TemplatesPage() {
  const { data: templates = [] } = useTemplates();
  const deleteTemplate = useDeleteTemplate();
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section className="p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mes modèles</h1>
        <Button onClick={() => setFormOpen(true)} size="sm" className="gap-2">
          <Plus className="h-4 w-4" /> Ajouter
        </Button>
      </div>
      {templates.length === 0 && (
        <p className="text-gray-500 text-sm text-center py-8">Aucun modèle enregistré</p>
      )}
      <div className="flex flex-col gap-3">
        {templates.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <TemplateCard
              template={template}
              onDelete={async id => {
                try {
                  await deleteTemplate.mutateAsync(id);
                  toast.success('Modèle supprimé');
                } catch {
                  toast.error('Une erreur est survenue');
                }
              }}
            />
          </motion.div>
        ))}
      </div>
      <TemplateForm open={formOpen} onClose={() => setFormOpen(false)} />
    </section>
  );
}
