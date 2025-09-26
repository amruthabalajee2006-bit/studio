'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

type ChecklistItem = {
  id: string;
  label: string;
};

type ChecklistGroup = {
  title: string;
  items: ChecklistItem[];
};

const checklistData: ChecklistGroup[] = [
  {
    title: 'Basic Survival',
    items: [
      { id: 'shelter', label: 'Build or find shelter' },
      { id: 'fire', label: 'Make a fire' },
      { id: 'water', label: 'Find and purify a water source' },
      {
        id: 'signal',
        label: 'Create signals for help (e.g., signal mirror, smoke)',
      },
    ],
  },
  {
    title: 'First Aid Kit Check',
    items: [
      { id: 'bandages', label: 'Assorted adhesive bandages' },
      { id: 'gauze', label: 'Sterile gauze pads' },
      { id: 'tape', label: 'Adhesive tape' },
      { id: 'antiseptic', label: 'Antiseptic wipes' },
      { id: 'painkillers', label: 'Pain relievers (e.g., ibuprofen)' },
      { id: 'epipen', label: 'Epinephrine auto-injector (if prescribed)' },
      { id: 'tweezers', label: 'Tweezers' },
    ],
  },
  {
    title: 'Patient Assessment',
    items: [
      { id: 'check-scene', label: 'Check the scene for safety' },
      { id: 'check-response', label: 'Check for responsiveness' },
      { id: 'check-breathing', label: 'Check for breathing' },
      { id: 'check-bleeding', label: 'Check for severe bleeding' },
    ],
  },
];

export function ChecklistItems() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const handleCheckedChange = (id: string, checked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [id]: checked }));
  };

  return (
    <div className="space-y-6">
      {checklistData.map((group) => (
        <div key={group.title}>
          <h2 className="mb-3 text-xl font-semibold font-headline">
            {group.title}
          </h2>
          <div className="space-y-3">
            {group.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center space-x-3 rounded-lg border bg-background p-3 transition-colors hover:bg-secondary"
              >
                <Checkbox
                  id={item.id}
                  checked={checkedItems[item.id] || false}
                  onCheckedChange={(checked) =>
                    handleCheckedChange(item.id, checked as boolean)
                  }
                  aria-label={item.label}
                />
                <Label
                  htmlFor={item.id}
                  className="cursor-pointer text-base"
                >
                  {item.label}
                </Label>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
