import { useContext } from "react";
import { FeatureFlagContext } from "./FeatureFlagContext";

export const useFeatureFlag = (flagName) => {
  const context = useContext(FeatureFlagContext);

  if (!context) {
    throw new Error("useFeatureFlag must be used within a FeatureFlagProvider");
  }

  const { flags, updateFlag, createFlag, deleteFlag, refreshFlags } = context;

  return {
    enabled: flags?.[flagName] ?? false,
    updateFlag: (enabled) => updateFlag(flagName, enabled),
    createFlag: (enabled) => createFlag(flagName, enabled),
    deleteFlag: () => deleteFlag(flagName),
    refreshFlags,
  };
};
