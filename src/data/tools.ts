import type { InteractiveTool } from '@/types';

export const interactiveTools: InteractiveTool[] = [
  {
    id: 'live-code-editor',
    title: 'Live HTML / CSS / JS Editor',
    description:
      'Write HTML, CSS, and JavaScript side by side with an instant sandboxed iframe preview right in your browser.',
    path: '/tools#editor',
    tags: ['HTML', 'CSS', 'JavaScript', 'Live Preview'],
  },
  {
    id: 'image-converter',
    title: 'Image Format Converter',
    description:
      'Convert images between PNG, JPEG, and WebP locally using the HTML5 Canvas API — no server upload required.',
    path: '/tools#converter',
    tags: ['Canvas API', 'WebP', 'Client-Side'],
  },
  {
    id: 'image-resizer',
    title: 'Image Resizer & Compressor',
    description:
      'Adjust dimensions and export quality for images right in the browser with instant before/after file size readout.',
    path: '/tools#resizer',
    tags: ['Compression', 'Canvas API', 'Privacy-First'],
  },
  {
    id: 'complexity-calculator',
    title: 'Complexity Estimator',
    description:
      'Quickly inspect JavaScript snippets to estimate loop nesting and likely Big-O time and space complexity patterns.',
    path: '/tools#complexity',
    tags: ['Algorithms', 'Static Inspection', 'JavaScript'],
  },
];
