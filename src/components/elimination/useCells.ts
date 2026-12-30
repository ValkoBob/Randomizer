import { useMemo } from 'react';
import { fitGrid } from '../../elimination';
import type { Vars } from '../art/kit';
import { useStageSize } from './useStageSize';

type Cell = Parameters<typeof fitGrid>[3];

const PAD = 16;

/** Lays participants out in an even grid that fills the stage, and styles each cell to grow in the middle when it wins. */
export function useCells(count: number, cell: Cell, winnerHeight = 0.62) {
  const [stageRef, stage] = useStageSize();
  const { ratio, caption, gap, maxW, minCaptionW } = cell;

  const grid = useMemo(() => {
    const layout = fitGrid(count, Math.max(1, stage.width - PAD * 2), Math.max(1, stage.height - PAD * 2), {
      ratio,
      caption,
      gap,
      maxW,
      minCaptionW,
    });
    return { ...layout, slots: layout.slots.map(({ x, y }) => ({ x: x + PAD, y: y + PAD })) };
  }, [count, stage, ratio, caption, gap, maxW, minCaptionW]);

  const { slots, w, h, labelled } = grid;
  const grown = Math.max(1, Math.min(2.3, (stage.height * winnerHeight) / Math.max(1, h), (stage.width * 0.56) / Math.max(1, w)));

  const cellStyle = (i: number): Vars => ({
    width: w,
    height: h,
    left: slots[i].x - w / 2,
    top: slots[i].y - h / 2,
    '--to-x': `${stage.width / 2 - slots[i].x}px`,
    '--to-y': `${stage.height / 2 - slots[i].y}px`,
    '--grown': grown,
    '--size': `${w}px`,
  });

  return { stageRef, stage, ready: stage.width > 0, slots, w, h, labelled, bodyHeight: h - (labelled ? caption : 0), cellStyle };
}
