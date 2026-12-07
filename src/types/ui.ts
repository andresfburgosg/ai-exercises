import React from "react";

export type TextAreaUIProps = React.ComponentProps<"textarea"> & {
  styleType: "no-style" | "default" | "outlined";
};

export type DropdownOptions = {
  value: string;
  text: string;
  desc?: string;
  disabled?: boolean;
};

export type DropdownProps = {
  suffixKey: string;
  list: DropdownOptions[];
  selected: string;
  selectCallback: (value: string) => void;
};

export type ButtonUIProps = React.ComponentProps<"button"> & {
  variant?: "default" | "primary" | "secondary";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  iconButton?: boolean;
  children: React.ReactNode;
};

export type AILogoProps = {
  containerClasses?: string;
  logoClasses?: string;
};

export type ButtonSuggestionProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
  suggestion: string;
  sendSuggestion: (suggestion: string) => void;
};

export type IconSvgProps = {
  iconName?: string;
  children?: React.ReactNode;
  containerClass?: string;
};
