'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addWeeks, subWeeks } from 'date-fns';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import WeekView from '@/components/features/journal/week-view';
import TrainingCard from '@/components/features/journal/training-card';
import FeedbackCard from '@/components/features/journal/feedback-card';
import TipsCard from '@/components/features/journal/tips-card';
import TrainingForm from '@/components/features/journal/training-form';
import { useTrainingsByDay, useTrainingInterval, useDeleteTraining, useMarkTrainingComplete } from '@/hooks/use-trainings';
import { useFeedbacksByDay, useDeleteFeedback } from '@/hooks/use-feedbacks';
import { useTips } from '@/hooks/use-tips';
import { formatDate, formatDay, getDaysOfWeek } from '@/lib/utils';

export default function JournalPage() {
  const router = useRouter();
  const today = formatDate(new Date());
  const [selectedDay, setSelectedDay] = useState(today);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [weekCounter, setWeekCounter] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const days = getDaysOfWeek(currentDate);
  const firstDay = days[0].date;
  const lastDay = days[6].date;

  const { data: trainings = [] } = useTrainingsByDay(selectedDay);
  const { data: feedbacks = [] } = useFeedbacksByDay(selectedDay);
  const { data: intervalDates = [] } = useTrainingInterval(firstDay, lastDay);
  const { data: tips = [] } = useTips();
  const deleteTraining = useDeleteTraining();
  const deleteFeedback = useDeleteFeedback();
  const markComplete = useMarkTrainingComplete();

  const datesWithTrainings = intervalDates.map(t => formatDate(new Date(t.date)));
  const tipsFiltered = trainings.length > 0
    ? tips.filter(t => t.type === 'Entraînement')
    : tips.filter(t => t.type === 'Repos');
  const randomTip = tipsFiltered[Math.floor(Math.random() * tipsFiltered.length)];

  const { day, month, numb } = formatDay(selectedDay);
  const editingTraining = trainings.find(t => t.id === editingId);

  const handlePrev = () => {
    const newDate = subWeeks(currentDate, 1);
    setCurrentDate(newDate);
    setWeekCounter(c => c - 1);
    setSelectedDay(formatDate(getDaysOfWeek(newDate)[0]));
  };

  const handleNext = () => {
    const newDate = addWeeks(currentDate, 1);
    setCurrentDate(newDate);
    setWeekCounter(c => c + 1);
    setSelectedDay(formatDate(getDaysOfWeek(newDate)[0]));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
    setWeekCounter(0);
    setSelectedDay(today);
  };

  const handleComplete = async (id: number) => {
    try {
      await markComplete.mutateAsync({ id, isCompleted: true });
      toast.success('Activité validée !');
    } catch {
      toast.error('Une erreur est survenue');
    }
  };

  return (
    <section className="flex flex-col lg:flex-row gap-6 p-6">
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-primary/10 rounded-2xl p-6">
          <h1 className="text-2xl font-bold">{day} {numb} {month}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {trainings.length === 0
              ? 'Aucun entraînement prévu — repos mérité !'
              : `${trainings.length} entraînement${trainings.length > 1 ? 's' : ''} prévu${trainings.length > 1 ? 's' : ''}`}
          </p>
        </div>

        <Button onClick={() => { setEditingId(null); setFormOpen(true); }} className="self-start gap-2">
          <Plus className="h-4 w-4" /> Ajouter une activité
        </Button>

        {feedbacks.map((fb, i) => (
          <motion.div key={fb.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <FeedbackCard
              feedback={fb}
              onDelete={async id => {
                try {
                  await deleteFeedback.mutateAsync(id);
                  toast.success('Feedback supprimé');
                } catch {
                  toast.error('Une erreur est survenue');
                }
              }}
            />
          </motion.div>
        ))}

        {trainings.map((training, i) => (
          <motion.div key={training.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <TrainingCard
              training={training}
              onEdit={id => { setEditingId(id); setFormOpen(true); }}
              onDelete={async id => {
                try {
                  await deleteTraining.mutateAsync(id);
                  toast.success('Entraînement supprimé');
                } catch {
                  toast.error('Une erreur est survenue');
                }
              }}
              onComplete={handleComplete}
            />
          </motion.div>
        ))}

        {randomTip && <TipsCard tip={randomTip} />}
      </div>

      <div className="lg:w-72">
        <WeekView
          days={days}
          selectedDay={selectedDay}
          datesWithTrainings={datesWithTrainings}
          onSelectDay={setSelectedDay}
          onPrev={handlePrev}
          onNext={handleNext}
          weekCounter={weekCounter}
          onToday={handleToday}
          onOpenCalendar={() => {}}
        />
      </div>

      <TrainingForm
        key={editingId ?? 'new'}
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditingId(null); }}
        defaultDate={selectedDay}
        training={editingTraining}
      />
    </section>
  );
}
