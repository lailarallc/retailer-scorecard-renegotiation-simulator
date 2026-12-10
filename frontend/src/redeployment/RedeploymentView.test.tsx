import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ComparisonTable } from './RedeploymentView';
import type { PortfolioSummary } from './redeploymentDomain';

const before: PortfolioSummary = {
  total_revenue: 1_000_000,
  total_contribution: 200_000,
  total_working_capital: 50_000,
  retailer_count: 3,
};

function retailersDeltaCell(after: PortfolioSummary): string {
  render(<ComparisonTable before={before} after={after} />);
  const row = screen.getByText('Retailers').closest('tr');
  if (!row) throw new Error('Retailers row not found');
  const cells = row.querySelectorAll('td');
  return cells[cells.length - 1].textContent ?? '';
}

describe('ComparisonTable Retailers delta', () => {
  it('shows a positive change with a single plus sign', () => {
    expect(retailersDeltaCell({ ...before, retailer_count: 5 })).toBe('+2');
  });

  it('shows a negative change with a single minus sign', () => {
    expect(retailersDeltaCell({ ...before, retailer_count: 1 })).toBe('-2');
  });
});
