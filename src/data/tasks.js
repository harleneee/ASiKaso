export const categories = [
  { id: 'laundry', title: 'Laundry', icon: 'Shirt' },
  { id: 'cleaning', title: 'Cleaning', icon: 'Sparkles' },
  { id: 'drains', title: 'Drain Problems', icon: 'Droplets' },
  { id: 'appliances', title: 'Appliances', icon: 'Zap' },
  { id: 'digital', title: 'Digital Help', icon: 'Smartphone' },
];

export const tasksData = [
  {
    id: 'sink-clogged',
    categoryId: 'drains',
    title: 'How to unclog a slow-draining sink safely',
    difficulty: 'Easy',
    estimatedTime: '15 mins',
    materials: ['Baking soda', 'White vinegar', 'Hot water', 'Optional: Plunger'],
    unsafeTriggers: ['chemical', 'acid', 'drain cleaner', 'liquid plumber'],
    decisionTree: {
      question: 'Is the water draining slowly or not draining at all?',
      options: [
        { label: 'Slowly', nextStep: 'step-1' },
        { label: 'Not draining', nextStep: 'plunger-q' },
        { label: 'I am not sure', nextStep: 'step-1' },
      ],
    },
    steps: {
      'plunger-q': {
        type: 'decision',
        question: 'Do you have a plunger?',
        options: [
          { label: 'Yes', nextStep: 'plunger-step' },
          { label: 'No', nextStep: 'step-1' },
        ],
      },
      'plunger-step': {
        instruction: 'Place the plunger over the drain and push up and down firmly 5-10 times. Then check if water drains.',
        taglish: 'Ilagay ang plunger sa butas ng lababo at diinan pataas at pababa ng 5-10 beses. Check mo kung aagos na ang tubig.',
        nextStep: 'step-1',
      },
      'step-1': {
        instruction: 'Pour 1/2 cup of baking soda into the drain.',
        taglish: 'Ibuhos ang kalahating tasa ng baking soda sa butas ng lababo.',
        nextStep: 'step-2',
      },
      'step-2': {
        instruction: 'Pour 1/2 cup of white vinegar down the drain. Let it sit for 15 minutes. You will hear fizzing.',
        taglish: 'Ibuhos ang kalahating tasa ng vinegar sa lababo. Iwanan ng 15 minutes. Bubula yan, normal lang yun.',
        nextStep: 'step-3',
      },
      'step-3': {
        instruction: 'Pour hot (not boiling) water down the drain to flush it out.',
        taglish: 'Ibuhos ang mainit (hindi kumukulong) tubig para ma-flush ang bara.',
        nextStep: null, // End of task
      }
    }
  },
  {
    id: 'wifi-not-working',
    categoryId: 'digital',
    title: 'What to do if Wi-Fi is not working',
    difficulty: 'Easy',
    estimatedTime: '5 mins',
    materials: ['Your router'],
    unsafeTriggers: ['rewire', 'cable', 'open router', 'cut'],
    decisionTree: null, // Go straight to steps
    steps: {
      'step-1': {
        instruction: 'Unplug the power cable from the back of your router.',
        taglish: 'Tanggalin sa saksakan ang power cable sa likod ng router mo.',
        nextStep: 'step-2',
      },
      'step-2': {
        instruction: 'Wait for exactly 30 seconds.',
        taglish: 'Maghintay ng 30 seconds.',
        nextStep: 'step-3',
      },
      'step-3': {
        instruction: 'Plug the power cable back in and wait 2 minutes for the lights to turn green or white.',
        taglish: 'Ibalik sa saksakan ang router at maghintay ng 2 minutes hanggang maging green o white ang ilaw.',
        nextStep: null,
      }
    }
  },
  {
    id: 'wash-white-clothes',
    categoryId: 'laundry',
    title: 'How to wash white clothes',
    difficulty: 'Easy',
    estimatedTime: '45 mins',
    materials: ['Laundry detergent', 'Basin or Washing Machine', 'Water'],
    unsafeTriggers: ['bleach mixed with ammonia', 'strong chemicals'],
    decisionTree: null,
    steps: {
      'step-1': {
        instruction: 'Separate white clothes from colored clothes.',
        taglish: 'Ihiwalay ang puting damit sa mga de-kolor.',
        nextStep: 'step-2',
      },
      'step-2': {
        instruction: 'Wash with detergent and cold or warm water.',
        taglish: 'Labhan gamit ang detergent at tubig.',
        nextStep: null,
      }
    }
  },
  {
    id: 'clean-electric-fan',
    categoryId: 'appliances',
    title: 'How to clean an electric fan safely',
    difficulty: 'Medium',
    estimatedTime: '20 mins',
    materials: ['Damp cloth', 'Screwdriver (sometimes)', 'Old toothbrush'],
    unsafeTriggers: ['wash motor', 'water on motor', 'plugged in'],
    decisionTree: null,
    steps: {
      'step-1': {
        instruction: 'CRITICAL: Unplug the electric fan from the wall outlet before starting.',
        taglish: 'MAHALAGA: Tanggalin sa saksakan ang fan bago magsimula.',
        nextStep: 'step-2',
      },
      'step-2': {
        instruction: 'Remove the front grill by unclipping or unscrewing it.',
        taglish: 'Tanggalin ang front grill ng fan.',
        nextStep: 'step-3',
      },
      'step-3': {
        instruction: 'Wipe the blades with a damp cloth. Do not let water touch the motor.',
        taglish: 'Punasan ang blades ng basang basahan. Wag basain ang motor.',
        nextStep: null,
      }
    }
  }
];

export const getAllTasks = () => {
  const custom = JSON.parse(localStorage.getItem('asikaso_custom_tasks') || '[]');
  return [...tasksData, ...custom];
};

export const getTasksByCategory = (categoryId) => {
  return getAllTasks().filter(task => task.categoryId === categoryId);
};

export const getTaskById = (taskId) => {
  return getAllTasks().find(task => task.id === taskId);
};
