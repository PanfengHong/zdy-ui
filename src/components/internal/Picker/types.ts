export interface PickerPreset {
  label: string;
  value: Date | (() => Date);
}
