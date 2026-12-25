"use client";

import { useState } from "react";
import type { Outcomes } from "@/content/resume";

interface SwitchProps {
  label: string;
  options: string[];
  value: number;
  onChange: (index: number) => void;
}

function Switch({ label, options, value, onChange }: SwitchProps) {
  return (
    <div role="group" aria-label={label} className="flex rounded-control border border-rule p-1">
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={index === value}
          onClick={() => onChange(index)}
          className={`min-h-11 rounded-lg px-3.5 text-sm font-medium leading-tight transition-colors sm:px-4 sm:text-base ${
            index === value ? "bg-ink text-paper" : "text-muted hover:text-ink"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

const DOTS = Array.from({ length: 100 }, (_, index) => index);

interface DotPanelProps {
  value: number;
  label: string;
  tone: "good" | "bad";
}

function DotPanel({ value, label, tone }: DotPanelProps) {
  const filled = Math.round(value);

  return (
    <div className="grid grid-cols-2 items-center gap-5 rounded-card bg-surface p-5 sm:gap-7 sm:p-7">
      <div aria-hidden="true" className="grid grid-cols-10 gap-1 sm:gap-1.5">
        {DOTS.map((dot) => (
          <span
            key={dot}
            className={`aspect-square rounded-full transition-colors duration-slow ${
              dot < filled ? (tone === "good" ? "bg-chart" : "bg-accent") : "bg-rule"
            }`}
          />
        ))}
      </div>
      <p>
        <span className={`block font-display text-stat font-bold tabular-nums ${tone === "good" ? "text-chart" : "text-accent"}`}>
          {value.toFixed(1)}%
        </span>
        <span className="mt-1.5 block leading-snug">{label}</span>
      </p>
    </div>
  );
}

interface OutcomeExplorerProps {
  data: Outcomes;
}

// Lets the visitor move a model between hospitals. The table below holds the same numbers for anyone who prefers it.
export default function OutcomeExplorer({ data }: OutcomeExplorerProps) {
  const [hospitalIndex, setHospitalIndex] = useState(0);
  const [modelIndex, setModelIndex] = useState(0);
  const hospital = data.hospitals[hospitalIndex];

  return (
    <div>
      <div className="flex flex-wrap gap-3 print:hidden">
        <Switch
          label="Patients from"
          options={data.hospitals.map(({ name }) => `${name} patients`)}
          value={hospitalIndex}
          onChange={setHospitalIndex}
        />
        <Switch label="Model" options={data.models} value={modelIndex} onChange={setModelIndex} />
      </div>

      <div aria-live="polite" className="mt-5 grid gap-5 lg:grid-cols-2">
        <DotPanel value={hospital.caught[modelIndex]} label={data.caughtLabel} tone="good" />
        <DotPanel value={hospital.alerted[modelIndex]} label={data.alertedLabel} tone="bad" />
      </div>
      <p className="mt-4 text-muted">
        {hospital.takeaway} {data.note}
      </p>

      <details className="mt-2">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-medium text-accent underline underline-offset-4">
          See all the numbers in one table
        </summary>
        <div className="overflow-x-auto pb-2">
          <table className="mt-2 w-full max-w-4xl border-collapse text-left text-sm sm:text-base">
            <thead>
              <tr className="border-b border-rule text-muted">
                <th scope="col" className="py-2 pr-4 font-normal">Patients</th>
                <th scope="col" className="py-2 pr-4 font-normal">Model</th>
                <th scope="col" className="py-2 pr-4 font-normal">Sepsis caught</th>
                <th scope="col" className="py-2 font-normal">False alerts</th>
              </tr>
            </thead>
            <tbody>
              {data.hospitals.map(({ name, caught, alerted }) =>
                data.models.map((model, index) => (
                  <tr key={`${name}-${model}`} className="border-b border-rule">
                    <th scope="row" className="py-2.5 pr-4 font-medium">{name}</th>
                    <td className="py-2.5 pr-4">{model}</td>
                    <td className="py-2.5 pr-4 tabular-nums">{caught[index].toFixed(1)}%</td>
                    <td className="py-2.5 tabular-nums">{alerted[index].toFixed(1)}%</td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
