import { useEffect, useState, useCallback } from "react";
import { FeatureFlagContext } from "./FeatureFlagContext";

const API_BASE = "/api/feature-flags";

const FeatureFlagProvider = ({ children }) => {
  const [flags, setFlags] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFlags = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(API_BASE);
      const data = await response.json();
      setFlags(data);
      setError(null);
    } catch (error) {
      console.error("Error fetching feature flags:", error);
      setError("Failed to load feature flags");
      setFlags({});
    } finally {
      setLoading(false);
    }
  }, []);

  const updateFlag = useCallback(
    async (flagName, enabled) => {
      try {
        // Optimistically update the UI
        setFlags((currentFlags) => ({
          ...currentFlags,
          [flagName]: enabled,
        }));

        const response = await fetch(`${API_BASE}/${flagName}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ enabled }),
        });

        if (!response.ok) {
          throw new Error("Failed to update feature flag");
        }

        return true;
      } catch (error) {
        console.error("Error updating feature flag:", error);
        // Revert the change on error
        await fetchFlags();
        return false;
      }
    },
    [fetchFlags]
  );

  const createFlag = useCallback(
    async (flagName, enabled) => {
      try {
        // Optimistically update the UI
        setFlags((currentFlags) => ({
          ...currentFlags,
          [flagName]: enabled,
        }));

        const response = await fetch(API_BASE, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ flagName, enabled }),
        });

        if (!response.ok) {
          throw new Error("Failed to create feature flag");
        }

        return true;
      } catch (error) {
        console.error("Error creating feature flag:", error);
        // Revert the change on error
        await fetchFlags();
        return false;
      }
    },
    [fetchFlags]
  );

  const deleteFlag = useCallback(
    async (flagName) => {
      try {
        // Optimistically update the UI
        setFlags((currentFlags) => {
          const newFlags = { ...currentFlags };
          delete newFlags[flagName];
          return newFlags;
        });

        const response = await fetch(`${API_BASE}/${flagName}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("Failed to delete feature flag");
        }

        return true;
      } catch (error) {
        console.error("Error deleting feature flag:", error);
        // Revert the change on error
        await fetchFlags();
        return false;
      }
    },
    [fetchFlags]
  );

  useEffect(() => {
    fetchFlags();
  }, [fetchFlags]);

  // if (loading) return <div>Loading feature flags...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <FeatureFlagContext.Provider
      value={{
        flags,
        updateFlag,
        createFlag,
        deleteFlag,
        refreshFlags: fetchFlags,
      }}
    >
      {children}
    </FeatureFlagContext.Provider>
  );
};

export default FeatureFlagProvider;
