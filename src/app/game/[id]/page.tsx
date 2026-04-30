import { notFound } from 'next/navigation';
import { getPuzzleById, PUZZLES } from '@/data/puzzles';
import GameScreen from '@/components/GameScreen';

export function generateStaticParams() {
  return PUZZLES.map((p) => ({ id: p.id }));
}

export default async function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const puzzle = getPuzzleById(id);
  if (!puzzle) notFound();
  return <GameScreen puzzle={puzzle} />;
}
