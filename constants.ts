
export enum AspectRatio {
    SQUARE = '1:1',
    LANDSCAPE = '16:9',
    PORTRAIT = '9:16',
    WIDE = '4:3',
    TALL = '3:4',
}

export const MODEL_NAME = 'imagen-4.0-generate-001';

export const ASPECT_RATIO_OPTIONS = [
    { value: AspectRatio.SQUARE, label: 'Square (1:1)' },
    { value: AspectRatio.LANDSCAPE, label: 'Landscape (16:9)' },
    { value: AspectRatio.PORTRAIT, label: 'Portrait (9:16)' },
    { value: AspectRatio.WIDE, label: 'Wide (4:3)' },
    { value: AspectRatio.TALL, label: 'Tall (3:4)' },
];
