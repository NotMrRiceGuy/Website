import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';
import React from 'react';

describe('App Component', () => {
  it('renders the name David Lopez', () => {
    render(<App />);
    const nameElements = screen.getAllByText(/David Lopez/i);
    expect(nameElements.length).toBeGreaterThan(0);
    expect(nameElements[0]).toBeInTheDocument();
  });

  it('renders the Rice University education entry', () => {
    render(<App />);
    const universityElement = screen.getAllByText(/Rice University/i);
    expect(universityElement.length).toBeGreaterThan(0);
  });
});
