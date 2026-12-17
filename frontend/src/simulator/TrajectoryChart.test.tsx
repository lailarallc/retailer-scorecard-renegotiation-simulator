import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import path from 'path';
import { render, screen } from '@testing-library/react';
import { TrajectoryChart } from './SimulatorView';
import { calcTrueContribution, projectTrajectory } from '../calculations';
import { formatDollars } from '../constants';
import type { Retailer } from '../types';

function loadRetailers(): Retailer[] {
  const fixturePath = path.resolve(process.cwd(), '..', 'tests', 'fixtures', 'retailer_profiles.json');
  return JSON.parse(readFileSync(fixturePath, 'utf-8')) as Retailer[];
}

// Each trajectory point is the annual contribution at that month's revenue
// run-rate (gross_revenue is annual). The chart must say so; labelling the
// points as plain monthly figures overstated them ~12x (audit 2026-09-23).
describe('TrajectoryChart labelling', () => {
  // Costco: profitable, so the M1 / annual ratio is well away from zero.
  const retailer = loadRetailers().find((r) => r.retailer_id === 'costco')!;

  it('labels the series as annualized contribution, not monthly', () => {
    render(<TrajectoryChart retailer={retailer} overrides={{}} />);
    const svg = screen.getByRole('img');
    expect(svg.getAttribute('aria-label')).toMatch(/annualized contribution/);
  });

  it('prints the M1 point label at the annual run-rate scale', () => {
    const { container } = render(<TrajectoryChart retailer={retailer} overrides={{}} />);
    const m1 = projectTrajectory(retailer, {}, 24)[0];
    const annual = calcTrueContribution(retailer, {});
    // First point label in the SVG is the adjusted-line M1 value.
    const m1Label = container.querySelector('text.traj-point-label');
    expect(m1Label?.textContent).toBe(formatDollars(m1));
    // M1 is one month of growth away from the full-year contribution at base
    // revenue, not a twelfth of it.
    expect(Math.abs(m1 - annual) / Math.abs(annual)).toBeLessThan(0.1);
  });
});
