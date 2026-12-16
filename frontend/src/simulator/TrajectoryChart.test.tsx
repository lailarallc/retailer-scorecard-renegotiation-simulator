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
  const retailer = loadRetailers()[0];

  it('labels the series as annualized contribution, not monthly', () => {
    render(<TrajectoryChart retailer={retailer} overrides={{}} />);
    const svg = screen.getByRole('img');
    expect(svg.getAttribute('aria-label')).toMatch(/annualized contribution/);
  });

  it('prints the M1 point at the annual run-rate scale the engine returns', () => {
    render(<TrajectoryChart retailer={retailer} overrides={{}} />);
    const m1 = projectTrajectory(retailer, {}, 24)[0];
    const annual = calcTrueContribution(retailer, {});
    expect(screen.getAllByText(formatDollars(m1)).length).toBeGreaterThan(0);
    // Annual scale: M1 is one month of growth away from the full-year
    // contribution at base revenue, not a twelfth of it.
    expect(m1 / annual).toBeGreaterThan(0.9);
    expect(m1 / annual).toBeLessThan(1.1);
  });
});
