import { useFeatureFlag } from "./useFeatureFlag";

const Feature = ({ name, children, fallback = null }) => {
  const { enabled } = useFeatureFlag(name);

  return enabled ? children : fallback;
};

export default Feature;
