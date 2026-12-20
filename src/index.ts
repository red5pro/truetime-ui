// Design tokens
export {
  palettes,
  blackPalette,
  bluePalette,
  purplePalette,
  emeraldPalette,
  auroraPalette,
  sunsetPalette,
  oceanPalette,
  broadcastPalette,
  broadcastColors,
  themeNames,
  semanticColors,
  type ThemeName,
  type TrueTimePalette,
  type SemanticColors,
} from './tokens/palettes.js';
export {
  fontFamily,
  fontWeight,
  typography,
  spacingUnit,
  radii,
  controlPadding,
  borderWidth,
  focusRing,
  shadows,
  glass,
  motion,
  controlBar,
  disabledOpacity,
  monoText,
  type Typeface,
} from './tokens/tokens.js';
export { contrastRatio, looksLikeTally, readableOn, relativeLuminance } from './tokens/contrast.js';

// Motion: transitions and enter animations on the motion tokens
export {
  transition,
  enterAnimation,
  pressFeedback,
  reducedMotion,
  enterKeyframes,
  fadeIn,
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  scaleIn,
  popIn,
  pulse,
  type EnterVariant,
  type EnterAnimationOptions,
  type TransitionOptions,
} from './motion/motion.js';

// Theme
export { createTrueTimeTheme, type TrueTimeThemeExtension } from './theme/createTrueTimeTheme.js';
export {
  TrueTimeThemeProvider,
  type TrueTimeThemeProviderProps,
} from './theme/TrueTimeThemeProvider.js';

// Text the components show themselves, for apps that translate their UI
export {
  defaultUiText,
  UiTextProvider,
  useUiText,
  type UiText,
  type UiTextProviderProps,
} from './text/UiText.js';

// Hover intent for quick choices attached to a control (pickers, layout selector, "more" menus)
export {
  HOVER_CLOSE_DELAY_MS,
  HOVER_OPEN_DELAY_MS,
  useHoverIntent,
  type HoverIntent,
  type UseHoverIntentOptions,
} from './hooks/useHoverIntent.js';

// Style helpers for app-level elements that should match the components
export { focusRingStyle, themeColors, visuallyHidden } from './components/styleUtils.js';

// Components
export { Alert, type AlertProps } from './components/Alert/Alert.js';
export {
  AudioMeter,
  meterPosition,
  streamLevelReader,
  type AudioMeterProps,
} from './components/AudioMeter/AudioMeter.js';
export { Button, type ButtonProps } from './components/Button/Button.js';
export { Reveal, type RevealProps } from './components/Reveal/Reveal.js';
export { Card, type CardProps } from './components/Card/Card.js';
export {
  CaptionsOverlay,
  type Caption,
  type CaptionsOverlayProps,
} from './components/CaptionsOverlay/CaptionsOverlay.js';
export {
  ChatPanel,
  type ChatMessage,
  type ChatPanelProps,
} from './components/ChatPanel/ChatPanel.js';
export { Checkbox, type CheckboxProps } from './components/Checkbox/Checkbox.js';
export {
  ControlButton,
  roundControlStyle,
  rectangularControlStyle,
  type ControlButtonProps,
} from './components/ControlButton/ControlButton.js';
export {
  DeviceSelector,
  type Device,
  type Devices,
  type DeviceSelectorProps,
} from './components/DeviceSelector/DeviceSelector.js';
export { FormField, type FormFieldProps } from './components/FormField/FormField.js';
export {
  useFormField,
  type FormFieldContextValue,
} from './components/FormField/FormFieldContext.js';
export { Input, type InputProps } from './components/Input/Input.js';
export { Keycap, type KeycapProps } from './components/Keycap/Keycap.js';
export { Label, type LabelProps } from './components/Label/Label.js';
export {
  PasswordInput,
  type PasswordInputProps,
} from './components/PasswordInput/PasswordInput.js';
export {
  StatusBadge,
  type StatusBadgeProps,
  type StatusTone,
} from './components/StatusBadge/StatusBadge.js';
export { Spinner, type SpinnerProps, type SpinnerType } from './components/Spinner/Spinner.js';
export {
  Heading,
  Text,
  type HeadingProps,
  type TextProps,
  type TextTone,
} from './components/Typography/Typography.js';
export { Switch, type SwitchProps } from './components/Switch/Switch.js';
export { Slider, type SliderProps } from './components/Slider/Slider.js';
export { Select, type SelectOption, type SelectProps } from './components/Select/Select.js';
export { RailButton, type RailButtonProps } from './components/RailButton/RailButton.js';
export { OptionTile, type OptionTileProps } from './components/OptionTile/OptionTile.js';
export {
  VolumeControl,
  type VolumeControlProps,
} from './components/VolumeControl/VolumeControl.js';
export { VideoTile, type VideoTileProps } from './components/VideoTile/VideoTile.js';
export {
  TruncatedText,
  type TruncatedTextProps,
} from './components/TruncatedText/TruncatedText.js';
export {
  ExpandableText,
  type ExpandableTextProps,
} from './components/ExpandableText/ExpandableText.js';
export {
  AudioLevelDots,
  type AudioLevelDotsProps,
} from './components/AudioLevelDots/AudioLevelDots.js';
export { ControlBar, type ControlBarProps } from './components/ControlBar/ControlBar.js';
export {
  DeviceMenuButton,
  type DeviceMenuButtonProps,
  type DeviceOption,
} from './components/DeviceMenuButton/DeviceMenuButton.js';
export {
  SplitToolbarButton,
  type SplitToolbarButtonProps,
} from './components/SplitToolbarButton/SplitToolbarButton.js';
export {
  ToolbarButton,
  type ToolbarButtonProps,
} from './components/ToolbarButton/ToolbarButton.js';
export { toolbarToneColors, type ToolbarTone } from './components/ToolbarButton/toolbarTones.js';
