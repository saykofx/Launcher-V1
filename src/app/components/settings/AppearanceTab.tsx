"use client";

import { themes } from "../../styles";
import { OptionGroup } from "./OptionGroup";
import { DropdownOption } from "./DropdownOption";
import { useConfigStore } from "../../../stores/settings";

const themeOptions = Object.keys(themes).map((key) => ({
  value: key,
  label: key,
}));

export function AppearanceTab() {
  const config = useConfigStore();

  return (
    <div className={`rounded-xl`}>
      <OptionGroup
        title="Theme"
        description="Choose your preferred color scheme"
      >
        <DropdownOption
          label="Color theme"
          description="Select a theme for the launcher"
          options={themeOptions}
          defaultValue={config.theme}
          onChange={(theme) => {
            config.setTheme(theme);
          }}
        />
      </OptionGroup>
    </div>
  );
}
