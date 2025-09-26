import {
  Bone,
  Thermometer,
  Wind,
  Droplets,
  CloudDrizzle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SnakeIcon } from '@/components/icons';

export type Guide = {
  id: string;
  title: string;
  category: 'injury' | 'illness';
  Icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
  description: string;
  steps: { title: string; content: string }[];
};

export const guides: Guide[] = [
  {
    id: 'snake-bites',
    title: 'Snake Bites',
    category: 'injury',
    Icon: SnakeIcon,
    description: 'How to respond to a venomous snake bite in the wild.',
    steps: [
      {
        title: 'Stay Calm and Move Away',
        content:
          'Move away from the snake to avoid a second bite. Keep the bitten person calm and still to slow the spread of venom.',
      },
      {
        title: 'Positioning',
        content:
          'Position the person so that the bite is at or below the level of the heart.',
      },
      {
        title: 'Remove Constrictions',
        content:
          'Remove any jewelry, watches, or tight clothing from the bitten limb as it may swell.',
      },
      {
        title: 'Clean the Wound',
        content:
          'Clean the wound with soap and water if available, but do not flush with large amounts of water.',
      },
      {
        title: 'Do NOT...',
        content:
          'Do NOT apply a tourniquet, cut the wound, or attempt to suck out the venom. Do NOT apply ice or immerse the wound in water. Do NOT drink alcohol or caffeinated beverages.',
      },
      {
        title: 'Seek Medical Help Immediately',
        content:
          "Evacuate the person to the nearest medical facility as quickly and safely as possible. If possible, note the snake's appearance to help with treatment.",
      },
    ],
  },
  {
    id: 'sprains-fractures',
    title: 'Sprains & Fractures',
    category: 'injury',
    Icon: Bone,
    description: 'First aid for bone fractures and joint sprains.',
    steps: [
      {
        title: 'Assess the Injury',
        content:
          'Look for swelling, deformity, pain, and inability to use the limb. If a fracture is suspected, immobilize the area.',
      },
      {
        title: 'Immobilize the Area',
        content:
          'Use a splint to keep the injured limb from moving. You can improvise a splint from sticks, trekking poles, or rolled-up magazines. Secure it above and below the injury.',
      },
      {
        title: 'Apply Cold',
        content:
          'If possible, apply a cold pack or cloth to the area for 20 minutes to reduce swelling and pain. Do not apply ice directly to the skin.',
      },
      {
        title: 'Elevate the Limb',
        content:
          'If possible, elevate the injured limb above heart level to reduce swelling.',
      },
      {
        title: 'Pain Management',
        content:
          'Over-the-counter pain relievers can be used if available and appropriate for the person.',
      },
      {
        title: 'Seek Medical Help',
        content:
          'All suspected fractures and severe sprains require professional medical attention. Evacuate safely.',
      },
    ],
  },
  {
    id: 'anaphylaxis',
    title: 'Allergic Reactions',
    category: 'injury',
    Icon: Wind,
    description:
      'Treating severe allergic reactions (anaphylaxis) from insect stings or plants.',
    steps: [
      {
        title: 'Identify Anaphylaxis',
        content:
          'Symptoms include difficulty breathing, swelling of the face and throat, hives, rapid heartbeat, and dizziness. It is a life-threatening emergency.',
      },
      {
        title: 'Use an Epinephrine Auto-Injector',
        content:
          'If the person has a prescribed epinephrine auto-injector (like an EpiPen), help them use it immediately. Press it firmly against the outer thigh.',
      },
      {
        title: 'Call for Emergency Help',
        content:
          'Immediately call for emergency medical services or plan for rapid evacuation. Anaphylaxis can be fatal without prompt treatment.',
      },
      {
        title: 'Positioning',
        content:
          'Lay the person flat on their back. If they are vomiting or having trouble breathing, they can be placed on their side.',
      },
      {
        title: 'Loosen Clothing',
        content:
          'Loosen any tight clothing and cover them with a blanket. Do not give them anything to drink.',
      },
      {
        title: 'Administer Second Dose',
        content:
          'If symptoms do not improve after 5-15 minutes and another dose is available, it may be administered.',
      },
    ],
  },
  {
    id: 'heatstroke',
    title: 'Heatstroke',
    category: 'illness',
    Icon: Thermometer,
    description: 'Recognizing and treating life-threatening heatstroke.',
    steps: [
      {
        title: 'Recognize the Signs',
        content:
          'High body temperature (above 103°F or 39.4°C), hot, red, dry or damp skin, rapid pulse, headache, dizziness, nausea, confusion, or unconsciousness.',
      },
      {
        title: 'Move to a Cooler Place',
        content:
          'Get the person out of the sun and into a shady, cool area.',
      },
      {
        title: 'Cool the Person Rapidly',
        content:
          'Use any means available. Immerse them in cool water (a stream or lake), or douse their body with cool water. Fan them to promote evaporation.',
      },
      {
        title: 'Focus on Key Areas',
        content:
          'Apply cool, wet cloths or ice packs to the neck, armpits, and groin where major blood vessels are close to the skin.',
      },
      {
        title: 'Do NOT Give Fluids',
        content:
          'Do not give the person anything to drink if they are confused or unconscious. Wait for medical professionals.',
      },
      {
        title: 'Seek Immediate Medical Help',
        content:
          'Heatstroke is a medical emergency. Evacuate or call for help immediately.',
      },
    ],
  },
  {
    id: 'hypothermia',
    title: 'Hypothermia',
    category: 'illness',
    Icon: CloudDrizzle,
    description: 'Treating dangerously low body temperature.',
    steps: [
      {
        title: 'Recognize the Signs',
        content:
          'Shivering, slurred speech, slow breathing, clumsiness, confusion, and drowsiness. In severe cases, shivering may stop.',
      },
      {
        title: 'Move to Shelter',
        content:
          'Get the person out of the cold, wind, and rain. Protect them from the ground.',
      },
      {
        title: 'Remove Wet Clothing',
        content:
          'Gently remove any wet clothing and replace it with dry, warm layers. Cover their head.',
      },
      {
        title: 'Warm the Person',
        content:
          'Use blankets, sleeping bags, or skin-to-skin contact to warm the center of their body—chest, neck, head, and groin.',
      },
      {
        title: 'Offer Warm Drinks',
        content:
          'If the person is conscious and can swallow, provide warm, non-alcoholic, non-caffeinated beverages.',
      },
      {
        title: 'Handle Gently & Seek Help',
        content:
          'Handle the person gently as rough movements can trigger cardiac arrest. Seek professional medical help as soon as possible.',
      },
    ],
  },
  {
    id: 'dehydration',
    title: 'Dehydration',
    category: 'illness',
    Icon: Droplets,
    description: 'Preventing and treating dehydration in the wild.',
    steps: [
      {
        title: 'Recognize Early Signs',
        content:
          'Thirst, dry mouth, reduced urination, dark-colored urine, headache, and fatigue.',
      },
      {
        title: 'Rehydrate',
        content:
          'Begin sipping water or an electrolyte drink immediately. Small, frequent sips are better than large gulps.',
      },
      {
        title: 'Find Shade and Rest',
        content:
          'Stop activity and rest in a cool, shady area to reduce fluid loss through sweat.',
      },
      {
        title: 'Eat Salty Snacks',
        content:
          'Eating salty snacks along with water can help replace lost sodium.',
      },
      {
        title: 'Monitor Symptoms',
        content:
          'If symptoms worsen to include dizziness, confusion, or lack of urination, the situation is severe and requires urgent attention.',
      },
      {
        title: 'Severe Dehydration',
        content:
          'For severe cases (confusion, fainting), the person needs immediate evacuation and medical care. They may require intravenous (IV) fluids.',
      },
    ],
  },
];
